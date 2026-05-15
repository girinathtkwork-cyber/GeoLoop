import { createClient } from '@supabase/supabase-js'
import { supabase } from '../config/supabase.js'
import { AppError } from '../utils/AppError.js'

function getServiceRoleClient() {
  const url = process.env.SUPABASE_URL
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY

  if (!url || !serviceRoleKey) {
    throw new AppError(
      'Server misconfiguration: SUPABASE_SERVICE_ROLE_KEY is required for signup',
      500
    )
  }

  return createClient(url, serviceRoleKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  })
}

function mapAuthError(error) {
  const message = error?.message ?? 'Authentication failed'

  if (message.toLowerCase().includes('invalid login credentials')) {
    return new AppError('Invalid email or password', 401)
  }

  if (message.toLowerCase().includes('already registered')) {
    return new AppError('Email is already registered', 409)
  }

  if (message.toLowerCase().includes('duplicate key')) {
    return new AppError('Username is already taken', 409)
  }

  return new AppError(message, 400)
}

function sanitizeUser(user) {
  if (!user) return null

  return {
    id: user.id,
    email: user.email,
    created_at: user.created_at,
  }
}

async function createProfileAndStats(adminClient, userId, email, username) {
  const { data: profile, error: profileError } = await adminClient
    .from('profiles')
    .insert({
      id: userId,
      username,
      email,
    })
    .select()
    .single()

  if (profileError) {
    throw mapAuthError(profileError)
  }

  const { data: stats, error: statsError } = await adminClient
    .from('user_stats')
    .insert({ user_id: userId })
    .select()
    .single()

  if (statsError) {
    await adminClient.from('profiles').delete().eq('id', userId)
    throw mapAuthError(statsError)
  }

  return { profile, stats }
}

export async function signup({ email, password, username }) {
  const adminClient = getServiceRoleClient()

  const { data: authData, error: authError } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: { username },
    },
  })

  if (authError) {
    throw mapAuthError(authError)
  }

  const user = authData.user

  if (!user) {
    throw new AppError('Signup failed: no user returned from Supabase', 500)
  }

  try {
    const { profile, stats } = await createProfileAndStats(
      adminClient,
      user.id,
      email,
      username
    )

    return {
      user: sanitizeUser(user),
      profile,
      stats,
    }
  } catch (error) {
    await adminClient.auth.admin.deleteUser(user.id)
    throw error
  }
}

export async function login({ email, password }) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  })

  if (error) {
    throw mapAuthError(error)
  }

  return {
    user: sanitizeUser(data.user),
    session: data.session,
  }
}

export async function logout() {
  return {
    message: 'Logout endpoint placeholder — token revocation not implemented yet',
  }
}
