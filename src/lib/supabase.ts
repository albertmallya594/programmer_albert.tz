import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface User {
  id: string;
  email: string;
  full_name: string;
  role: 'admin' | 'staff';
  created_at: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  icon_3d?: string;
  animation_style?: string;
  is_active: boolean;
  order_index: number;
  created_at: string;
}

export interface Order {
  id: string;
  client_name: string;
  client_email: string;
  client_phone: string;
  service_id: string;
  description: string;
  status: 'pending' | 'in_progress' | 'completed' | 'cancelled';
  created_at: string;
  updated_at: string;
  service?: Service;
}

export interface Portfolio {
  id: string;
  title: string;
  description: string;
  category: string;
  image_url: string;
  model_url?: string;
  video_preview?: string;
  project_link?: string;
  is_featured: boolean;
  created_at: string;
}

export interface Message {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  is_read: boolean;
  created_at: string;
}

export interface SiteStats {
  id: string;
  date: string;
  visitors: number;
  page_views: number;
  created_at: string;
}
