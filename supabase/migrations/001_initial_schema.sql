-- StarFlow Initial Database Schema
-- Run this in Supabase SQL Editor

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Profiles table (linked to auth.users)
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  name VARCHAR(100),
  target_sleep_time TIME DEFAULT '23:30',
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Daily records table
CREATE TABLE IF NOT EXISTS public.daily_records (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  date DATE NOT NULL,
  wake_up_time TIMESTAMPTZ,
  off_work_time TIMESTAMPTZ,
  home_arrival_time TIMESTAMPTZ,
  shower_time TIMESTAMPTZ,
  shower_success BOOLEAN DEFAULT FALSE,
  sleep_mode_time TIMESTAMPTZ,
  meditation_completed BOOLEAN DEFAULT FALSE,
  mood VARCHAR(20),
  reflection_content TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  UNIQUE(user_id, date)
);

-- Universe assets table
CREATE TABLE IF NOT EXISTS public.universe_assets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE UNIQUE,
  small_star_count INTEGER DEFAULT 0 NOT NULL,
  large_star_count INTEGER DEFAULT 0 NOT NULL,
  planet_count INTEGER DEFAULT 0 NOT NULL,
  sun_count INTEGER DEFAULT 0 NOT NULL,
  total_stars_earned INTEGER DEFAULT 0 NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Reward history table
CREATE TABLE IF NOT EXISTS public.reward_history (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  reward_title VARCHAR(200) NOT NULL,
  reward_description TEXT,
  milestone_type VARCHAR(50) NOT NULL,
  redeemed_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_daily_records_user_id ON public.daily_records(user_id);
CREATE INDEX IF NOT EXISTS idx_daily_records_date ON public.daily_records(date);
CREATE INDEX IF NOT EXISTS idx_daily_records_user_date ON public.daily_records(user_id, date);
CREATE INDEX IF NOT EXISTS idx_universe_assets_user_id ON public.universe_assets(user_id);
CREATE INDEX IF NOT EXISTS idx_reward_history_user_id ON public.reward_history(user_id);

-- Row Level Security (RLS) Policies
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.daily_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.universe_assets ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reward_history ENABLE ROW LEVEL SECURITY;

-- Profiles policies
CREATE POLICY "Users can view own profile" ON public.profiles
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON public.profiles
  FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile" ON public.profiles
  FOR INSERT WITH CHECK (auth.uid() = id);

-- Daily records policies
CREATE POLICY "Users can view own daily records" ON public.daily_records
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own daily records" ON public.daily_records
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own daily records" ON public.daily_records
  FOR UPDATE USING (auth.uid() = user_id);

-- Universe assets policies
CREATE POLICY "Users can view own universe assets" ON public.universe_assets
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own universe assets" ON public.universe_assets
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own universe assets" ON public.universe_assets
  FOR UPDATE USING (auth.uid() = user_id);

-- Reward history policies
CREATE POLICY "Users can view own reward history" ON public.reward_history
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own reward history" ON public.reward_history
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Function to automatically create profile on user signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, name)
  VALUES (NEW.id, NEW.raw_user_meta_data->>'name');

  INSERT INTO public.universe_assets (user_id)
  VALUES (NEW.id);

  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to call the function on user creation
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger for updated_at on universe_assets
DROP TRIGGER IF EXISTS on_universe_assets_updated ON public.universe_assets;
CREATE TRIGGER on_universe_assets_updated
  BEFORE UPDATE ON public.universe_assets
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();
