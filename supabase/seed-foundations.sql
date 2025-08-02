-- Insert sample Hawaii foundations for MVP testing
INSERT INTO foundations (name, description, focus_areas, location, website_url, contact_email, contact_phone, average_grant_size, deadline_info, application_requirements) VALUES

('Hawaii Community Foundation', 
 'The largest charitable foundation in Hawaii, supporting education, health, environment, and community development across the islands.',
 ARRAY['Education', 'Health', 'Environment', 'Community Development', 'Arts & Culture'],
 'Honolulu, Hawaii',
 'https://www.hawaiicommunityfoundation.org',
 'info@hcf-hawaii.org',
 '(808) 537-6333',
 25000,
 'Multiple deadlines throughout the year. Check website for specific program deadlines.',
 'LOI required first, followed by full proposal if invited. Must serve Hawaii communities.'
),

('Castle Foundation',
 'Supporting education, health, elderly care, and community services in Hawaii since 1962.',
 ARRAY['Education', 'Health', 'Elderly Care', 'Community Services'],
 'Honolulu, Hawaii',
 'https://www.castlefoundation.org',
 'info@castlefoundation.org',
 '(808) 522-1101',
 15000,
 'Quarterly deadlines: March 15, June 15, September 15, December 15',
 'Letter of Intent required. Focus on programs serving Hawaii residents.'
),

('Atherton Family Foundation',
 'Focused on improving the quality of life for Hawaii residents through education, health, and human services.',
 ARRAY['Education', 'Health', 'Human Services', 'Community Development'],
 'Honolulu, Hawaii',
 'https://www.athertonfamilyfoundation.org',
 'grants@athertonfamilyfoundation.org',
 '(808) 566-5524',
 20000,
 'Applications accepted year-round, reviewed quarterly',
 'Detailed application form required. Must demonstrate measurable impact in Hawaii.'
),

('McInerny Foundation',
 'Supporting arts, culture, education, and historic preservation in Hawaii.',
 ARRAY['Arts & Culture', 'Education', 'Historic Preservation'],
 'Honolulu, Hawaii',
 NULL,
 'contact@mcinernyfoundation.org',
 '(808) 531-8713',
 12000,
 'Annual deadline: November 1st',
 'Proposal must include detailed budget and sustainability plan.'
),

('Alexander & Baldwin Foundation',
 'Community-focused foundation supporting education, health, and environmental initiatives across Hawaii.',
 ARRAY['Education', 'Health', 'Environment', 'Community Development'],
 'Honolulu, Hawaii',
 'https://www.alexanderbaldwin.com/community',
 'foundation@alexanderbaldwin.com',
 '(808) 525-6611',
 10000,
 'Rolling applications, decisions made monthly',
 'Must serve communities where A&B has operations. Preference for sustainable programs.'
),

('Cooke Foundation',
 'Supporting education, health, and human services for Hawaii''s keiki (children) and families.',
 ARRAY['Education', 'Health', 'Human Services', 'Youth Development'],
 'Honolulu, Hawaii',
 'https://www.cookefoundation.org',
 'info@cookefoundation.org',
 '(808) 566-5570',
 18000,
 'Semi-annual deadlines: April 1st and October 1st',
 'Focus on programs serving children and families. Multi-year funding available.'
),

('Samuel N. and Mary Castle Foundation',
 'Supporting Christian organizations and programs serving Hawaii communities.',
 ARRAY['Religion', 'Education', 'Health', 'Community Services'],
 'Honolulu, Hawaii',
 NULL,
 'info@castlefdn.org',
 '(808) 522-1101',
 8000,
 'Annual deadline: September 30th',
 'Must have Christian mission. Preference for programs with volunteer involvement.'
),

('Maurice J. Sullivan Family Foundation',
 'Supporting education, health, and community development programs in Hawaii.',
 ARRAY['Education', 'Health', 'Community Development'],
 'Honolulu, Hawaii',
 NULL,
 'grants@sullivanfamilyfdn.org',
 NULL,
 15000,
 'Quarterly review cycles',
 'Letter of Inquiry required first. Must demonstrate community need and impact.'
),

('Victoria S. and Bradley L. Geist Foundation',
 'Supporting arts, education, and environmental conservation in Hawaii.',
 ARRAY['Arts & Culture', 'Education', 'Environment'],
 'Honolulu, Hawaii',
 NULL,
 'info@geistfoundation.org',
 NULL,
 22000,
 'Annual deadline: June 30th',
 'Detailed environmental impact assessment required for conservation projects.'
),

('Clarence T.C. Ching Foundation',
 'Supporting education, health, and social services programs throughout Hawaii.',
 ARRAY['Education', 'Health', 'Social Services'],
 'Honolulu, Hawaii',
 NULL,
 'grants@chingfoundation.org',
 '(808) 521-6711',
 12000,
 'Rolling applications accepted throughout the year',
 'Must serve underserved populations. Preference for innovative approaches.'
),

('G.N. Wilcox Trust',
 'Supporting education, health, and community services on Kauai.',
 ARRAY['Education', 'Health', 'Community Services'],
 'Lihue, Kauai',
 NULL,
 'info@wilcoxtrust.org',
 '(808) 245-3131',
 35000,
 'Semi-annual deadlines: March 1st and September 1st',
 'Must serve Kauai residents. Multi-year commitments available for qualifying programs.'
),

('Sophie Russell Testamentary Trust',
 'Supporting elderly care, health services, and community programs in Hawaii.',
 ARRAY['Elderly Care', 'Health', 'Community Services'],
 'Honolulu, Hawaii',
 NULL,
 'trustees@russellrust.org',
 NULL,
 9000,
 'Annual deadline: August 15th',
 'Focus on programs serving elderly population. Must demonstrate sustainability.'
),

('Harry and Jeanette Weinberg Foundation (Hawaii)',
 'National foundation with Hawaii program supporting basic human needs and community development.',
 ARRAY['Basic Human Needs', 'Community Development', 'Workforce Development'],
 'Baltimore, MD (Hawaii Program)',
 'https://www.hjweinbergfoundation.org',
 'hawaii@hjweinbergfoundation.org',
 '(410) 654-8500',
 45000,
 'LOI deadline: February 15th annually',
 'Must serve low-income populations. Capital and program funding available.'
),

('First Hawaiian Bank Foundation',
 'Supporting education, community development, and economic opportunity in Hawaii.',
 ARRAY['Education', 'Community Development', 'Economic Development'],
 'Honolulu, Hawaii',
 'https://www.fhb.com/about-us/community-involvement',
 'foundation@fhb.com',
 '(808) 525-7000',
 8000,
 'Quarterly deadlines throughout the year',
 'Preference for FHB market areas. Focus on financial literacy and economic empowerment.'
),

('Frost Family Foundation',
 'Supporting education, environment, and community health initiatives in Hawaii.',
 ARRAY['Education', 'Environment', 'Health'],
 'Maui, Hawaii',
 NULL,
 'info@frostfamilyfoundation.org',
 NULL,
 16000,
 'Annual deadline: May 1st',
 'Preference for Maui County programs. Environmental sustainability emphasis required.'
);

-- Insert initial grant templates
INSERT INTO grant_templates (name, template_type, content_template, description) VALUES

('Program/Project Grant Template', 'program', 
'# Grant Proposal: [PROJECT_TITLE]

## Executive Summary
[ORGANIZATION_NAME] respectfully requests $[AMOUNT_REQUESTED] from [FOUNDATION_NAME] to support [PROJECT_TITLE]. This [PROJECT_DURATION] initiative will [PROJECT_IMPACT] by [PROJECT_METHODOLOGY].

## Organization Background
[ORGANIZATION_MISSION]

Founded in [YEAR_FOUNDED], [ORGANIZATION_NAME] has been serving [SERVICE_AREAS] with an annual budget of $[ANNUAL_BUDGET]. Our organization specializes in [ORGANIZATION_EXPERTISE].

## Project Description
### Need Statement
[PROJECT_NEED_STATEMENT]

### Project Goals and Objectives
[PROJECT_GOALS]

### Methodology
[PROJECT_METHODOLOGY]

### Expected Outcomes
[EXPECTED_OUTCOMES]

## Budget
Total Project Cost: $[TOTAL_PROJECT_COST]
Amount Requested: $[AMOUNT_REQUESTED]

[DETAILED_BUDGET]

## Evaluation Plan
[EVALUATION_METHODOLOGY]

## Sustainability
[SUSTAINABILITY_PLAN]

## Conclusion
[CONCLUSION_STATEMENT]',
'Standard template for program and project-based grant applications'
),

('Capital/Equipment Grant Template', 'capital',
'# Capital Grant Request: [PROJECT_TITLE]

## Executive Summary
[ORGANIZATION_NAME] seeks $[AMOUNT_REQUESTED] from [FOUNDATION_NAME] for [CAPITAL_PURPOSE]. This investment will [CAPITAL_IMPACT].

## Organization Overview
[ORGANIZATION_BACKGROUND]

## Capital Need
### Facility/Equipment Description
[CAPITAL_DESCRIPTION]

### Justification
[CAPITAL_JUSTIFICATION]

### Current Situation
[CURRENT_SITUATION]

## Project Details
### Scope of Work
[SCOPE_OF_WORK]

### Timeline
[PROJECT_TIMELINE]

### Contractors/Vendors
[CONTRACTOR_INFORMATION]

## Budget
Total Project Cost: $[TOTAL_COST]
Amount Requested: $[AMOUNT_REQUESTED]
Other Funding Sources: $[OTHER_FUNDING]

[DETAILED_BUDGET]

## Impact
### Direct Benefits
[DIRECT_BENEFITS]

### Community Impact
[COMMUNITY_IMPACT]

### Long-term Value
[LONG_TERM_VALUE]

## Maintenance and Operations
[MAINTENANCE_PLAN]',
'Template for capital campaigns, equipment purchases, and facility improvements'
),

('Capacity Building Grant Template', 'capacity',
'# Capacity Building Request: [PROJECT_TITLE]

## Executive Summary
[ORGANIZATION_NAME] requests $[AMOUNT_REQUESTED] from [FOUNDATION_NAME] to strengthen our organizational capacity through [CAPACITY_FOCUS].

## Organizational Assessment
### Current Capacity
[CURRENT_CAPACITY]

### Identified Needs
[CAPACITY_NEEDS]

### Growth Opportunities
[GROWTH_OPPORTUNITIES]

## Capacity Building Plan
### Objectives
[CAPACITY_OBJECTIVES]

### Activities
[CAPACITY_ACTIVITIES]

### Professional Development
[PROFESSIONAL_DEVELOPMENT]

### Systems Improvement
[SYSTEMS_IMPROVEMENT]

## Budget
[CAPACITY_BUDGET]

## Expected Outcomes
### Organizational Improvements
[ORGANIZATIONAL_IMPROVEMENTS]

### Service Enhancement
[SERVICE_ENHANCEMENT]

### Sustainability
[SUSTAINABILITY_MEASURES]

## Evaluation
[EVALUATION_METRICS]

## Return on Investment
[ROI_DESCRIPTION]',
'Template for organizational development, staff training, and systems improvement grants'
);