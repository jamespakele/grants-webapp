-- Enable necessary extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create users table (extends Supabase auth.users)
CREATE TABLE users (
  id UUID REFERENCES auth.users(id) PRIMARY KEY,
  email VARCHAR NOT NULL UNIQUE,
  full_name VARCHAR,
  avatar_url VARCHAR,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create organizations table
CREATE TABLE organizations (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name VARCHAR NOT NULL,
  mission_statement TEXT,
  tax_exempt_status VARCHAR,
  service_areas TEXT[],
  annual_budget DECIMAL(12,2),
  year_founded INTEGER,
  website_url VARCHAR,
  phone VARCHAR,
  address TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create user_organizations junction table (many-to-many with roles)
CREATE TABLE user_organizations (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  organization_id UUID REFERENCES organizations(id) ON DELETE CASCADE,
  role VARCHAR CHECK (role IN ('admin', 'staff')) NOT NULL DEFAULT 'staff',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, organization_id)
);

-- Create foundations table
CREATE TABLE foundations (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name VARCHAR NOT NULL,
  description TEXT,
  focus_areas TEXT[],
  location VARCHAR,
  website_url VARCHAR,
  contact_email VARCHAR,
  contact_phone VARCHAR,
  average_grant_size DECIMAL(12,2),
  deadline_info TEXT,
  application_requirements TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create foundation_interactions table (CRM functionality)
CREATE TABLE foundation_interactions (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  organization_id UUID REFERENCES organizations(id) ON DELETE CASCADE,
  foundation_id UUID REFERENCES foundations(id) ON DELETE CASCADE,
  interaction_type VARCHAR CHECK (interaction_type IN ('call', 'email', 'meeting', 'note')) NOT NULL,
  contact_name VARCHAR,
  contact_title VARCHAR,
  notes TEXT,
  interaction_date TIMESTAMPTZ NOT NULL,
  created_by UUID REFERENCES users(id),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create organization_foundations table (shortlisted foundations)
CREATE TABLE organization_foundations (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  organization_id UUID REFERENCES organizations(id) ON DELETE CASCADE,
  foundation_id UUID REFERENCES foundations(id) ON DELETE CASCADE,
  is_shortlisted BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(organization_id, foundation_id)
);

-- Create grant_applications table
CREATE TABLE grant_applications (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  organization_id UUID REFERENCES organizations(id) ON DELETE CASCADE,
  foundation_id UUID REFERENCES foundations(id) ON DELETE CASCADE,
  title VARCHAR NOT NULL,
  template_type VARCHAR CHECK (template_type IN ('program', 'capital', 'capacity')) NOT NULL,
  content TEXT,
  status VARCHAR CHECK (status IN ('draft', 'submitted', 'approved', 'rejected')) DEFAULT 'draft',
  deadline TIMESTAMPTZ,
  amount_requested DECIMAL(12,2),
  created_by UUID REFERENCES users(id),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create documents table (for file uploads)
CREATE TABLE documents (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  organization_id UUID REFERENCES organizations(id) ON DELETE CASCADE,
  file_name VARCHAR NOT NULL,
  file_type VARCHAR NOT NULL,
  file_size BIGINT,
  storage_path VARCHAR NOT NULL,
  document_type VARCHAR CHECK (document_type IN ('irs_letter', 'form_990', 'rfp', 'application', 'other')) NOT NULL,
  uploaded_by UUID REFERENCES users(id),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create grant_templates table
CREATE TABLE grant_templates (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name VARCHAR NOT NULL,
  template_type VARCHAR CHECK (template_type IN ('program', 'capital', 'capacity')) NOT NULL,
  content_template TEXT NOT NULL,
  description TEXT,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create deadline_reminders table
CREATE TABLE deadline_reminders (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  grant_application_id UUID REFERENCES grant_applications(id) ON DELETE CASCADE,
  reminder_date TIMESTAMPTZ NOT NULL,
  reminder_type VARCHAR CHECK (reminder_type IN ('30_days', '14_days', '7_days', '1_day')) NOT NULL,
  sent_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Row Level Security (RLS) Policies

-- Enable RLS on all tables
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE organizations ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_organizations ENABLE ROW LEVEL SECURITY;
ALTER TABLE foundations ENABLE ROW LEVEL SECURITY;
ALTER TABLE foundation_interactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE organization_foundations ENABLE ROW LEVEL SECURITY;
ALTER TABLE grant_applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE grant_templates ENABLE ROW LEVEL SECURITY;
ALTER TABLE deadline_reminders ENABLE ROW LEVEL SECURITY;

-- Users can only access their own records
CREATE POLICY "Users can view own profile" ON users FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON users FOR UPDATE USING (auth.uid() = id);

-- Organization access based on user_organizations membership
CREATE POLICY "Users can view organizations they belong to" ON organizations FOR SELECT 
USING (id IN (SELECT organization_id FROM user_organizations WHERE user_id = auth.uid()));

CREATE POLICY "Admins can update their organizations" ON organizations FOR UPDATE
USING (id IN (SELECT organization_id FROM user_organizations WHERE user_id = auth.uid() AND role = 'admin'));

-- Foundation access (public read, admin write)
CREATE POLICY "Anyone can view foundations" ON foundations FOR SELECT TO authenticated USING (true);
CREATE POLICY "Only service role can modify foundations" ON foundations FOR ALL USING (false);

-- User organization access
CREATE POLICY "Users can view their org memberships" ON user_organizations FOR SELECT 
USING (user_id = auth.uid());

CREATE POLICY "Admins can manage org memberships" ON user_organizations FOR ALL
USING (organization_id IN (SELECT organization_id FROM user_organizations WHERE user_id = auth.uid() AND role = 'admin'));

-- Foundation interactions access
CREATE POLICY "Users can view org foundation interactions" ON foundation_interactions FOR SELECT
USING (organization_id IN (SELECT organization_id FROM user_organizations WHERE user_id = auth.uid()));

CREATE POLICY "Users can create foundation interactions" ON foundation_interactions FOR INSERT
WITH CHECK (organization_id IN (SELECT organization_id FROM user_organizations WHERE user_id = auth.uid()));

-- Grant applications access
CREATE POLICY "Users can view org grant applications" ON grant_applications FOR SELECT
USING (organization_id IN (SELECT organization_id FROM user_organizations WHERE user_id = auth.uid()));

CREATE POLICY "Users can manage org grant applications" ON grant_applications FOR ALL
USING (organization_id IN (SELECT organization_id FROM user_organizations WHERE user_id = auth.uid()));

-- Documents access
CREATE POLICY "Users can view org documents" ON documents FOR SELECT
USING (organization_id IN (SELECT organization_id FROM user_organizations WHERE user_id = auth.uid()));

CREATE POLICY "Users can upload org documents" ON documents FOR INSERT
WITH CHECK (organization_id IN (SELECT organization_id FROM user_organizations WHERE user_id = auth.uid()));

-- Grant templates are public
CREATE POLICY "Anyone can view templates" ON grant_templates FOR SELECT TO authenticated USING (is_active = true);

-- Functions and Triggers

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Add triggers for updated_at
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users 
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_organizations_updated_at BEFORE UPDATE ON organizations 
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_foundations_updated_at BEFORE UPDATE ON foundations 
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_grant_applications_updated_at BEFORE UPDATE ON grant_applications 
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_grant_templates_updated_at BEFORE UPDATE ON grant_templates 
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Function to handle new user registration
CREATE OR REPLACE FUNCTION public.handle_new_user() 
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.users (id, email, full_name, avatar_url)
  VALUES (new.id, new.email, new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'avatar_url');
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger for new user registration
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();