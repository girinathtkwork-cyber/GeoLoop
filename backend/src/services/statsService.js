import supabase from '../config/supabase.js'

export async function getStatsByUserId(userId) {
  const { data, error } = await supabase
    .from('user_stats')
    .select('*')
    .eq('user_id', userId)
    .single()

  if (error) {
    throw error
  }

  return data
}

export async function createStats(userId) {
  const { data, error } = await supabase
    .from('user_stats')
    .insert([{ user_id: userId }])
    .select()
    .single()

  if (error) {
    throw error
  }

  return data
}
