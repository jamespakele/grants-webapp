'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { User } from '@supabase/supabase-js'

interface ApplicationWizardProps {
  organization: any
  user: User
}

interface ApplicationData {
  title: string
  foundationId: string
  templateType: 'program' | 'capital' | 'capacity'
  rfpFile: File | null
  projectDescription: string
  amountRequested: number | null
  deadline: string
}

export default function ApplicationWizard({ organization, user }: ApplicationWizardProps) {
  const [currentStep, setCurrentStep] = useState(1)
  const [loading, setLoading] = useState(false)
  const [applicationData, setApplicationData] = useState<ApplicationData>({
    title: '',
    foundationId: '',
    templateType: 'program',
    rfpFile: null,
    projectDescription: '',
    amountRequested: null,
    deadline: ''
  })

  const handleInputChange = (field: keyof ApplicationData, value: any) => {
    setApplicationData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      handleInputChange('rfpFile', file)
    }
  }

  const handleNext = () => {
    setCurrentStep(prev => Math.min(4, prev + 1))
  }

  const handlePrevious = () => {
    setCurrentStep(prev => Math.max(1, prev - 1))
  }

  const handleSubmit = async () => {
    setLoading(true)
    try {
      // This would process the RFP and generate the application
      console.log('Generating application with data:', applicationData)
      // Implementation would go here
    } catch (error) {
      console.error('Error generating application:', error)
    } finally {
      setLoading(false)
    }
  }

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div>
              <Label htmlFor="title">Application Title *</Label>
              <Input
                id="title"
                value={applicationData.title}
                onChange={(e) => handleInputChange('title', e.target.value)}
                placeholder="Enter a descriptive title for your grant application"
                required
              />
            </div>

            <div>
              <Label htmlFor="templateType">Grant Type *</Label>
              <select
                id="templateType"
                value={applicationData.templateType}
                onChange={(e) => handleInputChange('templateType', e.target.value as 'program' | 'capital' | 'capacity')}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                required
              >
                <option value="program">Program/Project Grant</option>
                <option value="capital">Capital/Equipment Grant</option>
                <option value="capacity">Capacity Building Grant</option>
              </select>
              <p className="text-sm text-gray-600 mt-1">
                Choose the type that best matches your funding request
              </p>
            </div>

            <div>
              <Label htmlFor="amount">Amount Requested ($)</Label>
              <Input
                id="amount"
                type="number"
                value={applicationData.amountRequested || ''}
                onChange={(e) => handleInputChange('amountRequested', e.target.value ? parseInt(e.target.value) : null)}
                placeholder="e.g., 25000"
              />
            </div>

            <div>
              <Label htmlFor="deadline">Application Deadline</Label>
              <Input
                id="deadline"
                type="date"
                value={applicationData.deadline}
                onChange={(e) => handleInputChange('deadline', e.target.value)}
              />
            </div>
          </div>
        )

      case 2:
        return (
          <div className="space-y-6">
            <div>
              <Label htmlFor="rfp-upload">Upload RFP Document</Label>
              <div className="mt-2">
                <input
                  id="rfp-upload"
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={handleFileUpload}
                  className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                />
                <p className="text-sm text-gray-600 mt-1">
                  Upload the RFP or guidelines document (PDF, DOC, DOCX)
                </p>
              </div>
              {applicationData.rfpFile && (
                <div className="mt-2 p-3 bg-green-50 border border-green-200 rounded-md">
                  <div className="text-sm text-green-800">
                    ✓ Uploaded: {applicationData.rfpFile.name}
                  </div>
                </div>
              )}
            </div>

            <div className="border-t pt-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">
                Alternative: Manual Requirements Entry
              </h3>
              <p className="text-sm text-gray-600 mb-4">
                If you don't have an RFP document, you can manually describe the requirements:
              </p>
              <Textarea
                placeholder="Describe the grant requirements, application sections needed, evaluation criteria, etc."
                rows={6}
                className="resize-none"
              />
            </div>
          </div>
        )

      case 3:
        return (
          <div className="space-y-6">
            <div>
              <Label htmlFor="project-description">Project Description</Label>
              <Textarea
                id="project-description"
                value={applicationData.projectDescription}
                onChange={(e) => handleInputChange('projectDescription', e.target.value)}
                placeholder="Provide a brief description of your project or initiative. This will help the AI generate more accurate content."
                rows={6}
                className="resize-none"
              />
              <p className="text-sm text-gray-600 mt-1">
                Describe what you're seeking funding for, who it will serve, and the expected impact.
              </p>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-md p-4">
              <h4 className="font-medium text-blue-900 mb-2">Organization Profile Summary</h4>
              <div className="text-sm text-blue-800 space-y-1">
                <div><strong>Organization:</strong> {organization.name}</div>
                {organization.mission_statement && (
                  <div><strong>Mission:</strong> {organization.mission_statement}</div>
                )}
                {organization.service_areas && organization.service_areas.length > 0 && (
                  <div><strong>Focus Areas:</strong> {organization.service_areas.join(', ')}</div>
                )}
                {organization.annual_budget && (
                  <div><strong>Annual Budget:</strong> ${organization.annual_budget.toLocaleString()}</div>
                )}
              </div>
              <p className="text-xs text-blue-700 mt-2">
                This information will be automatically included in your application.
              </p>
            </div>
          </div>
        )

      case 4:
        return (
          <div className="space-y-6">
            <div className="text-center">
              <h3 className="text-lg font-medium text-gray-900 mb-4">
                Ready to Generate Your Application
              </h3>
              <p className="text-gray-600 mb-6">
                Review your information and click "Generate Application" to create your customized grant proposal.
              </p>
            </div>

            <div className="bg-gray-50 border border-gray-200 rounded-md p-4 space-y-3">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <strong>Title:</strong> {applicationData.title || 'Not specified'}
                </div>
                <div>
                  <strong>Type:</strong> {applicationData.templateType}
                </div>
                <div>
                  <strong>Amount:</strong> {applicationData.amountRequested ? `$${applicationData.amountRequested.toLocaleString()}` : 'Not specified'}
                </div>
                <div>
                  <strong>Deadline:</strong> {applicationData.deadline || 'Not specified'}
                </div>
              </div>
              <div>
                <strong>RFP Document:</strong> {applicationData.rfpFile?.name || 'None uploaded'}
              </div>
            </div>

            <div className="bg-yellow-50 border border-yellow-200 rounded-md p-4">
              <div className="flex">
                <div className="flex-shrink-0">
                  <svg className="h-5 w-5 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
                </div>
                <div className="ml-3">
                  <h3 className="text-sm font-medium text-yellow-800">
                    Processing Time
                  </h3>
                  <div className="mt-2 text-sm text-yellow-700">
                    <p>
                      Application generation typically takes 30-60 seconds. The AI will analyze your RFP, 
                      match it with your organization profile, and create a customized draft.
                    </p>
                  </div>
                </div>
              </div>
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
        return applicationData.title.trim() && applicationData.templateType
      case 2:
        return applicationData.rfpFile || true // Allow proceeding without RFP
      case 3:
        return true // Optional step
      case 4:
        return true
      default:
        return false
    }
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Progress indicator */}
      <div className="mb-8">
        <div className="flex items-center justify-center space-x-4">
          {[1, 2, 3, 4].map((step) => (
            <div key={step} className="flex items-center">
              <div
                className={`flex items-center justify-center w-8 h-8 rounded-full text-sm font-medium ${
                  step <= currentStep
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-200 text-gray-600'
                }`}
              >
                {step}
              </div>
              {step < 4 && (
                <div
                  className={`w-12 h-1 mx-2 ${
                    step < currentStep ? 'bg-blue-600' : 'bg-gray-200'
                  }`}
                />
              )}
            </div>
          ))}
        </div>
        <div className="mt-2 text-center text-sm text-gray-600">
          Step {currentStep} of 4
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>
            {currentStep === 1 && 'Application Details'}
            {currentStep === 2 && 'RFP Document Upload'}
            {currentStep === 3 && 'Project Information'}
            {currentStep === 4 && 'Review & Generate'}
          </CardTitle>
          <CardDescription>
            {currentStep === 1 && 'Basic information about your grant application'}
            {currentStep === 2 && 'Upload the RFP or provide requirements manually'}
            {currentStep === 3 && 'Additional project details for better AI generation'}
            {currentStep === 4 && 'Final review before generating your application'}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {renderStep()}

          <div className="flex justify-between mt-8">
            <Button
              variant="outline"
              onClick={handlePrevious}
              disabled={currentStep === 1}
            >
              Previous
            </Button>

            {currentStep < 4 ? (
              <Button
                onClick={handleNext}
                disabled={!isStepValid()}
              >
                Next
              </Button>
            ) : (
              <Button
                onClick={handleSubmit}
                disabled={loading || !isStepValid()}
                className="px-8"
              >
                {loading ? (
                  <div className="flex items-center space-x-2">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    <span>Generating Application...</span>
                  </div>
                ) : (
                  'Generate Application'
                )}
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}