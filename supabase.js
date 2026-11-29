// supabase.js - must load AFTER the Supabase CDN script and BEFORE the portal script.
// Use the project URL and the *anon / public* key from Supabase > Project Settings > API.
// NEVER put the service_role key in front-end code.
const SUPABASE_URL = "https://ifbarirvnntkhuuooxbt.supabase.co/rest/v1/";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlmYmFyaXJ2bm50a2h1dW9veGJ0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU5MzY3MDUsImV4cCI6MjExMTUxMjcwNX0.-Hhjv-9CAWlXQ-1i_KrVLNE1K_nLLKMEM6ZRxbB2Nd8";

const summitDB = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
