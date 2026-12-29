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

export type AccessRequest = {
  id: string;
  reference: string;
  course_slug: string;
  course_title: string;
  price_label: string;
  name: string;
  email: string;
  buyer: 'particulier' | 'organisation';
  organisation: string | null;
  places: number;
  message: string | null;
  status: 'demande' | 'paye' | 'annule';
  token: string;
  max_devices: number;
  uses: number;
  lien: string;
  consent_at: string;
  paid_at: string | null;
  created_at: string;
};

export type CourseGrant = {
  email: string;
  course_slug: string;
  request_id: string | null;
  created_at: string;
};

export type Order = {
  id: string;
  user_id: string | null;
  organization_id: string | null;
  kind: 'course' | 'subscription' | 'seats' | 'report' | 'engagement';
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
  plan: 'plus' | 'observatoire';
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
  organization_id: string | null;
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
  user_id: string | null;
  metier_slug: string | null;
  answers: Json;
  result: Json;
  hours_week: number | null;
  gain_low: number | null;
  gain_high: number | null;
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

export type Invitation = {
  id: string;
  organization_id: string;
  email: string;
  role: 'admin' | 'member';
  token_hash: string;
  invited_by: string | null;
  expires_at: string;
  accepted_at: string | null;
  created_at: string;
};

export type Certificate = {
  id: string;
  code: string;
  user_id: string;
  course_slug: string;
  full_name: string;
  issued_at: string;
};

export type CourseNotification = {
  id: number;
  email: string;
  course_slug: string;
  user_id: string | null;
  consent_at: string;
  notified_at: string | null;
  created_at: string;
};

export type AccessCode = {
  id: string;
  code: string;
  organization_id: string;
  engagement_id: string | null;
  label: string | null;
  course_slug: string | null;
  access_until: string | null;
  max_uses: number;
  expires_at: string | null;
  created_at: string;
};

export type AccessCodeRedemption = { code_id: string; user_id: string; redeemed_at: string };

export type Offer = 'diagnostic' | 'formation_collective' | 'accompagnement' | 'licence' | 'etude' | 'conference' | 'diagnostic_territorial' | 'programme_territorial';

export type Engagement = {
  id: string;
  organization_id: string;
  offer: Offer;
  title: string;
  status: 'devis' | 'signe' | 'en_cours' | 'livre' | 'annule';
  amount_cents: number | null;
  starts_on: string | null;
  ends_on: string | null;
  internal_notes: string | null;
  created_at: string;
  updated_at: string;
};

export type EngagementStep = {
  id: string;
  engagement_id: string;
  position: number;
  title: string;
  status: 'a_venir' | 'en_cours' | 'fait';
  due_on: string | null;
  done_on: string | null;
};

export type Territory = {
  organization_id: string;
  level: 'commune' | 'epci' | 'departement' | 'region' | 'bassin';
  insee_code: string | null;
  population: number | null;
  region: string | null;
};

export type EventRow = {
  id: string;
  organization_id: string | null;
  engagement_id: string | null;
  title: string;
  kind: 'atelier' | 'conference' | 'webinaire';
  audience: string | null;
  starts_at: string;
  ends_at: string | null;
  location: string | null;
  online: boolean;
  capacity: number | null;
  is_public: boolean;
  status: 'brouillon' | 'ouvert' | 'complet' | 'termine' | 'annule';
  created_at: string;
};

export type EventRegistration = {
  id: string;
  event_id: string;
  user_id: string | null;
  name: string;
  email: string;
  attended: boolean | null;
  consent_at: string;
  created_at: string;
};

export type Report = {
  slug: string;
  title: string;
  summary: string | null;
  status: 'brouillon' | 'publie';
  access: 'libre' | 'payant' | 'abonnes';
  price_cents: number;
  file_path: string | null;
  published_at: string | null;
  created_at: string;
  updated_at: string;
};

export type ReportAccess = {
  user_id: string;
  report_slug: string;
  source: 'purchase' | 'organization' | 'gift';
  order_id: string | null;
  created_at: string;
};

export type Contribution = {
  id: number;
  user_id: string | null;
  name: string | null;
  email: string | null;
  metier: string | null;
  sector: string | null;
  kind: 'temoignage' | 'donnees' | 'usage' | 'autre';
  message: string;
  may_publish: boolean;
  consent_at: string;
  status: 'nouveau' | 'lu' | 'retenu' | 'ecarte';
  created_at: string;
};

export type MetierRow = {
  slug: string;
  title: string;
  family: string;
  exposure: 'forte' | 'moyenne' | 'modérée';
  summary: string | null;
  aliases: string[];
  rome_code: string | null;
  status: 'brouillon' | 'publie';
  created_at: string;
  updated_at: string;
};
export type MetierTask = { metier_slug: string; kind: 'exposee' | 'preservee'; position: number; label: string };
export type Skill = {
  slug: string;
  label: string;
  category: 'ia' | 'numerique' | 'relationnelle' | 'metier' | 'transversale' | null;
  description: string | null;
  created_at: string;
};
export type MetierSkill = { metier_slug: string; skill_slug: string; position: number };
export type MetierBridge = { metier_slug: string; position: number; label: string; target_slug: string | null };
export type Source = {
  id: string;
  label: string;
  title: string | null;
  publisher: string | null;
  published_on: string | null;
  url: string | null;
  kind: 'etude' | 'rapport' | 'statistique' | 'institution' | 'loi' | 'presse' | 'entreprise' | 'autre';
  reliability: number | null;
  internal_notes: string | null;
  created_at: string;
  updated_at: string;
};
export type SourceLink = { source_id: string; target_type: 'article' | 'report' | 'metier'; target_slug: string; position: number };
export type StudyRequest = {
  id: number;
  user_id: string | null;
  name: string;
  email: string;
  organisation: string;
  role: string | null;
  org_type: string;
  scope: 'secteur' | 'metiers' | 'territoire' | 'entreprise' | 'autre';
  subject: string;
  territory: string | null;
  objective: string;
  deadline: 'moins-3-mois' | '3-6-mois' | 'plus-6-mois' | 'non-defini' | null;
  budget: 'moins-5k' | '5-15k' | '15-50k' | 'plus-50k' | 'non-defini' | null;
  consent_at: string;
  status: 'nouveau' | 'qualifie' | 'devis' | 'signe' | 'perdu';
  engagement_id: string | null;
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
      access_requests: Table<AccessRequest, 'reference' | 'course_slug' | 'course_title' | 'price_label' | 'name' | 'email' | 'buyer' | 'token' | 'consent_at'>;
      course_grants: Table<CourseGrant, 'email' | 'course_slug'>;
      contact_requests: Table<ContactRequest, 'name' | 'email' | 'org_type' | 'subject' | 'message' | 'consent_at'>;
      organization_invitations: Table<Invitation, 'organization_id' | 'email' | 'token_hash'>;
      certificates: Table<Certificate, 'code' | 'user_id' | 'course_slug' | 'full_name'>;
      course_notifications: Table<CourseNotification, 'email' | 'course_slug' | 'consent_at'>;
      access_codes: Table<AccessCode, 'code' | 'organization_id' | 'max_uses'>;
      access_code_redemptions: Table<AccessCodeRedemption, 'code_id' | 'user_id'>;
      engagements: Table<Engagement, 'organization_id' | 'offer' | 'title'>;
      engagement_steps: Table<EngagementStep, 'engagement_id' | 'title'>;
      territories: Table<Territory, 'organization_id' | 'level'>;
      events: Table<EventRow, 'title' | 'kind' | 'starts_at'>;
      event_registrations: Table<EventRegistration, 'event_id' | 'name' | 'email' | 'consent_at'>;
      reports: Table<Report, 'slug' | 'title'>;
      report_access: Table<ReportAccess, 'user_id' | 'report_slug' | 'source'>;
      observatory_contributions: Table<Contribution, 'kind' | 'message' | 'consent_at'>;
      metiers: Table<MetierRow, 'slug' | 'title' | 'family' | 'exposure'>;
      metier_tasks: Table<MetierTask, 'metier_slug' | 'kind' | 'position' | 'label'>;
      skills: Table<Skill, 'slug' | 'label'>;
      metier_skills: Table<MetierSkill, 'metier_slug' | 'skill_slug'>;
      metier_bridges: Table<MetierBridge, 'metier_slug' | 'position' | 'label'>;
      sources: Table<Source, 'label'>;
      source_links: Table<SourceLink, 'source_id' | 'target_type' | 'target_slug'>;
      study_requests: Table<StudyRequest, 'name' | 'email' | 'organisation' | 'org_type' | 'scope' | 'subject' | 'objective' | 'consent_at'>;
    };
    Views: { [_ in never]: never };
    Functions: {
      has_course_access: { Args: { course: string }; Returns: boolean };
      diagnostic_stats: {
        Args: { since?: string };
        Returns: { metier_slug: string; responses: number; hours_week: number; gain_low: number; gain_high: number }[];
      };
      engagement_report: {
        Args: { engagement: string };
        Returns: { registrations: number; attended: number; codes_redeemed: number; learners: number; courses_completed: number; modules_validated: number }[];
      };
    };
    Enums: { [_ in never]: never };
    CompositeTypes: { [_ in never]: never };
  };
};
