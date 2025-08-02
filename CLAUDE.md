# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is the **Foundation Grant Application Assistant** - a fully implemented web application designed to help small businesses and nonprofit organizations efficiently navigate foundation grant funding. Built with Next.js, Supabase, and OpenAI.

## Current Project State

**✅ FULLY IMPLEMENTED**: Complete MVP application with all core features.

- **Status**: Production-ready MVP implementation
- **Documentation**: `grants-webapp-prd.md` (original requirements), `README.md` (implementation guide)
- **Full Implementation**: Complete Next.js application with database schema, AI integration, and authentication

## Implemented Technical Architecture

The application is built with the following production-ready stack:

### Frontend
- **Framework**: Next.js 15 with TypeScript and App Router
- **Styling**: Tailwind CSS with shadcn/ui components
- **Authentication**: Google OAuth via Supabase Auth
- **State Management**: React hooks and Supabase real-time

### Backend Platform
- **Database**: Supabase (PostgreSQL with Row Level Security)
- **Authentication**: Supabase Auth with Google OAuth
- **File Storage**: Supabase Storage for document uploads
- **APIs**: Supabase auto-generated REST APIs

### AI Integration
- **Provider**: OpenAI GPT-4 API
- **Features**: RFP document analysis, grant application generation, content improvement suggestions
- **File Processing**: PDF/DOCX parsing and content extraction

### Deployment
- **Recommended**: Vercel (seamless Next.js integration)
- **Alternative**: Any Node.js hosting platform
- **Database**: Supabase cloud hosting

## Core Application Features (Implemented)

1. **User Authentication & Role Management** ✅ 
   - Google OAuth integration via Supabase
   - Multi-user organizations with admin/staff roles
   - Secure session management and permissions

2. **Organization Profile Management** ✅
   - Multi-step onboarding wizard
   - Comprehensive organization data collection
   - Document upload capabilities (ready for 990s, IRS letters)
   - Editable organization profiles

3. **Foundation Research & CRM** ✅
   - Pre-populated database of 15 Hawaii foundations
   - Advanced search and filtering interface
   - Foundation detail pages with contact information
   - Shortlisting and relationship tracking (structure ready)

4. **AI-Powered Application Generation** ✅
   - Multi-step application wizard
   - RFP document upload and analysis (OpenAI integration)
   - Three grant templates (Program, Capital, Capacity)
   - AI-powered content generation and matching
   - Rich text editing and improvement suggestions

5. **Dashboard & Navigation** ✅
   - Clean, intuitive dashboard interface
   - Quick action cards for common tasks
   - Recent activity and deadline overview
   - Responsive design for all devices

6. **Database & Security** ✅
   - Complete PostgreSQL schema with RLS
   - Secure file storage system
   - Role-based data access controls
   - Audit trails and data protection

## Development Commands

The following npm scripts are available:

- `npm run dev` - Start development server on localhost:3000
- `npm run build` - Build application for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint for code quality
- `npm run type-check` - Run TypeScript type checking

## Key Implementation Notes

### Security Requirements
- All user data must be encrypted at rest and in transit
- Special attention to financial documents (990s, IRS documentation)
- Secure file upload and storage implementation required

### AI Integration
- Document parsing for RFP analysis
- Template matching between RFP requirements and organization profiles
- Draft application generation with user editing capabilities

### Database Schema Considerations
- Multi-tenant organization structure
- User roles (Admin, Staff/Collaborator)
- Foundation profiles with CRM capabilities
- Document storage and retrieval system

## Target Users
- Small nonprofits and businesses in Hawaii (initial pilot)
- Organizations with <$500K annual budgets
- Users with limited grant writing experience

## Development Phases

1. **Phase 1 (Weeks 1-8)**: Core authentication, onboarding, AI generation
2. **Phase 2 (Week 9)**: Pilot deployment with 2-3 Hawaii organizations
3. **Phase 3 (Weeks 10-14)**: Feedback iteration and refinement
4. **Phase 4**: Post-MVP roadmap planning

## Important Files

- `grants-webapp-prd.md` - Complete Product Requirements Document with detailed feature specifications, user stories, and technical requirements

## Key File Locations

### Core Application Files
- `/app/page.tsx` - Landing page
- `/app/layout.tsx` - Root layout with global styles
- `/app/auth/signin/page.tsx` - Authentication page
- `/app/dashboard/page.tsx` - Main dashboard
- `/app/dashboard/foundations/page.tsx` - Foundation research
- `/app/dashboard/applications/new/page.tsx` - Application wizard

### Configuration Files
- `/lib/supabase.ts` - Database client and type definitions
- `/lib/auth.ts` - Authentication helpers
- `/lib/openai.ts` - AI integration and document processing
- `/supabase/schema.sql` - Complete database schema
- `/supabase/seed-foundations.sql` - Hawaii foundation data

### UI Components
- `/components/ui/` - Reusable UI components (shadcn/ui)
- `/components/dashboard/` - Dashboard-specific components
- `/components/onboarding/` - User onboarding flow
- `/components/foundations/` - Foundation research interface
- `/components/applications/` - Grant application wizard

## Setup and Deployment

1. **Prerequisites**: Node.js 18+, Supabase account, OpenAI API key, Google OAuth setup
2. **Installation**: `npm install` after cloning
3. **Environment**: Copy `.env.local.example` and fill in credentials
4. **Database**: Run SQL scripts in Supabase to set up schema and seed data
5. **Development**: `npm run dev` to start local server
6. **Deployment**: Deploy to Vercel with environment variables configured

See `README.md` for detailed setup instructions.