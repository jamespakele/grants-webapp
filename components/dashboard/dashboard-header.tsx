'use client'

import { useState } from 'react'
import { createClient } from '@/lib/auth'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { User } from '@supabase/supabase-js'

interface DashboardHeaderProps {
  user: User
  organization: any
}

export default function DashboardHeader({ user, organization }: DashboardHeaderProps) {
  const [loading, setLoading] = useState(false)
  const supabase = createClient()

  const handleSignOut = async () => {
    setLoading(true)
    await supabase.auth.signOut()
    window.location.href = '/'
  }

  return (
    <header className="bg-white shadow">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-6">
          <div className="flex items-center">
            <h1 className="text-2xl font-bold text-gray-900">
              Foundation Grant Assistant
            </h1>
            {organization && (
              <div className="ml-6 text-sm text-gray-600">
                <span className="font-medium">{organization.name}</span>
              </div>
            )}
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="text-sm text-gray-700">
              Welcome, {user.user_metadata?.full_name || user.email}
            </div>
            <Button
              variant="outline"
              onClick={handleSignOut}
              disabled={loading}
            >
              {loading ? 'Signing out...' : 'Sign out'}
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}