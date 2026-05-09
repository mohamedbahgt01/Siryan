import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://jzvndoyqtshmbpyyoxwu.supabase.co";
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imp6dm5kb3lxdHNobWJweXlveHd1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzgxNjgyMDAsImV4cCI6MjA5Mzc0NDIwMH0.W607a5x8h63Yw6wT_Hz9DJWYB0jLKPz2obKNtdmdEac";

export const supabase = createClient(
  supabaseUrl,
  supabaseKey
);