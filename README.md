# Foundation Grant Application Assistant

An AI-powered web application that helps small nonprofits and businesses efficiently navigate foundation grant funding. Built with Next.js, Supabase, and OpenAI.

## Features

### Core Features
- **AI-Powered Application Generation**: Upload RFP documents and generate tailored grant applications
- **Organization Profile Management**: Comprehensive onboarding and profile system
- **Foundation Research**: Browse and search curated foundation database (Hawaii focus)
- **User Authentication**: Secure Google OAuth integration
- **Team Collaboration**: Multi-user organizations with role-based access
- **Document Management**: Secure file upload and storage
- **Deadline Tracking**: Visual deadline management and reminders

### Technical Features
- **Next.js 15** with TypeScript and App Router
- **Supabase** for database, authentication, and file storage
- **OpenAI GPT-4** for document analysis and content generation
- **Tailwind CSS** for modern, responsive UI
- **Row Level Security (RLS)** for data protection
- **Real-time updates** via Supabase subscriptions

## Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Supabase account
- OpenAI API key
- Google Cloud Console project (for OAuth)

### 1. Clone and Install
```bash
git clone <repository-url>
cd grants-webapp
npm install
```

### 2. Environment Setup
Copy the example environment file:
```bash
cp .env.local.example .env.local
```

Fill in your environment variables:
```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key

# OpenAI Configuration
OPENAI_API_KEY=your_openai_api_key

# Application Configuration
NEXTAUTH_SECRET=your_nextauth_secret
NEXTAUTH_URL=http://localhost:3000
```

### 3. Database Setup
1. Create a new Supabase project
2. Run the schema creation script:
   ```sql
   -- In Supabase SQL Editor
   -- Copy and paste contents of supabase/schema.sql
   ```
3. (Optional) Seed with Hawaii foundation data:
   ```sql
   -- Copy and paste contents of supabase/seed-foundations.sql
   ```

### 4. Google OAuth Setup
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing
3. Enable Google+ API
4. Create OAuth 2.0 credentials:
   - Authorized JavaScript origins: `http://localhost:3000`
   - Authorized redirect URIs: `http://localhost:3000/auth/callback`
5. Add credentials to Supabase:
   - Go to Authentication > Providers > Google
   - Add your Client ID and Client Secret

### 5. Run Development Server
```bash
npm run dev
```

Visit `http://localhost:3000` to see the application.

## Project Structure

```
grants-webapp/
├── app/                          # Next.js App Router
│   ├── auth/                     # Authentication pages
│   ├── dashboard/                # Protected dashboard pages
│   ├── globals.css               # Global styles
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Home page
├── components/                   # React components
│   ├── ui/                       # Reusable UI components
│   ├── dashboard/                # Dashboard-specific components
│   ├── onboarding/               # User onboarding flow
│   ├── foundations/              # Foundation research components
│   └── applications/             # Grant application components
├── lib/                          # Utility libraries
│   ├── auth.ts                   # Authentication helpers
│   ├── supabase.ts               # Supabase client and types
│   ├── openai.ts                 # OpenAI integration
│   └── utils.ts                  # General utilities
├── supabase/                     # Database schema and seeds
│   ├── schema.sql                # Database schema
│   └── seed-foundations.sql      # Sample foundation data
└── public/                       # Static assets
```

## Database Schema

### Core Tables
- **users**: User profiles (extends Supabase auth.users)
- **organizations**: Organization profiles and settings
- **user_organizations**: Many-to-many with roles (admin/staff)
- **foundations**: Foundation profiles and metadata
- **foundation_interactions**: CRM interaction tracking
- **grant_applications**: Application drafts and submissions
- **documents**: File uploads and metadata
- **grant_templates**: Application templates

### Security
- Row Level Security (RLS) enabled on all tables
- Users can only access their organization's data
- Role-based permissions (admin vs staff)
- Secure file storage with Supabase Storage

## API Integration

### OpenAI Features
- **RFP Analysis**: Extract requirements from uploaded documents
- **Application Generation**: Create tailored grant applications
- **Content Improvement**: Provide suggestions for better applications

### Supabase Features
- **Authentication**: Google OAuth integration
- **Database**: PostgreSQL with real-time subscriptions
- **Storage**: Secure file uploads for documents
- **Edge Functions**: Serverless functions for complex operations

## Development Commands

```bash
# Development
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run type-check   # Run TypeScript checks

# Database
npx supabase start   # Start local Supabase (if using locally)
npx supabase stop    # Stop local Supabase
```

## Deployment

### Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Add environment variables in Vercel dashboard
3. Deploy automatically on push to main

### Manual Deployment
1. Build the application:
   ```bash
   npm run build
   ```
2. Deploy the `.next` folder to your hosting provider
3. Set up environment variables on your hosting platform

### Database Migration
- Run schema updates through Supabase dashboard
- Use Supabase CLI for local development and migrations

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase project URL | Yes |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anonymous key | Yes |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase service role key | Yes |
| `OPENAI_API_KEY` | OpenAI API key for AI features | Yes |
| `NEXTAUTH_SECRET` | Random secret for session encryption | Yes |
| `NEXTAUTH_URL` | Your application URL | Yes |

## Security Considerations

### Data Protection
- All sensitive data encrypted at rest and in transit
- Row Level Security prevents unauthorized data access
- File uploads are virus-scanned and size-limited
- API keys are server-side only

### Authentication
- OAuth 2.0 with Google for secure authentication
- Session-based authentication with secure cookies
- Automatic session refresh and logout on expiry

### Best Practices
- Environment variables for all secrets
- HTTPS required in production
- Regular security updates for dependencies
- Audit logs for sensitive operations

## Performance Optimization

### Frontend
- Next.js Image Optimization for faster loading
- Component lazy loading for better performance
- Tailwind CSS purging for smaller bundle sizes
- Static generation where possible

### Backend
- Database indexing for common queries
- Connection pooling via Supabase
- Caching for foundation data and templates
- Optimized AI API calls with request batching

## Contributing

### Development Workflow
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

### Code Style
- Follow TypeScript best practices
- Use Prettier for code formatting
- Follow conventional commit messages
- Add JSDoc comments for complex functions

## Support

### Common Issues
- **Build Errors**: Check Node.js version (18+ required)
- **Authentication Issues**: Verify Google OAuth configuration
- **Database Errors**: Check Supabase connection and RLS policies
- **AI Generation Fails**: Verify OpenAI API key and quota

### Getting Help
- Check the GitHub Issues for known problems
- Review the Supabase and OpenAI documentation
- Contact the development team for urgent issues

## License

MIT License - see LICENSE file for details.

## Roadmap

### Phase 1 Complete ✅
- Core authentication and user management
- Organization onboarding and profiles
- Foundation research interface
- AI-powered application generation
- Basic dashboard and navigation

### Phase 2 (Planned)
- Letter of Inquiry (LOI) generation
- Deadline notifications and reminders
- Enhanced CRM features for foundation relationships
- Document version control and collaboration
- Advanced search and filtering

### Phase 3 (Future)
- Government grant support (grants.gov integration)
- Mobile application
- Advanced analytics and reporting
- Third-party integrations (accounting software)
- Multi-language support

---

Built with ❤️ for the nonprofit community by KanakaTech