/**
 * Types des réponses API du backend Xwétô
 * Générés à partir du schéma OpenAPI
 */

export interface UserResource {
  id: string;
  phone_number?: string;
  email?: string;
  full_name: string;
  avatar_url?: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface TokenResource {
  access_token: string;
  refresh_token: string;
  token_type: string;
  expires_in: number;
  user: UserResource;
}

export interface OtpSentResource {
  identifier: string;
  purpose: string;
  expires_in_seconds: number;
  message: string;
}

export interface ErrorResponse {
  detail: string | Array<{ loc: string[]; msg: string; type: string }>;
}

export type UnitType = 'chambre' | 'appartement' | 'villa' | 'boutique' | 'bureau' | 'magasin' | 'autre';
export type UnitStatus = 'vacant' | 'occupe' | 'en_renovation' | 'reserve';

export interface UnitResource {
  id: string;
  house_id: string;
  type: UnitType;
  label: string;
  status: UnitStatus;
  rent_amount: string | number;
  deposit_amount: string | number;
  advance_amount: string | number;
  extra_fees: string | number;
  notice_period_days: number;
  created_at: string;
  updated_at: string;
}

export interface HouseResource {
  id: string;
  owner_user_id: string;
  name: string;
  address: string;
  city: string | null;
  photo_url: string | null;
  created_at: string;
  updated_at: string;
}

export interface HouseWithUnitsResource extends HouseResource {
  units: UnitResource[];
}

export type LeaseStatus =
  | 'brouillon'
  | 'en_attente_signature'
  | 'actif'
  | 'resilie'
  | 'expire'
  | 'preavis_en_cours';

export interface LeaseSignatureResource {
  id: string;
  lease_id: string;
  user_id: string;
  signed_at: string;
  ip_address: string | null;
}

export interface LeaseResource {
  id: string;
  unit_id: string;
  tenant_user_id: string;
  previous_lease_id: string | null;
  start_date: string;
  end_date: string | null;
  status: LeaseStatus;
  rent_amount: string | number;
  deposit_amount: string | number;
  advance_amount: string | number;
  extra_fees: string | number;
  notice_period_days: number;
  pdf_url: string | null;
  created_at: string;
  updated_at: string;
  signatures?: LeaseSignatureResource[];
}

export interface ContributionPaymentResource {
  id: string;
  contribution_id: string;
  unit_id: string;
  user_id: string | null;
  amount: string | number;
  status: 'en_attente' | 'paye' | 'en_retard';
  paid_at: string | null;
  payment_method: string | null;
}

export interface ContributionResource {
  id: string;
  house_id: string;
  created_by: string;
  title: string;
  description: string | null;
  amount_per_unit: string | number;
  due_date: string;
  justificatif_url: string | null;
  status: 'ouverte' | 'cloturee' | 'annulee';
  created_at: string;
  payments?: ContributionPaymentResource[];
}

export interface CleaningTurnResource {
  id: string;
  cleaning_schedule_id: string;
  unit_id: string;
  scheduled_date: string;
  status: 'programme' | 'valide' | 'manque' | 'en_retard';
  photo_url: string | null;
  completed_by_user_id: string | null;
  completed_at: string | null;
}

export interface CleaningScheduleResource {
  id: string;
  house_id: string;
  frequency: string;
  spaces: any[];
  created_at: string;
  turns?: CleaningTurnResource[];
}

