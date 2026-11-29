
const SUPABASE_URL = "https://ifbarirvnntkhuuooxbt.supabase.co/rest/v1/";
const SUPABASE_PUBLISHABLE_KEY = "https://ifbarirvnntkhuuooxbt.supabase.co/rest/v1/";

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
