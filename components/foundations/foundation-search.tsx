'use client'

import { useState } from 'react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'

const FOCUS_AREAS = [
  'Education',
  'Health',
  'Environment',
  'Arts & Culture',
  'Community Development',
  'Youth Development',
  'Elderly Care',
  'Human Services',
  'Economic Development',
  'Religious',
  'Historic Preservation'
]

const GRANT_SIZES = [
  { label: 'Under $10K', value: '0-10000' },
  { label: '$10K - $25K', value: '10000-25000' },
  { label: '$25K - $50K', value: '25000-50000' },
  { label: 'Over $50K', value: '50000+' }
]

interface SearchFilters {
  searchTerm: string
  focusAreas: string[]
  grantSize: string
  location: string
}

export default function FoundationSearch() {
  const [filters, setFilters] = useState<SearchFilters>({
    searchTerm: '',
    focusAreas: [],
    grantSize: '',
    location: ''
  })

  const handleFocusAreaToggle = (area: string) => {
    setFilters(prev => ({
      ...prev,
      focusAreas: prev.focusAreas.includes(area)
        ? prev.focusAreas.filter(a => a !== area)
        : [...prev.focusAreas, area]
    }))
  }

  const handleSearch = () => {
    // This would trigger a search in the parent component
    console.log('Searching with filters:', filters)
  }

  const clearFilters = () => {
    setFilters({
      searchTerm: '',
      focusAreas: [],
      grantSize: '',
      location: ''
    })
  }

  return (
    <Card>
      <CardContent className="p-6">
        <div className="space-y-6">
          {/* Search Input */}
          <div>
            <Input
              placeholder="Search foundations by name or description..."
              value={filters.searchTerm}
              onChange={(e) => setFilters(prev => ({ ...prev, searchTerm: e.target.value }))}
              className="text-lg"
            />
          </div>

          {/* Filters */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Focus Areas */}
            <div>
              <h3 className="font-medium text-gray-900 mb-3">Focus Areas</h3>
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {FOCUS_AREAS.map(area => (
                  <label key={area} className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      checked={filters.focusAreas.includes(area)}
                      onChange={() => handleFocusAreaToggle(area)}
                      className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                    <span className="text-sm text-gray-700">{area}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Grant Size */}
            <div>
              <h3 className="font-medium text-gray-900 mb-3">Average Grant Size</h3>
              <div className="space-y-2">
                {GRANT_SIZES.map(size => (
                  <label key={size.value} className="flex items-center space-x-2">
                    <input
                      type="radio"
                      name="grantSize"
                      checked={filters.grantSize === size.value}
                      onChange={() => setFilters(prev => ({ ...prev, grantSize: size.value }))}
                      className="text-blue-600 focus:ring-blue-500"
                    />
                    <span className="text-sm text-gray-700">{size.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Location */}
            <div>
              <h3 className="font-medium text-gray-900 mb-3">Location</h3>
              <Input
                placeholder="e.g., Honolulu, Maui"
                value={filters.location}
                onChange={(e) => setFilters(prev => ({ ...prev, location: e.target.value }))}
              />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-4">
            <Button onClick={handleSearch} className="flex-1 lg:flex-none">
              Search Foundations
            </Button>
            <Button variant="outline" onClick={clearFilters}>
              Clear Filters
            </Button>
          </div>

          {/* Active Filters Display */}
          {(filters.focusAreas.length > 0 || filters.grantSize || filters.location) && (
            <div className="border-t pt-4">
              <h4 className="text-sm font-medium text-gray-900 mb-2">Active Filters:</h4>
              <div className="flex flex-wrap gap-2">
                {filters.focusAreas.map(area => (
                  <span
                    key={area}
                    className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
                  >
                    {area}
                    <button
                      onClick={() => handleFocusAreaToggle(area)}
                      className="ml-1.5 inline-flex items-center justify-center w-4 h-4 rounded-full text-blue-400 hover:bg-blue-200 hover:text-blue-600"
                    >
                      ×
                    </button>
                  </span>
                ))}
                {filters.grantSize && (
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                    {GRANT_SIZES.find(s => s.value === filters.grantSize)?.label}
                  </span>
                )}
                {filters.location && (
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                    {filters.location}
                  </span>
                )}
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}