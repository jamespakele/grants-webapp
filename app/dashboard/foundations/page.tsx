import { createServerClient } from '@/lib/auth'
import FoundationSearch from '@/components/foundations/foundation-search'
import FoundationList from '@/components/foundations/foundation-list'

export default async function FoundationsPage() {
  const supabase = createServerClient()
  
  const { data: foundations } = await supabase
    .from('foundations')
    .select('*')
    .order('name')

  return (
    <div className="container mx-auto py-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Foundation Research</h1>
        <p className="mt-2 text-gray-600">
          Discover foundations that align with your mission and explore funding opportunities.
        </p>
      </div>

      <FoundationSearch />
      
      <FoundationList foundations={foundations || []} />
    </div>
  )
}