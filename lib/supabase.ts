import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export type Database = {
  public: {
    Tables: {
      users: {
        Row: {
          id: string
          email: string
          full_name: string | null
          avatar_url: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          email: string
          full_name?: string | null
          avatar_url?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          email?: string
          full_name?: string | null
          avatar_url?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      organizations: {
        Row: {
          id: string
          name: string
          mission_statement: string | null
          tax_exempt_status: string | null
          service_areas: string[] | null
          annual_budget: number | null
          year_founded: number | null
          website_url: string | null
          phone: string | null
          address: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          name: string
          mission_statement?: string | null
          tax_exempt_status?: string | null
          service_areas?: string[] | null
          annual_budget?: number | null
          year_founded?: number | null
          website_url?: string | null
          phone?: string | null
          address?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string
          mission_statement?: string | null
          tax_exempt_status?: string | null
          service_areas?: string[] | null
          annual_budget?: number | null
          year_founded?: number | null
          website_url?: string | null
          phone?: string | null
          address?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      user_organizations: {
        Row: {
          id: string
          user_id: string
          organization_id: string
          role: 'admin' | 'staff'
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          organization_id: string
          role: 'admin' | 'staff'
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          organization_id?: string
          role?: 'admin' | 'staff'
          created_at?: string
        }
      }
      foundations: {
        Row: {
          id: string
          name: string
          description: string | null
          focus_areas: string[] | null
          location: string | null
          website_url: string | null
          contact_email: string | null
          contact_phone: string | null
          average_grant_size: number | null
          deadline_info: string | null
          application_requirements: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          name: string
          description?: string | null
          focus_areas?: string[] | null
          location?: string | null
          website_url?: string | null
          contact_email?: string | null
          contact_phone?: string | null
          average_grant_size?: number | null
          deadline_info?: string | null
          application_requirements?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string
          description?: string | null
          focus_areas?: string[] | null
          location?: string | null
          website_url?: string | null
          contact_email?: string | null
          contact_phone?: string | null
          average_grant_size?: number | null
          deadline_info?: string | null
          application_requirements?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      grant_applications: {
        Row: {
          id: string
          organization_id: string
          foundation_id: string
          title: string
          template_type: 'program' | 'capital' | 'capacity'
          content: string | null
          status: 'draft' | 'submitted' | 'approved' | 'rejected'
          deadline: string | null
          amount_requested: number | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          organization_id: string
          foundation_id: string
          title: string
          template_type: 'program' | 'capital' | 'capacity'
          content?: string | null
          status?: 'draft' | 'submitted' | 'approved' | 'rejected'
          deadline?: string | null
          amount_requested?: number | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          organization_id?: string
          foundation_id?: string
          title?: string
          template_type?: 'program' | 'capital' | 'capacity'
          content?: string | null
          status?: 'draft' | 'submitted' | 'approved' | 'rejected'
          deadline?: string | null
          amount_requested?: number | null
          created_at?: string
          updated_at?: string
        }
      }
    }
  }
}