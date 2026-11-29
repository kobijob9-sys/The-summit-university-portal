
const SUPABASE_URL = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlmYmFyaXJ2bm50a2h1dW9veGJ0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU5MzY3MDUsImV4cCI6MjExMTUxMjcwNX0.-Hhjv-9CAWlXQ-1i_KrVLNE1K_nLLKMEM6ZRxbB2Nd8";
const SUPABASE_PUBLISHABLE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlmYmFyaXJ2bm50a2h1dW9veGJ0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU5MzY3MDUsImV4cCI6MjExMTUxMjcwNX0.-Hhjv-9CAWlXQ-1i_KrVLNE1K_nLLKMEM6ZRxbB2Nd8";

const summitDB = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
);

console.log("Summit University connected to Supabase.");
async function testSummitConnection() {
    const { data, error } = await summitDB
        .from("academic_terms")
        .select("*");

    if (error) {
        console.error("Database test failed:", error.message);
    } else {
        console.log("Database communication successful!");
        console.log("Academic terms:", data);
    }
}

testSummitConnection();
