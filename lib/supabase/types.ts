/**
 * Types de la base Supabase (schéma public), écrits d'après supabase/migrations/.
 * Quand le projet sera relié à la CLI, les remplacer par :
 *   npx supabase gen types typescript --project-id <ref> > lib/supabase/types.ts
 */

type Table<Row, Required extends keyof Row = never> = {
  Row: Row;
  Insert: Pick<Row, Required> & Partial<Omit<Row, Required>>;
  Update: Partial<Row>;
  Relationships: [];
};

export type Profile = {
  id: string;
  full_name: string | null;
  account_type: 'particulier' | 'pro';
  organisation: string | null;
  job_title: string | null;
  metier_slug: string | null;
  newsletter: boolean;
  created_at: string;
  updated_at: string;
};

export type Organization = {
  id: string;
  name: string;
  org_type: string | null;
  siret: string | null;
  seats: number;
  created_at: string;
  updated_at: string;
};

export type OrganizationMember = {
  organization_id: string;
  user_id: string;
  role: 'owner' | 'admin' | 'member';
  created_at: string;
};

export type CourseRow = {
  slug: string;
  title: string;
  status: 'disponible' | 'bientot' | 'archive';
  price_cents: number;
  currency: string;
  included_in_plus: boolean;
  created_at: string;
  updated_at: string;
};

export type Order = {
  id: string;
  user_id: string | null;
  organization_id: string | null;
  kind: 'course' | 'subscription' | 'seats';
  course_slug: string | null;
  quantity: number;
  amount_cents: number;
  currency: string;
  status: 'pending' | 'paid' | 'refunded' | 'failed' | 'cancelled';
  provider: string;
  provider_ref: string | null;
  created_at: string;
  updated_at: string;
};

export type Subscription = {
  id: string;
  user_id: string;
  plan: 'plus';
  status: 'trialing' | 'active' | 'past_due' | 'cancelled' | 'expired';
  current_period_end: string | null;
  provider: string;
  provider_ref: string | null;
  created_at: string;
  updated_at: string;
};

export type Enrollment = {
  user_id: string;
  course_slug: string;
  source: 'free' | 'purchase' | 'subscription' | 'organization' | 'gift';
  order_id: string | null;
  completed_at: string | null;
  created_at: string;
};

export type CourseProgress = {
  user_id: string;
  course_slug: string;
  module_slug: string;
  quiz_score: number | null;
  completed_at: string;
};

type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type DiagnosticResult = {
  id: string;
  user_id: string;
  metier_slug: string | null;
  answers: Json;
  result: Json;
  created_at: string;
};

export type WaitlistRow = {
  id: number;
  email: string;
  profile: string | null;
  source: string | null;
  consent_at: string;
  created_at: string;
};

export type ContactRequest = {
  id: number;
  name: string;
  email: string;
  organisation: string | null;
  role: string | null;
  org_type: string;
  subject: string;
  message: string;
  consent_at: string;
  status: string;
  created_at: string;
};

export type Database = {
  public: {
    Tables: {
      profiles: Table<Profile, 'id'>;
      organizations: Table<Organization, 'name'>;
      organization_members: Table<OrganizationMember, 'organization_id' | 'user_id'>;
      courses: Table<CourseRow, 'slug' | 'title'>;
      orders: Table<Order, 'kind' | 'amount_cents'>;
      subscriptions: Table<Subscription, 'user_id' | 'status'>;
      enrollments: Table<Enrollment, 'user_id' | 'course_slug' | 'source'>;
      course_progress: Table<CourseProgress, 'user_id' | 'course_slug' | 'module_slug'>;
      diagnostic_results: Table<DiagnosticResult, 'user_id' | 'answers' | 'result'>;
      waitlist: Table<WaitlistRow, 'email' | 'consent_at'>;
      contact_requests: Table<ContactRequest, 'name' | 'email' | 'org_type' | 'subject' | 'message' | 'consent_at'>;
    };
    Views: { [_ in never]: never };
    Functions: { [_ in never]: never };
    Enums: { [_ in never]: never };
    CompositeTypes: { [_ in never]: never };
  };
};
