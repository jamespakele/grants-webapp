import { createClientComponentClient, createServerComponentClient } from '@supabase/auth-helpers-nextjs'
import { cookies } from 'next/headers'
import type { Database } from './supabase'

export const createClient = () => {
  return createClientComponentClient<Database>()
}

export const createServerClient = () => {
  return createServerComponentClient<Database>({ cookies })
}

export const getUser = async () => {
  const supabase = createServerClient()
  try {
    const { data: { user } } = await supabase.auth.getUser()
    return user
  } catch (error) {
    console.error('Error:', error)
    return null
  }
}

export const getUserWithOrganization = async () => {
  const supabase = createServerClient()
  try {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return null

    const { data: userOrgs } = await supabase
      .from('user_organizations')
      .select(`
        role,
        organization:organizations(*)
      `)
      .eq('user_id', user.id)
      .single()

    return {
      user,
      organization: userOrgs?.organization || null,
      role: userOrgs?.role || null
    }
  } catch (error) {
    console.error('Error:', error)
    return null
  }
}