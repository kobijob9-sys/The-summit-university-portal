
const SUPABASE_URL = "https://ifbarirvnntkhuuooxbt.supabase.co/rest/v1/";
const SUPABASE_PUBLISHABLE_KEY = "https://ifbarirvnntkhuuooxbt.supabase.co/rest/v1/";

const summitDB = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
);

console.log("Summit University connected to Supabase.");
