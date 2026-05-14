-- ==============================================================================
-- BIT COLLECTOR - SUPABASE INITIAL SCHEMA
-- Run this in your Supabase SQL Editor to set up the database structure.
-- ==============================================================================

-- 1. Create Profiles Table
-- This table stores extended user data and links to auth.users
CREATE TABLE public.profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  username TEXT UNIQUE NOT NULL,
  email TEXT UNIQUE NOT NULL,
  avatar_url TEXT,
  level INTEGER DEFAULT 1,
  balance NUMERIC DEFAULT 0,
  pending_bonus NUMERIC DEFAULT 0,
  phone_number TEXT UNIQUE,
  phone_verified BOOLEAN DEFAULT false,
  referral_code TEXT UNIQUE,
  referred_by TEXT, -- Stores the code of the user who referred them
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Secure the profiles table with RLS (Row Level Security)
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- Policy: Users can view their own profile
CREATE POLICY "Users can view own profile" 
  ON public.profiles FOR SELECT 
  USING (auth.uid() = id);

-- Policy: Users can update their own profile
CREATE POLICY "Users can update own profile" 
  ON public.profiles FOR UPDATE 
  USING (auth.uid() = id);

-- Policy: Public can view basic profile info (username, avatar) for seller pages
CREATE POLICY "Public profiles are viewable by everyone" 
  ON public.profiles FOR SELECT 
  USING (true);

-- 2. Create Trigger Function for New Users
-- This automatically creates a profile row when a user registers via Supabase Auth
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger AS $$
DECLARE
  base_username text;
  new_username text;
  new_referral_code text;
  counter integer := 1;
BEGIN
  -- Extract username from metadata if provided, else use email prefix
  IF new.raw_user_meta_data->>'username' IS NOT NULL THEN
    base_username := new.raw_user_meta_data->>'username';
  ELSE
    base_username := split_part(new.email, '@', 1);
  END IF;

  -- Ensure unique username
  new_username := base_username;
  WHILE EXISTS (SELECT 1 FROM public.profiles WHERE username = new_username) LOOP
    new_username := base_username || counter::text;
    counter := counter + 1;
  END LOOP;

  -- Generate unique referral code (e.g. BC-X9A4M)
  new_referral_code := 'BC-' || upper(substr(md5(random()::text), 1, 5));

  INSERT INTO public.profiles (
    id,
    email,
    username,
    referral_code,
    avatar_url
  ) VALUES (
    new.id,
    new.email,
    new_username,
    new_referral_code,
    new.raw_user_meta_data->>'avatar_url'
  );
  
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 3. Attach Trigger to auth.users
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- ==============================================================================
-- DONE. Once you run this, users who sign up via the frontend will 
-- automatically get a profile with a generated username and referral code!
-- ==============================================================================
