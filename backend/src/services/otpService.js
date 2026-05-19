import supabase from '../config/supabase.js'
import bcrypt from 'bcrypt'
import { sendOtpEmail } from './emailService.js'
const OTP_LENGTH = 4
const OTP_EXPIRY_MINUTES = 5
const MAX_OTP_ATTEMPTS = 5

const ALLOWED_TYPES = [
  'signup',
  'password_reset',
  'login'
]

export class OtpError extends Error {
  constructor(
    message,
    code,
    statusCode = 400
  ) {
    super(message)

    this.name = 'OtpError'
    this.code = code
    this.statusCode = statusCode
  }
}

const generateOtp = () => {
  let otp = ''

  for (let i = 0; i < OTP_LENGTH; i++) {
    otp += Math.floor(
      Math.random() * 10
    ).toString()
  }

  return otp
}

export const requestOtp = async (
  email,
  otpType
) => {

  otpType =
    otpType.toLowerCase().trim()

  if (
    !ALLOWED_TYPES.includes(otpType)
  ) {
    throw new OtpError(
      'Invalid OTP type',
      'INVALID_OTP_TYPE'
    )
  }

  //Delete previous OTPs
  await supabase
    .from('otp_codes')
    .delete()
    .match({
      email,
      otp_type: otpType
    })

  const rawOtp = generateOtp()

  const hashedOtp =
    await bcrypt.hash(rawOtp, 10)

  const expiresAt = new Date(
    Date.now() +
    OTP_EXPIRY_MINUTES * 60000
  ).toISOString()

  const { error: insertError } =
    await supabase
      .from('otp_codes')
      .insert([
        {
          email,
          otp_code: hashedOtp,
          otp_type: otpType,
          expires_at: expiresAt,
          verified: false,
          attempts: 0
        }
      ])

  if (insertError) {

    console.error(
      'SUPABASE OTP INSERT ERROR:',
      insertError
    )

    throw new OtpError(
      insertError.message,
      'SERVER_ERROR',
      500
    )
  }

  //Replaced with email service later
  await sendOtpEmail(email, rawOtp)

  return true
}

export const verifyOtp = async (
  email,
  otp,
  otpType
) => {

  otpType =
    otpType.toLowerCase().trim()

  if (
    !ALLOWED_TYPES.includes(otpType)
  ) {
    throw new OtpError(
      'Invalid OTP type',
      'INVALID_OTP_TYPE'
    )
  }

  const { data, error } =
    await supabase
      .from('otp_codes')
      .select('*')
      .match({
        email,
        otp_type: otpType
      })
      .order('created_at', {
        ascending: false
      })
      .limit(1)

  if (
    error ||
    !data ||
    data.length === 0
  ) {
    throw new OtpError(
      'OTP not found',
      'OTP_NOT_FOUND',
      404
    )
  }

  const otpRecord = data[0]

  //Already verified
  if (otpRecord.verified) {

    await supabase
      .from('otp_codes')
      .delete()
      .eq('id', otpRecord.id)

    throw new OtpError(
      'OTP already verified',
      'OTP_ALREADY_VERIFIED'
    )
  }

  //Expired OTP
  if (
    new Date(otpRecord.expires_at)
    < new Date()
  ) {

    await supabase
      .from('otp_codes')
      .delete()
      .eq('id', otpRecord.id)

    throw new OtpError(
      'OTP expired',
      'OTP_EXPIRED'
    )
  }

  //Too many attempts
  if (
    otpRecord.attempts
    >= MAX_OTP_ATTEMPTS
  ) {

    await supabase
      .from('otp_codes')
      .delete()
      .eq('id', otpRecord.id)

    throw new OtpError(
      'OTP attempts exceeded',
      'OTP_ATTEMPTS_EXCEEDED'
    )
  }

  const isValid =
    await bcrypt.compare(
      otp,
      otpRecord.otp_code
    )

  //Invalid OTP
  if (!isValid) {

    await supabase
      .from('otp_codes')
      .update({
        attempts:
          otpRecord.attempts + 1
      })
      .eq('id', otpRecord.id)

    throw new OtpError(
      'Invalid OTP',
      'OTP_INVALID'
    )
  }

  //Success
  //Delete OTP after verification
  const { error: deleteError } =
    await supabase
      .from('otp_codes')
      .delete()
      .eq('id', otpRecord.id)

  if (deleteError) {

    throw new OtpError(
      'Failed to cleanup OTP',
      'SERVER_ERROR',
      500
    )
  }

  return true
}