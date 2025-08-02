'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import Link from 'next/link'

interface Foundation {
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
}

interface FoundationListProps {
  foundations: Foundation[]
}

export default function FoundationList({ foundations }: FoundationListProps) {
  if (foundations.length === 0) {
    return (
      <Card>
        <CardContent className="p-12 text-center">
          <div className="text-gray-500">
            <div className="text-xl mb-2">No foundations found</div>
            <div>Try adjusting your search criteria or browse all foundations.</div>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {foundations.map((foundation) => (
        <Card key={foundation.id} className="flex flex-col">
          <CardHeader>
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <CardTitle className="text-lg">{foundation.name}</CardTitle>
                <CardDescription className="mt-1">
                  {foundation.location}
                </CardDescription>
              </div>
              {foundation.average_grant_size && (
                <div className="text-right">
                  <div className="text-sm text-gray-500">Avg. Grant</div>
                  <div className="font-semibold text-green-600">
                    ${foundation.average_grant_size.toLocaleString()}
                  </div>
                </div>
              )}
            </div>
          </CardHeader>
          
          <CardContent className="flex-1">
            {foundation.description && (
              <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                {foundation.description}
              </p>
            )}

            {foundation.focus_areas && foundation.focus_areas.length > 0 && (
              <div className="mb-4">
                <div className="text-sm font-medium text-gray-700 mb-2">Focus Areas:</div>
                <div className="flex flex-wrap gap-1">
                  {foundation.focus_areas.slice(0, 4).map((area) => (
                    <Badge key={area} variant="secondary" className="text-xs">
                      {area}
                    </Badge>
                  ))}
                  {foundation.focus_areas.length > 4 && (
                    <Badge variant="outline" className="text-xs">
                      +{foundation.focus_areas.length - 4} more
                    </Badge>
                  )}
                </div>
              </div>
            )}

            {foundation.deadline_info && (
              <div className="mb-4 p-3 bg-yellow-50 border border-yellow-200 rounded-md">
                <div className="text-sm font-medium text-yellow-800 mb-1">
                  Deadline Information:
                </div>
                <div className="text-sm text-yellow-700 line-clamp-2">
                  {foundation.deadline_info}
                </div>
              </div>
            )}

            <div className="flex space-x-2 mt-4">
              <Link href={`/dashboard/foundations/${foundation.id}`} className="flex-1">
                <Button variant="outline" className="w-full">
                  View Details
                </Button>
              </Link>
              <Button size="sm" className="whitespace-nowrap">
                Add to Shortlist
              </Button>
            </div>

            <div className="flex justify-between items-center mt-3 pt-3 border-t text-xs text-gray-500">
              <div className="flex space-x-4">
                {foundation.website_url && (
                  <a
                    href={foundation.website_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-blue-600"
                  >
                    Website
                  </a>
                )}
                {foundation.contact_email && (
                  <a
                    href={`mailto:${foundation.contact_email}`}
                    className="hover:text-blue-600"
                  >
                    Email
                  </a>
                )}
                {foundation.contact_phone && (
                  <a
                    href={`tel:${foundation.contact_phone}`}
                    className="hover:text-blue-600"
                  >
                    Phone
                  </a>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}