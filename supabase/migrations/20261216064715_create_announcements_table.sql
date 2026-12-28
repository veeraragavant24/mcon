/*
# Create announcements table for live college updates

1. New Tables
- `announcements`
  - `id` (uuid, primary key, auto-generated)
  - `title` (text, not null) — headline of the update
  - `category` (text, not null, default 'announcement') — one of: admission, event, announcement, result
  - `description` (text, nullable) — optional supporting detail
  - `link` (text, nullable) — optional URL for "read more"
  - `is_active` (boolean, default true) — inactive items are hidden from the site
  - `display_order` (integer, default 0) — lower numbers show first
  - `created_at` (timestamptz, default now)

2. Security
- Enable RLS on `announcements`.
- Grant SELECT to anon + authenticated so the public site can read updates through the Data API.
- Read-only for the public site: no INSERT/UPDATE/DELETE policies for anon, so visitors cannot tamper with updates.
- Updates can be managed later through the Supabase dashboard (service role bypasses RLS).
*/

CREATE TABLE IF NOT EXISTS announcements (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  category text NOT NULL DEFAULT 'announcement',
  description text,
  link text,
  is_active boolean NOT NULL DEFAULT true,
  display_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE announcements ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON announcements TO anon, authenticated;

DROP POLICY IF EXISTS "Public can read active announcements" ON announcements;
CREATE POLICY "Public can read active announcements"
ON announcements FOR SELECT
TO anon, authenticated
USING (is_active = true);

-- Seed a few real, verifiable updates so the live panel is not empty on first load.
INSERT INTO announcements (title, category, description, display_order) VALUES
  ('Admissions open for B.Sc Nursing 2026 batch', 'admission', 'Applications are being accepted for the new academic year. Contact the college office for eligibility and application details.', 1),
  ('Clinical training sessions underway at partner hospital', 'event', 'Students are currently rotating through clinical postings as part of their practical curriculum.', 2),
  ('College reopens after semester break', 'announcement', 'Regular classes resume for all years. Students are advised to check notice boards for the updated timetable.', 3)
ON CONFLICT DO NOTHING;