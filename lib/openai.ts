import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

export interface RFPAnalysis {
  sections: {
    title: string
    content: string
    requirements: string[]
  }[]
  deadlines: string[]
  fundingAmount: string | null
  eligibilityCriteria: string[]
  applicationFormat: string
  contactInfo: string | null
}

export async function analyzeRFPDocument(documentText: string): Promise<RFPAnalysis> {
  const prompt = `
Analyze the following RFP (Request for Proposal) document and extract key information in JSON format.

Document Text:
${documentText}

Please extract and return the following information in valid JSON format:
{
  "sections": [
    {
      "title": "section name",
      "content": "section description",
      "requirements": ["requirement 1", "requirement 2"]
    }
  ],
  "deadlines": ["deadline 1", "deadline 2"],
  "fundingAmount": "amount or range if specified",
  "eligibilityCriteria": ["criteria 1", "criteria 2"],
  "applicationFormat": "description of required format",
  "contactInfo": "contact information if provided"
}

Focus on identifying:
- Application sections (organization background, project description, budget, etc.)
- Key deadlines and dates
- Funding amount or range
- Eligibility requirements
- Application format requirements
- Contact information for questions

Return only valid JSON, no additional text.
`

  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-4",
      messages: [
        {
          role: "system",
          content: "You are an expert grant analyst. Extract key information from RFP documents and return structured JSON data."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      temperature: 0.1,
    })

    const response = completion.choices[0].message.content
    if (!response) {
      throw new Error('No response from OpenAI')
    }

    return JSON.parse(response)
  } catch (error) {
    console.error('Error analyzing RFP:', error)
    throw new Error('Failed to analyze RFP document')
  }
}

export interface GrantApplication {
  title: string
  content: string
  sections: {
    [key: string]: string
  }
}

export async function generateGrantApplication(
  rfpAnalysis: RFPAnalysis,
  organizationProfile: any,
  templateType: 'program' | 'capital' | 'capacity',
  template: string
): Promise<GrantApplication> {
  const prompt = `
Generate a comprehensive grant application based on the following information:

RFP Analysis:
${JSON.stringify(rfpAnalysis, null, 2)}

Organization Profile:
${JSON.stringify(organizationProfile, null, 2)}

Template Type: ${templateType}
Template Structure:
${template}

Instructions:
1. Use the template structure but customize content based on the RFP requirements
2. Fill in organization-specific information from the profile
3. Address all requirements identified in the RFP analysis
4. Ensure the application is professional, compelling, and well-structured
5. Replace template placeholders with actual content
6. Make sure the funding request aligns with the organization's budget and the funder's typical grant size

Return a JSON object with:
{
  "title": "Application title",
  "content": "Complete formatted application text",
  "sections": {
    "executive_summary": "Executive summary text",
    "organization_background": "Organization background text",
    "project_description": "Project description text",
    "budget": "Budget section text",
    "evaluation": "Evaluation plan text",
    "conclusion": "Conclusion text"
  }
}

Focus on:
- Matching organization strengths to funder priorities
- Demonstrating clear impact and measurable outcomes
- Professional tone and grant writing best practices
- Compliance with all RFP requirements
`

  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-4",
      messages: [
        {
          role: "system",
          content: "You are an expert grant writer with 20+ years of experience. Generate compelling, professional grant applications that win funding."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      temperature: 0.3,
      max_tokens: 4000,
    })

    const response = completion.choices[0].message.content
    if (!response) {
      throw new Error('No response from OpenAI')
    }

    return JSON.parse(response)
  } catch (error) {
    console.error('Error generating application:', error)
    throw new Error('Failed to generate grant application')
  }
}

export async function improveSuggestions(
  applicationText: string,
  rfpRequirements: string[]
): Promise<string[]> {
  const prompt = `
Review the following grant application and provide specific improvement suggestions:

Application:
${applicationText}

RFP Requirements:
${rfpRequirements.join('\n')}

Provide 5-7 specific, actionable suggestions to improve this application. Focus on:
- Better alignment with RFP requirements
- Stronger impact statements
- Clearer outcomes and metrics
- More compelling language
- Better structure and flow

Return as a JSON array of strings, each containing one specific suggestion.
`

  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-4",
      messages: [
        {
          role: "system",
          content: "You are a grant writing expert providing feedback to improve applications."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      temperature: 0.2,
    })

    const response = completion.choices[0].message.content
    if (!response) {
      throw new Error('No response from OpenAI')
    }

    return JSON.parse(response)
  } catch (error) {
    console.error('Error generating suggestions:', error)
    return ['Unable to generate suggestions at this time. Please review the application manually.']
  }
}