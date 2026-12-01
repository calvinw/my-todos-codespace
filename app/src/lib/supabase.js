import { createClient } from '@supabase/supabase-js'

// The app's connection to Supabase. The two values come from app/.env.
// They are not secrets: they travel to every visitor's browser. The database
// rules (row level security) are what keep each person's todos private.
export const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY,
)
