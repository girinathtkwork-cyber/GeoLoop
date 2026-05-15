import * as authService from '../services/authService.js'
import { AuthAppError } from '../utils/authErrors.js'
import { validateLoginInput, validateSignupInput } from '../utils/validators.js'

function handleError(res, error) {
  const statusCode = error instanceof AuthAppError ? error.statusCode : 500
  const message =
    error instanceof AuthAppError
      ? error.message
      : 'Authentication failed. Please try again.'
  const code = error instanceof AuthAppError ? error.code : 'AUTH_FAILED'

  return res.status(statusCode).json({
    success: false,
    message,
    code,
  })
}

export async function signup(req, res) {
  try {
    const validation = validateSignupInput(req.body)

    if (!validation.valid) {
      return res.status(400).json({
        success: false,
        message: validation.message,
        code: 'VALIDATION_ERROR',
      })
    }

    const result = await authService.signup(validation.value)

    return res.status(201).json({
      success: true,
      ...result,
    })
  } catch (error) {
    return handleError(res, error)
  }
}

export async function login(req, res) {
  try {
    const validation = validateLoginInput(req.body)

    if (!validation.valid) {
      return res.status(400).json({
        success: false,
        message: validation.message,
        code: 'VALIDATION_ERROR',
      })
    }

    const result = await authService.login(validation.value)

    return res.status(200).json({
      success: true,
      ...result,
    })
  } catch (error) {
    return handleError(res, error)
  }
}

export async function logout(req, res) {
  try {
    const result = await authService.logout()

    return res.status(200).json({
      success: true,
      ...result,
    })
  } catch (error) {
    return handleError(res, error)
  }
}
