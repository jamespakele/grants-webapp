---
title: Grants Web App PRD
uuid: 2007b4ee-6fd3-11f0-ab93-9f33976337d0
version: 30
created: '2025-08-02T09:01:41-10:00'
updated: '2025-08-02T09:04:08-10:00'
tags:
  - resource/note
---

[AI: Project: Grants Webapp](https://www.amplenote.com/notes/e13e83b4-6fd2-11f0-9030-91f68294455e) 


---

## Product Requirements Document: Foundation Grant Application Assistant (MVP)

\

- **Version:** 1.0

- **Date:** August 2, 2025

- **Author:** Gemini Assistant

- **Status:** Draft

- **Stakeholders:** Project Lead, Lead Engineer, UX/UI Designer, Pilot Organizations


---

\

### 1. Introduction & Vision

\

\

### 1.1. Problem Statement

\

Small businesses and nonprofit organizations often lack the dedicated resources, time, and expertise required to navigate the complex landscape of foundation grant funding. The process of researching funders, tailoring applications to specific requirements, and managing deadlines is manual, repetitive, and inefficient. This administrative burden significantly limits their ability to secure the critical funding needed to support their missions.

\

### 1.2. Product Vision

\

Our vision is to create a web application that empowers small organizations to win foundation grants more efficiently. By leveraging AI-driven automation and a user-centric design, the **Foundation Grant Application Assistant** will streamline the entire grant application lifecycle—from research and data organization to drafting and submission tracking. This MVP will validate our core value proposition by initially focusing on the needs of organizations in Hawaii, with a clear path to scale.

\

### 1.3. Strategic Focus for MVP

\

We are intentionally focusing on **foundation grants** for the MVP. This approach offers several strategic advantages:

- **Reduced Complexity:** Foundation requirements are generally less rigid and have fewer compliance constraints than government grants.

- **Faster Feedback:** The grant cycles and communication channels with foundation program officers are often faster, enabling quicker learning and iteration.

- **Lower User Risk:** The stakes associated with a single foundation grant application are typically lower, making it a safer environment for users to engage with a new tool.

- **Clearer Matching:** Foundation priorities are often more mission-aligned, which lends itself well to our AI-powered matching and generation features.


---

\

### 2. Goals & Success Metrics

\

\

### 2.1. User Goals

\

- Reduce the time spent researching funders and drafting a single grant application by at least 50%.

- Increase confidence in the quality and completeness of grant submissions.

- Discover new, relevant funding opportunities that were previously unknown.

- Centralize all grant-related information (organizational data, funder research, submissions) in one place.

\

### 2.2. Business Goals

\

- Successfully validate the core product concept with a pilot group of 2-3 organizations in Hawaii.

- Achieve high user activation and engagement within the pilot group.

- Build a scalable technical foundation for future feature expansion and geographic rollout.

- Gather actionable feedback to inform the post-MVP product roadmap.

\

### 2.3. Key Performance Indicators (KPIs) for MVP Success

\

- **Activation Rate:** >80% of registered pilot users complete the onboarding interview and create a full Organization Profile.

- **Engagement:** Each pilot organization generates an average of ≥2 draft applications or LOIs per month.

- **Task Completion:** >75% of users who upload an RFP successfully generate a draft application.

- **Qualitative Feedback:** Positive feedback from pilot users on usability, time savings, and overall value, measured via structured interviews and surveys.

- **Funder Database Coverage:** 100% of the initial 20 target Hawaii foundations are populated with complete and accurate data.


---

\

### 3. Target Audience & User Personas

\

\

### 3.1. Primary Persona: The "Wearer of Many Hats"

\

- **Name:** Keilani, Executive Director

- **Organization:** A small nonprofit in Hawaii (<500k annual budget) focused on youth arts education.

- **Role:** Keilani manages programs, fundraising, marketing, and administration. She is the primary grant writer but has no formal training.

- **Goals:**

    - Find new funding to expand her programs.

    - Spend less time on administrative paperwork and more time on her mission.

    - Avoid missing critical application deadlines.

- **Frustrations:**

    - "Every foundation wants the same information but in a slightly different format. I waste hours copying and pasting."

    - "I know there are local foundations that would love our work, but I don't have time to research them all."

    - "Keeping track of deadlines in a spreadsheet is stressful and prone to error."


---

\

### 4. Features & Requirements

\

\

### **Epic 4.1: User Authentication & Role Management**

\

The system must provide secure and simple user access.

| | | | |
|-|-|-|-|
|ID<!-- {"cell":{"backgroundColor":"#F8FAFD","borderBottom":true,"borderLeft":true,"borderRight":true,"borderTop":true,"color":"#1B1C1D"}} -->|User Story<!-- {"cell":{"backgroundColor":"#F8FAFD","borderBottom":true,"borderLeft":true,"borderRight":true,"borderTop":true,"color":"#1B1C1D"}} -->|Details & Acceptance Criteria<!-- {"cell":{"backgroundColor":"#F8FAFD","borderBottom":true,"borderLeft":true,"borderRight":true,"borderTop":true,"color":"#1B1C1D"}} -->|Priority<!-- {"cell":{"backgroundColor":"#F8FAFD","borderBottom":true,"borderLeft":true,"borderRight":true,"borderTop":true,"color":"#1B1C1D"}} -->|
|4.1.1<!-- {"cell":{"backgroundColor":"#F8FAFD","borderBottom":true,"borderLeft":true,"borderRight":true,"borderTop":true,"color":"#1B1C1D"}} -->|As a new user, I want to sign up and log in with my Google account.<!-- {"cell":{"backgroundColor":"#F8FAFD","borderBottom":true,"borderLeft":true,"borderRight":true,"borderTop":true,"color":"#1B1C1D"}} -->|User can click a "Sign in with Google" button. Authentication uses Google OAuth. A new user account is created in our database upon first successful login.<!-- {"cell":{"backgroundColor":"#F8FAFD","borderBottom":true,"borderLeft":true,"borderRight":true,"borderTop":true,"color":"#1B1C1D"}} -->|Must-Have<!-- {"cell":{"backgroundColor":"#F8FAFD","borderBottom":true,"borderLeft":true,"borderRight":true,"borderTop":true,"color":"#1B1C1D"}} -->|
|4.1.2<!-- {"cell":{"backgroundColor":"#F8FAFD","borderBottom":true,"borderLeft":true,"borderRight":true,"borderTop":true,"color":"#1B1C1D"}} -->|As an Org Admin, I want to invite team members to our workspace.<!-- {"cell":{"backgroundColor":"#F8FAFD","borderBottom":true,"borderLeft":true,"borderRight":true,"borderTop":true,"color":"#1B1C1D"}} -->|Admin can enter an email address to send an invitation link. Invited users can join the organization's workspace upon signing in.<!-- {"cell":{"backgroundColor":"#F8FAFD","borderBottom":true,"borderLeft":true,"borderRight":true,"borderTop":true,"color":"#1B1C1D"}} -->|Must-Have<!-- {"cell":{"backgroundColor":"#F8FAFD","borderBottom":true,"borderLeft":true,"borderRight":true,"borderTop":true,"color":"#1B1C1D"}} -->|
|4.1.3<!-- {"cell":{"backgroundColor":"#F8FAFD","borderBottom":true,"borderLeft":true,"borderRight":true,"borderTop":true,"color":"#1B1C1D"}} -->|As an Org Admin, I want to manage user roles.<!-- {"cell":{"backgroundColor":"#F8FAFD","borderBottom":true,"borderLeft":true,"borderRight":true,"borderTop":true,"color":"#1B1C1D"}} -->|The system must support at least two roles: **Admin** (full access) and **Staff/Collaborator** (can view/edit grants but not manage users or billing).<!-- {"cell":{"backgroundColor":"#F8FAFD","borderBottom":true,"borderLeft":true,"borderRight":true,"borderTop":true,"color":"#1B1C1D"}} -->|Must-Have<!-- {"cell":{"backgroundColor":"#F8FAFD","borderBottom":true,"borderLeft":true,"borderRight":true,"borderTop":true,"color":"#1B1C1D"}} -->|
\

### **Epic 4.2: Onboarding & Organization Profile**

\

The system must efficiently collect and store reusable organizational data.

| | | | |
|-|-|-|-|
|ID<!-- {"cell":{"backgroundColor":"#F8FAFD","borderBottom":true,"borderLeft":true,"borderRight":true,"borderTop":true,"color":"#1B1C1D"}} -->|User Story<!-- {"cell":{"backgroundColor":"#F8FAFD","borderBottom":true,"borderLeft":true,"borderRight":true,"borderTop":true,"color":"#1B1C1D"}} -->|Details & Acceptance Criteria<!-- {"cell":{"backgroundColor":"#F8FAFD","borderBottom":true,"borderLeft":true,"borderRight":true,"borderTop":true,"color":"#1B1C1D"}} -->|Priority<!-- {"cell":{"backgroundColor":"#F8FAFD","borderBottom":true,"borderLeft":true,"borderRight":true,"borderTop":true,"color":"#1B1C1D"}} -->|
|4.2.1<!-- {"cell":{"backgroundColor":"#F8FAFD","borderBottom":true,"borderLeft":true,"borderRight":true,"borderTop":true,"color":"#1B1C1D"}} -->|As a first-time user, I want to be guided through an interview to build my profile.<!-- {"cell":{"backgroundColor":"#F8FAFD","borderBottom":true,"borderLeft":true,"borderRight":true,"borderTop":true,"color":"#1B1C1D"}} -->|Upon first login, a multi-step modal or wizard prompts the user for key information. Each step should be clear and explain why the data is needed.<!-- {"cell":{"backgroundColor":"#F8FAFD","borderBottom":true,"borderLeft":true,"borderRight":true,"borderTop":true,"color":"#1B1C1D"}} -->|Must-Have<!-- {"cell":{"backgroundColor":"#F8FAFD","borderBottom":true,"borderLeft":true,"borderRight":true,"borderTop":true,"color":"#1B1C1D"}} -->|
|4.2.2<!-- {"cell":{"backgroundColor":"#F8FAFD","borderBottom":true,"borderLeft":true,"borderRight":true,"borderTop":true,"color":"#1B1C1D"}} -->|As a user, I want to input and upload my organization's core information.<!-- {"cell":{"backgroundColor":"#F8FAFD","borderBottom":true,"borderLeft":true,"borderRight":true,"borderTop":true,"color":"#1B1C1D"}} -->|The interview must collect: 501(c)(3) status (with IRS letter upload), mission statement, service areas, financials (990 upload), key personnel, and program details.<!-- {"cell":{"backgroundColor":"#F8FAFD","borderBottom":true,"borderLeft":true,"borderRight":true,"borderTop":true,"color":"#1B1C1D"}} -->|Must-Have<!-- {"cell":{"backgroundColor":"#F8FAFD","borderBottom":true,"borderLeft":true,"borderRight":true,"borderTop":true,"color":"#1B1C1D"}} -->|
|4.2.3<!-- {"cell":{"backgroundColor":"#F8FAFD","borderBottom":true,"borderLeft":true,"borderRight":true,"borderTop":true,"color":"#1B1C1D"}} -->|As a user, I want my information stored as a reusable "Organization Profile".<!-- {"cell":{"backgroundColor":"#F8FAFD","borderBottom":true,"borderLeft":true,"borderRight":true,"borderTop":true,"color":"#1B1C1D"}} -->|All data entered during onboarding is saved to the database. The user can access, view, and edit this profile at any time from their dashboard.<!-- {"cell":{"backgroundColor":"#F8FAFD","borderBottom":true,"borderLeft":true,"borderRight":true,"borderTop":true,"color":"#1B1C1D"}} -->|Must-Have<!-- {"cell":{"backgroundColor":"#F8FAFD","borderBottom":true,"borderLeft":true,"borderRight":true,"borderTop":true,"color":"#1B1C1D"}} -->|
\

### **Epic 4.3: Foundation Research & Relationship Management (CRM)**

\

The system must help users find and track potential funders.

| | | | |
|-|-|-|-|
|ID<!-- {"cell":{"backgroundColor":"#F8FAFD","borderBottom":true,"borderLeft":true,"borderRight":true,"borderTop":true,"color":"#1B1C1D"}} -->|User Story<!-- {"cell":{"backgroundColor":"#F8FAFD","borderBottom":true,"borderLeft":true,"borderRight":true,"borderTop":true,"color":"#1B1C1D"}} -->|Details & Acceptance Criteria<!-- {"cell":{"backgroundColor":"#F8FAFD","borderBottom":true,"borderLeft":true,"borderRight":true,"borderTop":true,"color":"#1B1C1D"}} -->|Priority<!-- {"cell":{"backgroundColor":"#F8FAFD","borderBottom":true,"borderLeft":true,"borderRight":true,"borderTop":true,"color":"#1B1C1D"}} -->|
|4.3.1<!-- {"cell":{"backgroundColor":"#F8FAFD","borderBottom":true,"borderLeft":true,"borderRight":true,"borderTop":true,"color":"#1B1C1D"}} -->|As a user, I want to search and filter a list of pre-populated foundations.<!-- {"cell":{"backgroundColor":"#F8FAFD","borderBottom":true,"borderLeft":true,"borderRight":true,"borderTop":true,"color":"#1B1C1D"}} -->|A "Research" page lists the initial 10-20 Hawaii foundations. Filters must include location, focus area, and grant size.<!-- {"cell":{"backgroundColor":"#F8FAFD","borderBottom":true,"borderLeft":true,"borderRight":true,"borderTop":true,"color":"#1B1C1D"}} -->|Must-Have<!-- {"cell":{"backgroundColor":"#F8FAFD","borderBottom":true,"borderLeft":true,"borderRight":true,"borderTop":true,"color":"#1B1C1D"}} -->|
|4.3.2<!-- {"cell":{"backgroundColor":"#F8FAFD","borderBottom":true,"borderLeft":true,"borderRight":true,"borderTop":true,"color":"#1B1C1D"}} -->|As a user, I want to view a detailed profile for each foundation.<!-- {"cell":{"backgroundColor":"#F8FAFD","borderBottom":true,"borderLeft":true,"borderRight":true,"borderTop":true,"color":"#1B1C1D"}} -->|Clicking a foundation shows its giving history, focus, requirements, deadlines, and contact information.<!-- {"cell":{"backgroundColor":"#F8FAFD","borderBottom":true,"borderLeft":true,"borderRight":true,"borderTop":true,"color":"#1B1C1D"}} -->|Must-Have<!-- {"cell":{"backgroundColor":"#F8FAFD","borderBottom":true,"borderLeft":true,"borderRight":true,"borderTop":true,"color":"#1B1C1D"}} -->|
|4.3.3<!-- {"cell":{"backgroundColor":"#F8FAFD","borderBottom":true,"borderLeft":true,"borderRight":true,"borderTop":true,"color":"#1B1C1D"}} -->|As a user, I want to track my interactions with a foundation.<!-- {"cell":{"backgroundColor":"#F8FAFD","borderBottom":true,"borderLeft":true,"borderRight":true,"borderTop":true,"color":"#1B1C1D"}} -->|Each foundation profile must have a CRM-like section to add contacts and log notes from meetings, calls, or emails with timestamps.<!-- {"cell":{"backgroundColor":"#F8FAFD","borderBottom":true,"borderLeft":true,"borderRight":true,"borderTop":true,"color":"#1B1C1D"}} -->|Must-Have<!-- {"cell":{"backgroundColor":"#F8FAFD","borderBottom":true,"borderLeft":true,"borderRight":true,"borderTop":true,"color":"#1B1C1D"}} -->|
|4.3.4<!-- {"cell":{"backgroundColor":"#F8FAFD","borderBottom":true,"borderLeft":true,"borderRight":true,"borderTop":true,"color":"#1B1C1D"}} -->|As a user, I want to shortlist promising foundations.<!-- {"cell":{"backgroundColor":"#F8FAFD","borderBottom":true,"borderLeft":true,"borderRight":true,"borderTop":true,"color":"#1B1C1D"}} -->|Users can "favorite" or "shortlist" a foundation to add it to a tracked list on their main dashboard.<!-- {"cell":{"backgroundColor":"#F8FAFD","borderBottom":true,"borderLeft":true,"borderRight":true,"borderTop":true,"color":"#1B1C1D"}} -->|Must-Have<!-- {"cell":{"backgroundColor":"#F8FAFD","borderBottom":true,"borderLeft":true,"borderRight":true,"borderTop":true,"color":"#1B1C1D"}} -->|
\

### **Epic 4.4: AI-Powered Application Generation**

\

The system's core value: turning data into a draft application.

| | | | |
|-|-|-|-|
|ID<!-- {"cell":{"backgroundColor":"#F8FAFD","borderBottom":true,"borderLeft":true,"borderRight":true,"borderTop":true,"color":"#1B1C1D"}} -->|User Story<!-- {"cell":{"backgroundColor":"#F8FAFD","borderBottom":true,"borderLeft":true,"borderRight":true,"borderTop":true,"color":"#1B1C1D"}} -->|Details & Acceptance Criteria<!-- {"cell":{"backgroundColor":"#F8FAFD","borderBottom":true,"borderLeft":true,"borderRight":true,"borderTop":true,"color":"#1B1C1D"}} -->|Priority<!-- {"cell":{"backgroundColor":"#F8FAFD","borderBottom":true,"borderLeft":true,"borderRight":true,"borderTop":true,"color":"#1B1C1D"}} -->|
|4.4.1<!-- {"cell":{"backgroundColor":"#F8FAFD","borderBottom":true,"borderLeft":true,"borderRight":true,"borderTop":true,"color":"#1B1C1D"}} -->|As a user, I want to start a new application by uploading an RFP document.<!-- {"cell":{"backgroundColor":"#F8FAFD","borderBottom":true,"borderLeft":true,"borderRight":true,"borderTop":true,"color":"#1B1C1D"}} -->|User can upload a PDF or DOCX file. The system uses an AI/LLM to parse the document.<!-- {"cell":{"backgroundColor":"#F8FAFD","borderBottom":true,"borderLeft":true,"borderRight":true,"borderTop":true,"color":"#1B1C1D"}} -->|Must-Have<!-- {"cell":{"backgroundColor":"#F8FAFD","borderBottom":true,"borderLeft":true,"borderRight":true,"borderTop":true,"color":"#1B1C1D"}} -->|
|4.4.2<!-- {"cell":{"backgroundColor":"#F8FAFD","borderBottom":true,"borderLeft":true,"borderRight":true,"borderTop":true,"color":"#1B1C1D"}} -->|As a user, I want the system to match RFP questions to my Organization Profile data.<!-- {"cell":{"backgroundColor":"#F8FAFD","borderBottom":true,"borderLeft":true,"borderRight":true,"borderTop":true,"color":"#1B1C1D"}} -->|The AI should identify sections in the RFP (e.g., "Organization History," "Project Budget") and map them to the corresponding data points in the user's stored profile.<!-- {"cell":{"backgroundColor":"#F8FAFD","borderBottom":true,"borderLeft":true,"borderRight":true,"borderTop":true,"color":"#1B1C1D"}} -->|Must-Have<!-- {"cell":{"backgroundColor":"#F8FAFD","borderBottom":true,"borderLeft":true,"borderRight":true,"borderTop":true,"color":"#1B1C1D"}} -->|
|4.4.3<!-- {"cell":{"backgroundColor":"#F8FAFD","borderBottom":true,"borderLeft":true,"borderRight":true,"borderTop":true,"color":"#1B1C1D"}} -->|As a user, I want to choose a standard grant template.<!-- {"cell":{"backgroundColor":"#F8FAFD","borderBottom":true,"borderLeft":true,"borderRight":true,"borderTop":true,"color":"#1B1C1D"}} -->|The user can select from a list of templates: **Program/Project**, **Capital/Equipment**, **Capacity Building**.<!-- {"cell":{"backgroundColor":"#F8FAFD","borderBottom":true,"borderLeft":true,"borderRight":true,"borderTop":true,"color":"#1B1C1D"}} -->|Must-Have<!-- {"cell":{"backgroundColor":"#F8FAFD","borderBottom":true,"borderLeft":true,"borderRight":true,"borderTop":true,"color":"#1B1C1D"}} -->|
|4.4.4<!-- {"cell":{"backgroundColor":"#F8FAFD","borderBottom":true,"borderLeft":true,"borderRight":true,"borderTop":true,"color":"#1B1C1D"}} -->|As a user, I want the system to auto-generate a complete draft application.<!-- {"cell":{"backgroundColor":"#F8FAFD","borderBottom":true,"borderLeft":true,"borderRight":true,"borderTop":true,"color":"#1B1C1D"}} -->|The system populates the chosen template with data from the Organization Profile, structured according to the parsed RFP requirements.<!-- {"cell":{"backgroundColor":"#F8FAFD","borderBottom":true,"borderLeft":true,"borderRight":true,"borderTop":true,"color":"#1B1C1D"}} -->|Must-Have<!-- {"cell":{"backgroundColor":"#F8FAFD","borderBottom":true,"borderLeft":true,"borderRight":true,"borderTop":true,"color":"#1B1C1D"}} -->|
|4.4.5<!-- {"cell":{"backgroundColor":"#F8FAFD","borderBottom":true,"borderLeft":true,"borderRight":true,"borderTop":true,"color":"#1B1C1D"}} -->|As a user, I want to edit the generated draft.<!-- {"cell":{"backgroundColor":"#F8FAFD","borderBottom":true,"borderLeft":true,"borderRight":true,"borderTop":true,"color":"#1B1C1D"}} -->|The generated draft is presented in a rich-text editor where the user can make changes, refine language, and receive inline suggestions for improvement from the AI.<!-- {"cell":{"backgroundColor":"#F8FAFD","borderBottom":true,"borderLeft":true,"borderRight":true,"borderTop":true,"color":"#1B1C1D"}} -->|Must-Have<!-- {"cell":{"backgroundColor":"#F8FAFD","borderBottom":true,"borderLeft":true,"borderRight":true,"borderTop":true,"color":"#1B1C1D"}} -->|
\

### **Epic 4.5: LOI & Deadline Management**

\

The system must help users manage time-sensitive tasks.

| | | | |
|-|-|-|-|
|ID<!-- {"cell":{"backgroundColor":"#F8FAFD","borderBottom":true,"borderLeft":true,"borderRight":true,"borderTop":true,"color":"#1B1C1D"}} -->|User Story<!-- {"cell":{"backgroundColor":"#F8FAFD","borderBottom":true,"borderLeft":true,"borderRight":true,"borderTop":true,"color":"#1B1C1D"}} -->|Details & Acceptance Criteria<!-- {"cell":{"backgroundColor":"#F8FAFD","borderBottom":true,"borderLeft":true,"borderRight":true,"borderTop":true,"color":"#1B1C1D"}} -->|Priority<!-- {"cell":{"backgroundColor":"#F8FAFD","borderBottom":true,"borderLeft":true,"borderRight":true,"borderTop":true,"color":"#1B1C1D"}} -->|
|4.5.1<!-- {"cell":{"backgroundColor":"#F8FAFD","borderBottom":true,"borderLeft":true,"borderRight":true,"borderTop":true,"color":"#1B1C1D"}} -->|As a user, I want to quickly draft a Letter of Inquiry (LOI).<!-- {"cell":{"backgroundColor":"#F8FAFD","borderBottom":true,"borderLeft":true,"borderRight":true,"borderTop":true,"color":"#1B1C1D"}} -->|A simple workflow allows users to generate an LOI using key fields from their org profile and the target foundation's profile.<!-- {"cell":{"backgroundColor":"#F8FAFD","borderBottom":true,"borderLeft":true,"borderRight":true,"borderTop":true,"color":"#1B1C1D"}} -->|Must-Have<!-- {"cell":{"backgroundColor":"#F8FAFD","borderBottom":true,"borderLeft":true,"borderRight":true,"borderTop":true,"color":"#1B1C1D"}} -->|
|4.5.2<!-- {"cell":{"backgroundColor":"#F8FAFD","borderBottom":true,"borderLeft":true,"borderRight":true,"borderTop":true,"color":"#1B1C1D"}} -->|As a user, I want to see all my deadlines on a dashboard or calendar.<!-- {"cell":{"backgroundColor":"#F8FAFD","borderBottom":true,"borderLeft":true,"borderRight":true,"borderTop":true,"color":"#1B1C1D"}} -->|The main dashboard visually displays upcoming LOI and application deadlines for all shortlisted foundations.<!-- {"cell":{"backgroundColor":"#F8FAFD","borderBottom":true,"borderLeft":true,"borderRight":true,"borderTop":true,"color":"#1B1C1D"}} -->|Must-Have<!-- {"cell":{"backgroundColor":"#F8FAFD","borderBottom":true,"borderLeft":true,"borderRight":true,"borderTop":true,"color":"#1B1C1D"}} -->|
|4.5.3<!-- {"cell":{"backgroundColor":"#F8FAFD","borderBottom":true,"borderLeft":true,"borderRight":true,"borderTop":true,"color":"#1B1C1D"}} -->|As a user, I want to receive reminders for upcoming deadlines.<!-- {"cell":{"backgroundColor":"#F8FAFD","borderBottom":true,"borderLeft":true,"borderRight":true,"borderTop":true,"color":"#1B1C1D"}} -->|The system should trigger email or in-app notifications 30, 14, and 7 days before a deadline.<!-- {"cell":{"backgroundColor":"#F8FAFD","borderBottom":true,"borderLeft":true,"borderRight":true,"borderTop":true,"color":"#1B1C1D"}} -->|Should-Have<!-- {"cell":{"backgroundColor":"#F8FAFD","borderBottom":true,"borderLeft":true,"borderRight":true,"borderTop":true,"color":"#1B1C1D"}} -->|
\

### **Epic 4.6: Admin & Pilot Support**

\

The system must be monitorable for the pilot program.

| | | | |
|-|-|-|-|
|ID<!-- {"cell":{"backgroundColor":"#F8FAFD","borderBottom":true,"borderLeft":true,"borderRight":true,"borderTop":true,"color":"#1B1C1D"}} -->|User Story<!-- {"cell":{"backgroundColor":"#F8FAFD","borderBottom":true,"borderLeft":true,"borderRight":true,"borderTop":true,"color":"#1B1C1D"}} -->|Details & Acceptance Criteria<!-- {"cell":{"backgroundColor":"#F8FAFD","borderBottom":true,"borderLeft":true,"borderRight":true,"borderTop":true,"color":"#1B1C1D"}} -->|Priority<!-- {"cell":{"backgroundColor":"#F8FAFD","borderBottom":true,"borderLeft":true,"borderRight":true,"borderTop":true,"color":"#1B1C1D"}} -->|
|4.6.1<!-- {"cell":{"backgroundColor":"#F8FAFD","borderBottom":true,"borderLeft":true,"borderRight":true,"borderTop":true,"color":"#1B1C1D"}} -->|As a Product Admin, I want a dashboard to monitor pilot usage.<!-- {"cell":{"backgroundColor":"#F8FAFD","borderBottom":true,"borderLeft":true,"borderRight":true,"borderTop":true,"color":"#1B1C1D"}} -->|A secure admin panel shows anonymized usage stats (e.g., number of profiles completed, drafts generated) to track engagement and identify friction points.<!-- {"cell":{"backgroundColor":"#F8FAFD","borderBottom":true,"borderLeft":true,"borderRight":true,"borderTop":true,"color":"#1B1C1D"}} -->|Must-Have<!-- {"cell":{"backgroundColor":"#F8FAFD","borderBottom":true,"borderLeft":true,"borderRight":true,"borderTop":true,"color":"#1B1C1D"}} -->|

---

\

### 5. Non-Functional Requirements

\

- **Security:** All user data, especially uploaded financial documents (990s, statements) and IRS documentation, must be encrypted at rest and in transit. Authentication must be handled securely via Google OAuth.

- **Performance:** Page load times should be under 3 seconds. AI generation of a draft application should complete in under 60 seconds.

- **Usability:** The interface must be modern, intuitive, and require minimal training. It must be responsive and functional on modern web browsers (Chrome, Firefox, Safari).

- **Scalability:** While the MVP focuses on Hawaii, the architecture (database schema, backend services) must be designed to support expansion to other regions without major refactoring.

- **Availability:** The application will target an uptime of 99.5% during the pilot phase.


---

\

### 6. Assumptions & Dependencies

\

- **Assumptions:**

    - Pilot users will have a Google account for authentication.

    - Users are willing to upload sensitive documents (e.g., financial statements, governance docs) to a secure cloud platform.

    - Foundation RFPs, while varied, contain common, parsable structures that an AI model can effectively analyze.

- **Dependencies:**

    - **Google Cloud Platform / Firebase:** For reliable OAuth2 authentication.

    - **Third-Party AI/LLM API:** Dependency on an external service like OpenAI (GPT series) or Google (Gemini) for document analysis and text generation. API availability and cost are key factors.

    - **Initial Data Seeding:** The project requires an upfront effort to research and manually populate the database with profiles for 10-20 major foundations in Hawaii.


---

\

### 7. Out of Scope for MVP

\

The following features will **not** be included in this initial MVP release to ensure a focused and timely launch:

- Direct submission of applications to foundations via the platform.

- Government grant (grants.gov, SBA) support.

- Advanced real-time collaboration features (e.g., live co-editing of drafts).

- Native mobile applications (iOS/Android).

- Subscription management and payment processing.

- Advanced analytics and reporting dashboards for users.

- Direct integration with accounting software (e.g., QuickBooks).


---

\

### 8. Go-to-Market & Launch Plan

\

1. **Phase 1: Pre-Launch Build (Weeks 1-8)**

    1. Implement user authentication (Epic 4.1).

    1. Build the onboarding interview and Organization Profile database structure (Epic 4.2).

    1. Manually research and pre-populate the database with at least 15 Hawaii foundation profiles.

    1. Develop the core grant templates and the AI generation workflow (Epic 4.4).

1. **Phase 2: Pilot Deployment (Week 9)**

    1. Onboard 2-3 selected pilot organizations.

    1. Provide direct support and training to ensure successful adoption.

    1. Deploy the admin monitoring dashboard (Epic 4.6).

1. **Phase 3: Feedback & Iteration (Weeks 10-14)**

    1. Hold weekly check-ins with pilot users to gather feedback.

    1. Prioritize and fix bugs.

    1. Iterate on the highest-impact features based on user input (e.g., improving the AI output, refining the UI).

1. **Phase 4: Post-MVP Roadmap Planning**

    1. Analyze pilot data and feedback to make a go/no-go decision on wider launch.

    1. Develop the roadmap for V1.1, incorporating features deemed out of scope for the MVP.


---

\

### 9. Appendix: Technical Stack Suggestions

\

- **Frontend:** React or Next.js for a modern, component-based UI.

- **Backend Platform: Supabase**

    - This single platform provides the **PostgreSQL database**, **user authentication** (including Google sign-in), **instant APIs**, and **file storage** needed for the MVP.

- **AI/LLM Integration:** OpenAI API or Google AI Platform (Gemini API) for document parsing and generation.

- **Deployment:** Vercel, Netlify (for frontend), and AWS/Google Cloud/Heroku (for backend and database).

\