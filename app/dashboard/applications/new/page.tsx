import { getUserWithOrganization } from '@/lib/auth'
import { redirect } from 'next/navigation'
import ApplicationWizard from '@/components/applications/application-wizard'

export default async function NewApplicationPage() {
  const userData = await getUserWithOrganization()

  if (!userData?.user || !userData.organization) {
    redirect('/auth/signin')
  }

  return (
    <div className="container mx-auto py-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Create New Grant Application</h1>
        <p className="mt-2 text-gray-600">
          Upload an RFP document and generate a tailored grant application using AI.
        </p>
      </div>

      <ApplicationWizard 
        organization={userData.organization}
        user={userData.user}
      />
    </div>
  )
}