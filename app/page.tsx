import Link from 'next/link'

export default function HomePage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
          Foundation Grant Assistant
        </h1>
        <p className="mt-6 text-lg leading-8 text-gray-600">
          AI-powered grant application assistant for nonprofits and small businesses. 
          Streamline your grant writing process and secure more funding.
        </p>
        <div className="mt-10 flex items-center justify-center gap-x-6">
          <Link
            href="/auth/signin"
            className="rounded-md bg-blue-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            Get started
          </Link>
          <Link href="/about" className="text-sm font-semibold leading-6 text-gray-900">
            Learn more <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>

      <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        <div className="relative p-6 bg-white rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">AI-Powered Writing</h3>
          <p className="mt-2 text-gray-600">
            Upload RFP documents and get tailored grant applications generated from your organization profile.
          </p>
        </div>
        
        <div className="relative p-6 bg-white rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Foundation Research</h3>
          <p className="mt-2 text-gray-600">
            Discover and track relationships with foundations that align with your mission and needs.
          </p>
        </div>
        
        <div className="relative p-6 bg-white rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Deadline Management</h3>
          <p className="mt-2 text-gray-600">
            Never miss another deadline with automated reminders and calendar integration.
          </p>
        </div>
      </div>
    </div>
  )
}