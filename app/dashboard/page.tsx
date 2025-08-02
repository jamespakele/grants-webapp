import { redirect } from 'next/navigation'
import { getUserWithOrganization } from '@/lib/auth'
import DashboardHeader from '@/components/dashboard/dashboard-header'
import DashboardContent from '@/components/dashboard/dashboard-content'
import OnboardingWizard from '@/components/onboarding/onboarding-wizard'

export default async function DashboardPage() {
  const userData = await getUserWithOrganization()

  if (!userData?.user) {
    redirect('/auth/signin')
  }

  // If user doesn't have an organization, show onboarding
  if (!userData.organization) {
    return <OnboardingWizard />
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <DashboardHeader user={userData.user} organization={userData.organization} />
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <DashboardContent 
          user={userData.user} 
          organization={userData.organization}
          role={userData.role}
        />
      </main>
    </div>
  )
}