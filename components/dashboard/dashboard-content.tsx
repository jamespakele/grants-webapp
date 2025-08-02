'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { User } from '@supabase/supabase-js'
import Link from 'next/link'

interface DashboardContentProps {
  user: User
  organization: any
  role: string | null
}

export default function DashboardContent({ user, organization, role }: DashboardContentProps) {
  return (
    <div className="space-y-6">
      {/* Quick Actions */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Start New Application</CardTitle>
            <CardDescription>
              Upload an RFP and generate a tailored grant application
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/dashboard/applications/new">
              <Button className="w-full">
                Create Application
              </Button>
            </Link>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Research Foundations</CardTitle>
            <CardDescription>
              Browse and discover foundations that match your mission
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/dashboard/foundations">
              <Button variant="outline" className="w-full">
                Browse Foundations
              </Button>
            </Link>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Generate LOI</CardTitle>
            <CardDescription>
              Quickly create a Letter of Inquiry for initial outreach
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/dashboard/loi/new">
              <Button variant="outline" className="w-full">
                Create LOI
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Recent Applications</CardTitle>
            <CardDescription>
              Your latest grant application drafts
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-center py-6 text-gray-500">
              No applications yet. Start by creating your first application!
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Upcoming Deadlines</CardTitle>
            <CardDescription>
              Important dates you need to remember
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-center py-6 text-gray-500">
              No upcoming deadlines. Add deadlines when you start tracking applications.
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Organization Summary */}
      <Card>
        <CardHeader>
          <CardTitle>Organization Profile</CardTitle>
          <CardDescription>
            Keep your organization information up to date
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <dt className="text-sm font-medium text-gray-500">Organization Name</dt>
              <dd className="mt-1 text-sm text-gray-900">{organization.name}</dd>
            </div>
            {organization.mission_statement && (
              <div className="sm:col-span-2">
                <dt className="text-sm font-medium text-gray-500">Mission Statement</dt>
                <dd className="mt-1 text-sm text-gray-900">{organization.mission_statement}</dd>
              </div>
            )}
            {organization.annual_budget && (
              <div>
                <dt className="text-sm font-medium text-gray-500">Annual Budget</dt>
                <dd className="mt-1 text-sm text-gray-900">
                  ${organization.annual_budget.toLocaleString()}
                </dd>
              </div>
            )}
            {organization.year_founded && (
              <div>
                <dt className="text-sm font-medium text-gray-500">Year Founded</dt>
                <dd className="mt-1 text-sm text-gray-900">{organization.year_founded}</dd>
              </div>
            )}
            <div>
              <dt className="text-sm font-medium text-gray-500">Your Role</dt>
              <dd className="mt-1 text-sm text-gray-900 capitalize">{role}</dd>
            </div>
          </div>
          <div className="mt-6">
            <Link href="/dashboard/organization">
              <Button variant="outline">
                Edit Organization Profile
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}