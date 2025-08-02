'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { createClient } from '@/lib/auth'

interface OrganizationData {
  name: string
  mission_statement: string
  tax_exempt_status: string
  service_areas: string[]
  annual_budget: number | null
  year_founded: number | null
  website_url: string
  phone: string
  address: string
}

export default function OnboardingWizard() {
  const [currentStep, setCurrentStep] = useState(1)
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState<OrganizationData>({
    name: '',
    mission_statement: '',
    tax_exempt_status: '',
    service_areas: [],
    annual_budget: null,
    year_founded: null,
    website_url: '',
    phone: '',
    address: ''
  })

  const supabase = createClient()

  const handleInputChange = (field: keyof OrganizationData, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleServiceAreasChange = (value: string) => {
    const areas = value.split(',').map(area => area.trim()).filter(area => area.length > 0)
    handleInputChange('service_areas', areas)
  }

  const handleSubmit = async () => {
    setLoading(true)
    try {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) throw new Error('No user found')

      // Create organization
      const { data: org, error: orgError } = await supabase
        .from('organizations')
        .insert(formData)
        .select()
        .single()

      if (orgError) throw orgError

      // Link user to organization as admin
      const { error: linkError } = await supabase
        .from('user_organizations')
        .insert({
          user_id: user.id,
          organization_id: org.id,
          role: 'admin'
        })

      if (linkError) throw linkError

      // Refresh the page to show dashboard
      window.location.reload()
    } catch (error) {
      console.error('Error creating organization:', error)
      alert('Failed to create organization. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="name">Organization Name *</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                placeholder="Enter your organization name"
                required
              />
            </div>
            <div>
              <Label htmlFor="mission">Mission Statement *</Label>
              <Textarea
                id="mission"
                value={formData.mission_statement}
                onChange={(e) => handleInputChange('mission_statement', e.target.value)}
                placeholder="Describe your organization's mission and purpose"
                rows={4}
                required
              />
            </div>
            <div>
              <Label htmlFor="tax_status">Tax-Exempt Status</Label>
              <Input
                id="tax_status"
                value={formData.tax_exempt_status}
                onChange={(e) => handleInputChange('tax_exempt_status', e.target.value)}
                placeholder="e.g., 501(c)(3)"
              />
            </div>
          </div>
        )

      case 2:
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="service_areas">Service Areas</Label>
              <Input
                id="service_areas"
                value={formData.service_areas.join(', ')}
                onChange={(e) => handleServiceAreasChange(e.target.value)}
                placeholder="e.g., Education, Health, Environment (comma-separated)"
              />
              <p className="text-sm text-gray-600 mt-1">
                Enter your focus areas separated by commas
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="budget">Annual Budget ($)</Label>
                <Input
                  id="budget"
                  type="number"
                  value={formData.annual_budget || ''}
                  onChange={(e) => handleInputChange('annual_budget', e.target.value ? parseInt(e.target.value) : null)}
                  placeholder="e.g., 500000"
                />
              </div>
              <div>
                <Label htmlFor="founded">Year Founded</Label>
                <Input
                  id="founded"
                  type="number"
                  value={formData.year_founded || ''}
                  onChange={(e) => handleInputChange('year_founded', e.target.value ? parseInt(e.target.value) : null)}
                  placeholder="e.g., 2010"
                />
              </div>
            </div>
          </div>
        )

      case 3:
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="website">Website URL</Label>
              <Input
                id="website"
                type="url"
                value={formData.website_url}
                onChange={(e) => handleInputChange('website_url', e.target.value)}
                placeholder="https://your-organization.org"
              />
            </div>
            <div>
              <Label htmlFor="phone">Phone Number</Label>
              <Input
                id="phone"
                type="tel"
                value={formData.phone}
                onChange={(e) => handleInputChange('phone', e.target.value)}
                placeholder="(555) 123-4567"
              />
            </div>
            <div>
              <Label htmlFor="address">Address</Label>
              <Textarea
                id="address"
                value={formData.address}
                onChange={(e) => handleInputChange('address', e.target.value)}
                placeholder="Enter your organization's mailing address"
                rows={3}
              />
            </div>
          </div>
        )

      default:
        return null
    }
  }

  const isStepValid = () => {
    switch (currentStep) {
      case 1:
        return formData.name.trim() && formData.mission_statement.trim()
      case 2:
      case 3:
        return true
      default:
        return false
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl w-full">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Welcome to Foundation Grant Assistant</h1>
          <p className="mt-2 text-gray-600">
            Let's set up your organization profile to get started
          </p>
        </div>

        {/* Progress indicator */}
        <div className="mb-8">
          <div className="flex items-center justify-center space-x-4">
            {[1, 2, 3].map((step) => (
              <div
                key={step}
                className={`flex items-center justify-center w-8 h-8 rounded-full text-sm font-medium ${
                  step <= currentStep
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-200 text-gray-600'
                }`}
              >
                {step}
              </div>
            ))}
          </div>
          <div className="mt-2 text-center text-sm text-gray-600">
            Step {currentStep} of 3
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>
              {currentStep === 1 && 'Organization Basics'}
              {currentStep === 2 && 'Focus Areas & Details'}
              {currentStep === 3 && 'Contact Information'}
            </CardTitle>
            <CardDescription>
              {currentStep === 1 && 'Tell us about your organization'}
              {currentStep === 2 && 'Help us understand your focus and scale'}
              {currentStep === 3 && 'How can foundations reach you?'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {renderStep()}

            <div className="flex justify-between mt-8">
              <Button
                variant="outline"
                onClick={() => setCurrentStep(prev => Math.max(1, prev - 1))}
                disabled={currentStep === 1}
              >
                Previous
              </Button>

              {currentStep < 3 ? (
                <Button
                  onClick={() => setCurrentStep(prev => prev + 1)}
                  disabled={!isStepValid()}
                >
                  Next
                </Button>
              ) : (
                <Button
                  onClick={handleSubmit}
                  disabled={loading || !isStepValid()}
                >
                  {loading ? 'Creating Organization...' : 'Complete Setup'}
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}