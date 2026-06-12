// src/types/index.ts

export type UserRole = 'admin' | 'customer';

export interface User {
  id: number;
  email: string;
  first_name: string;
  last_name: string;
  role: UserRole;
  is_active: boolean;
  created_at: string;
}

export type ProjectStatus =
  | 'inquiry'
  | 'planning'
  | 'concept'
  | 'pre_production'
  | 'production'
  | 'rough_cut'
  | 'revision'
  | 'color_grading'
  | 'sound_design'
  | 'final_approval'
  | 'completed';

export const PROJECT_MILESTONES: { key: ProjectStatus; label: string }[] = [
  { key: 'inquiry', label: 'Anfrage' },
  { key: 'planning', label: 'Planung' },
  { key: 'concept', label: 'Konzept' },
  { key: 'pre_production', label: 'Drehvorbereitung' },
  { key: 'production', label: 'Dreh' },
  { key: 'rough_cut', label: 'Rohschnitt' },
  { key: 'revision', label: 'Revision' },
  { key: 'color_grading', label: 'Farbkorrektur' },
  { key: 'sound_design', label: 'Sounddesign' },
  { key: 'final_approval', label: 'Finale Freigabe' },
  { key: 'completed', label: 'Abgeschlossen' },
];

export type ProjectType =
  | 'imagefilm'
  | 'recruiting'
  | 'social_media'
  | 'event'
  | 'documentary'
  | 'other';

export const PROJECT_TYPES: { key: ProjectType; label: string }[] = [
  { key: 'imagefilm', label: 'Imagefilm' },
  { key: 'recruiting', label: 'Recruitingvideo' },
  { key: 'social_media', label: 'Social-Media-Kampagne' },
  { key: 'event', label: 'Eventfilm' },
  { key: 'documentary', label: 'Dokumentation' },
  { key: 'other', label: 'Sonstige' },
];

export interface Project {
  id: number;
  user_id: number;
  name: string;
  type: ProjectType;
  description: string | null;
  status: ProjectStatus;
  progress_percent: number;
  price: number | null;
  contact_person: string | null;
  admin_notes: string | null;
  customer_notes: string | null;
  order_date: string | null;
  shoot_date: string | null;
  delivery_date: string | null;
  created_at: string;
  updated_at: string;
}

export type NotificationPreference = 'off' | 'push' | 'email' | 'push_email';

export interface NotificationSettings {
  id: number;
  user_id: number;
  preference: NotificationPreference;
  push_subscription: string | null;
  email_verified: boolean;
}

export interface Notification {
  id: number;
  user_id: number;
  project_id: number | null;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  is_read: boolean;
  created_at: string;
}

export interface JWTPayload {
  userId: number;
  email: string;
  role: UserRole;
  iat?: number;
  exp?: number;
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}
