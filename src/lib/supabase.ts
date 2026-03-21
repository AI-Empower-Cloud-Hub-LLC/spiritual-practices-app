import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface UserProfile {
  id: string;
  display_name: string;
  spiritual_goals: string[];
  values: string[];
  preferences: {
    theme: 'light' | 'dark';
    notificationsEnabled: boolean;
  };
  created_at: string;
  updated_at: string;
}

export interface Conversation {
  id: string;
  user_id: string;
  title: string;
  context_summary: string;
  emotional_tone: string;
  created_at: string;
  updated_at: string;
}

export interface Message {
  id: string;
  conversation_id: string;
  role: 'user' | 'assistant';
  content: string;
  metadata: Record<string, any>;
  created_at: string;
}

export interface Reflection {
  id: string;
  user_id: string;
  title: string;
  content: string;
  tags: string[];
  mood: string;
  created_at: string;
  updated_at: string;
}
