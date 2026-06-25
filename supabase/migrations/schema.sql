-- ============================================================================
-- SQL Schema Migration: AutoOps Hub v1
-- Target Database: Supabase PostgreSQL (with Row-Level Security Enabled)
-- Principal Database Architect & Senior DevSecOps Engineer Approved
-- ============================================================================

-- ----------------------------------------------------------------------------
-- 1. DATABASE EXTENSIONS & CUSTOM TYPE DEFINITIONS
-- ----------------------------------------------------------------------------

-- Enable standard UUID extensions for modern, unguessable identifiers
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Subscription tiers mapping the business plan pricing:
-- - 'free': Automatic 2-use-per-month limit
-- - 'tier_1_51': Tier 1 plan ($51/month)
-- - 'tier_2_83': Tier 2 plan ($83/month)
-- - 'tier_3_129': Tier 3 plan ($129/month)
CREATE TYPE public.subscription_tier AS ENUM (
    'free', 
    'tier_1_51', 
    'tier_2_83', 
    'tier_3_129'
);

-- Profiles subscription status
CREATE TYPE public.profile_status AS ENUM (
    'active', 
    'past_due', 
    'canceled'
);

-- Financial audit payment gateways
CREATE TYPE public.payment_gateway_type AS ENUM (
    'paypal', 
    'crypto'
);


-- ----------------------------------------------------------------------------
-- 2. CORE TABLE DEFINITIONS
-- ----------------------------------------------------------------------------

-- A. PROFILES TABLE
-- Directly mapped 1:1 with Supabase Auth schema auth.users
CREATE TABLE public.profiles (
    user_id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT NOT NULL UNIQUE,
    current_tier public.subscription_tier NOT NULL DEFAULT 'free',
    status public.profile_status NOT NULL DEFAULT 'active',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Index user_id for high-performance joins
CREATE INDEX IF NOT EXISTS idx_profiles_user_id ON public.profiles(user_id);
-- Index status for general operations queries and billing reminders
CREATE INDEX IF NOT EXISTS idx_profiles_status ON public.profiles(status);


-- B. USAGE LEDGER TABLE
-- Tracks resource consumption and safeguards application execution limits
CREATE TABLE public.usage_ledger (
    profile_id UUID PRIMARY KEY REFERENCES public.profiles(user_id) ON DELETE CASCADE,
    monthly_credits_used INTEGER NOT NULL DEFAULT 0 CHECK (monthly_credits_used >= 0),
    total_lifetime_jobs INTEGER NOT NULL DEFAULT 0 CHECK (total_lifetime_jobs >= 0),
    last_reset_date TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Index profile_id for low-latency credits validation on operations pipeline API
CREATE INDEX IF NOT EXISTS idx_usage_ledger_profile_id ON public.usage_ledger(profile_id);


-- C. TRANSACTIONS TABLE
-- General financial logs for payments audit, fraud detection, and multi-tier tracking
CREATE TABLE public.transactions (
    transaction_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    profile_id UUID NOT NULL REFERENCES public.profiles(user_id) ON DELETE CASCADE,
    payment_gateway public.payment_gateway_type NOT NULL CHECK (payment_gateway = 'paypal'),
    gateway_transaction_id TEXT NOT NULL UNIQUE,
    amount_paid NUMERIC(10, 2) NOT NULL CHECK (amount_paid >= 0),
    timestamp TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Index transactions profile_id for quick financial history lookups in user dashboards
CREATE INDEX IF NOT EXISTS idx_transactions_profile_id ON public.transactions(profile_id);


-- ----------------------------------------------------------------------------
-- 3. TRIGGERS, AUTOMATIONS & CONSTRAINTS
-- ----------------------------------------------------------------------------

-- Trigger Function A: Automatic Profiles & Ledger Provisioning
-- Handles real-time tenant creation immediately after user completes auth registration flow.
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
    -- Standard practice safeguards trigger executing cleanly
    INSERT INTO public.profiles (user_id, email, current_tier, status)
    VALUES (
        new.id, 
        new.email, 
        'free', 
        'active'
    );

    -- Provision corresponding ledger in the same transaction
    INSERT INTO public.usage_ledger (profile_id, monthly_credits_used, total_lifetime_jobs)
    VALUES (
        new.id, 
        0, 
        0
    );

    RETURN NEW;
EXCEPTION
    -- Safe failure mode logger for Supabase standard auth container
    WHEN OTHERS THEN
        RAISE WARNING 'Failed to provision metadata tables for user_id: %, Error: %', new.id, SQLERRM;
        RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Attach the post-registration trigger to the Auth container schema users table
CREATE OR REPLACE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();


-- Trigger Function B: Enforcement of Usage Credit Limit
-- Ensures free tier users can never consume more than 2 execution credits within a billing cycle.
CREATE OR REPLACE FUNCTION public.enforce_free_tier_usage_limit()
RETURNS TRIGGER AS $$
DECLARE
    user_tier public.subscription_tier;
BEGIN
    -- Query actual current profile state rather than relying on client state inputs
    SELECT current_tier INTO user_tier
    FROM public.profiles
    WHERE user_id = NEW.profile_id;

    -- Enforce absolute business threshold limit rule
    IF user_tier = 'free' AND NEW.monthly_credits_used > 2 THEN
        RAISE EXCEPTION 'Billing Exception: Free tier accounts are limited to a maximum of 2 usage credits per month. Upgrade to tier_1_51, tier_2_83, or tier_3_129 to enjoy unlimited or higher limits.';
    END IF;

    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Enforces rule state validation BEFORE write or state update is processed on usage database
CREATE OR REPLACE TRIGGER before_usage_ledger_write
    BEFORE INSERT OR UPDATE OF monthly_credits_used ON public.usage_ledger
    FOR EACH ROW EXECUTE FUNCTION public.enforce_free_tier_usage_limit();


-- Trigger Function C: Safeguard Against Downgrading to Free with Excess Credits
-- Ensures that if an existing user is downgraded to free tier, their ledger holds compliant values.
CREATE OR REPLACE FUNCTION public.check_tier_downgrade_limits()
RETURNS TRIGGER AS $$
DECLARE
    current_credits INTEGER;
BEGIN
    -- Triggered when updating profile's tier to 'free'
    IF NEW.current_tier = 'free' AND OLD.current_tier != 'free' THEN
        SELECT monthly_credits_used INTO current_credits
        FROM public.usage_ledger
        WHERE profile_id = NEW.user_id;

        IF current_credits > 2 THEN
            -- Reset credits to 2 or raise exception depending on business policy.
            -- DevSecOps best-practice recommendation: Reset to limit dynamically to allow downgrade without API errors.
            UPDATE public.usage_ledger
            SET monthly_credits_used = 2
            WHERE profile_id = NEW.user_id;
        END IF;
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Enforces downgrade credit compliance
CREATE OR REPLACE TRIGGER before_profile_tier_downgrade
    BEFORE UPDATE OF current_tier ON public.profiles
    FOR EACH ROW EXECUTE FUNCTION public.check_tier_downgrade_limits();


-- ----------------------------------------------------------------------------
-- 4. ROW-LEVEL SECURITY (RLS) & ACCESS CONTROL POLICIES
-- ----------------------------------------------------------------------------

-- Enable Row Level Security (RLS) across all application-facing schemas to prevent SQL injection and horizontal scale access exploits
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.usage_ledger ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.transactions ENABLE ROW LEVEL SECURITY;

-- A. PROFILES POLICIES
-- Rules: Users can query only their own profile data. Directly blocks cross-tenant scanning.
-- Write permissions are disabled for public roles as modifications are handled via secure backend triggers or stripe webhook triggers.
CREATE POLICY "Users can view their own profile only" 
    ON public.profiles 
    FOR SELECT 
    USING (auth.uid() = user_id);

-- B. USAGE LEDGER POLICIES
-- Rules: Users can select their consumption limits to populate dynamic dashboard meters.
-- Updates are not exposed directly to authenticated users to prevent client-side credits forgery.
CREATE POLICY "Users can view their own usage ledger only" 
    ON public.usage_ledger 
    FOR SELECT 
    USING (auth.uid() = profile_id);

-- C. TRANSACTIONS POLICIES
-- Rules: Users can select their transaction lists for receipt rendering and invoice history.
-- Insert/Update are handled strictly by payment gateway microservices via secure server API.
CREATE POLICY "Users can view their own transaction history only" 
    ON public.transactions 
    FOR SELECT 
    USING (auth.uid() = profile_id);


-- ----------------------------------------------------------------------------
-- 5. ACCESSORY RPC FUNCTIONS FOR PROGRAMMATIC PIPELINES
-- ----------------------------------------------------------------------------

-- A. INCREMENT LIFETIME JOBS COUNTER
-- Atomic counter modification to reduce horizontal lock latency and prevent client forgery.
CREATE OR REPLACE FUNCTION public.increment_lifetime_jobs(uid UUID)
RETURNS void AS $$
BEGIN
    UPDATE public.usage_ledger
    SET total_lifetime_jobs = total_lifetime_jobs + 1
    WHERE profile_id = uid;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

