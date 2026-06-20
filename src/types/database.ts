export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          name: string | null
          target_sleep_time: string
          created_at: string
        }
        Insert: {
          id: string
          name?: string | null
          target_sleep_time?: string
          created_at?: string
        }
        Update: {
          id?: string
          name?: string | null
          target_sleep_time?: string
          created_at?: string
        }
      }
      daily_records: {
        Row: {
          id: string
          user_id: string
          date: string
          wake_up_time: string | null
          off_work_time: string | null
          home_arrival_time: string | null
          shower_time: string | null
          shower_success: boolean
          sleep_mode_time: string | null
          meditation_completed: boolean
          mood: string | null
          reflection_content: string | null
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          date: string
          wake_up_time?: string | null
          off_work_time?: string | null
          home_arrival_time?: string | null
          shower_time?: string | null
          shower_success?: boolean
          sleep_mode_time?: string | null
          meditation_completed?: boolean
          mood?: string | null
          reflection_content?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          date?: string
          wake_up_time?: string | null
          off_work_time?: string | null
          home_arrival_time?: string | null
          shower_time?: string | null
          shower_success?: boolean
          sleep_mode_time?: string | null
          meditation_completed?: boolean
          mood?: string | null
          reflection_content?: string | null
          created_at?: string
        }
      }
      universe_assets: {
        Row: {
          id: string
          user_id: string
          small_star_count: number
          large_star_count: number
          planet_count: number
          sun_count: number
          total_stars_earned: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          small_star_count?: number
          large_star_count?: number
          planet_count?: number
          sun_count?: number
          total_stars_earned?: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          small_star_count?: number
          large_star_count?: number
          planet_count?: number
          sun_count?: number
          total_stars_earned?: number
          created_at?: string
          updated_at?: string
        }
      }
      reward_history: {
        Row: {
          id: string
          user_id: string
          reward_title: string
          reward_description: string | null
          milestone_type: string
          redeemed_at: string
        }
        Insert: {
          id?: string
          user_id: string
          reward_title: string
          reward_description?: string | null
          milestone_type: string
          redeemed_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          reward_title?: string
          reward_description?: string | null
          milestone_type?: string
          redeemed_at?: string
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
  }
}

// Convenience types
export type Profile = Database['public']['Tables']['profiles']['Row']
export type DailyRecord = Database['public']['Tables']['daily_records']['Row']
export type UniverseAssets = Database['public']['Tables']['universe_assets']['Row']
export type RewardHistory = Database['public']['Tables']['reward_history']['Row']
