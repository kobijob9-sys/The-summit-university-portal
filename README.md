// ================= AUTHENTICATION (corrected) =================
// Paste this block in place of EVERYTHING from the line
//   // Display authentication messages
// down to the end of your file (</html>).

const demoStudent = { ...student };            // keeps demo defaults so we can reset on sign-out
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ADMISSION_RE = /^[A-Za-z]{2,5}\/\d{4}\/\d{3,5}$/;   // e.g. SUM/2026/001

// Escape user-supplied text before it is placed into innerHTML templates
function esc(v) {
    return String(v ?? "").replace(/[&<>"']/g, c => (
        { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]
    ));
}

function requireDB() {
    if (typeof summitDB === "undefined" || !summitDB) {
        throw new Error("The authentication service is unavailable. Check that supabase.js is loaded and configured.");
    }
}

function friendlyError(error) {
    const msg = (error && error.message) || "Something went wrong. Please try again.";
    if (/invalid login credentials/i.test(msg)) return "Incorrect email or password.";
    if (/email not confirmed/i.test(msg)) return "Please confirm your email address before signing in.";
    if (/already registered|already been registered/i.test(msg)) return "An account with this email already exists. Please sign in.";
    if (/rate limit|too many/i.test(msg)) return "Too many attempts. Please wait a moment and try again.";
    if (/failed to fetch|network/i.test(msg)) return "Network error. Check your connection and try again.";
    return msg;
}

function showAuthMessage(message, isError = false) {
    const box = $("authMessage");
    box.textContent = message;
    box.classList.remove("hidden");
    box.style.background = isError ? "#fbeaea" : "#e7f5ee";
    box.style.color = isError ? "#a33d3d" : "#16784f";
}

function setBusy(button, busy, busyText, idleText) {
    button.disabled = busy;
    button.textContent = busy ? busyText : idleText;
}

function setAuthMode(mode) {
    const registering = mode === "register";
    $("loginForm").classList.toggle("hidden", registering);
    $("signupForm").classList.toggle("hidden", !registering);
    $("registerPrompt").classList.toggle("hidden", registering);
    $("loginPrompt").classList.toggle("hidden", !registering);
    $("authTitle").textContent = registering ? "Create your account" : "Welcome back";
    $("authDescription").textContent = registering
        ? "Register using your official admission details."
        : "Sign in to access your university portal.";
    $("authMessage").classList.add("hidden");
}

$("showRegister").addEventListener("click", () => setAuthMode("register"));
$("showLogin").addEventListener("click", () => setAuthMode("login"));

// Returns to the login screen and clears any signed-in state (safe to call repeatedly)
function backToLogin() {
    Object.assign(student, demoStudent);
    currentRole = "Student";
    currentPage = "dashboard";
    $("sidebar").classList.remove("open");
    $("app").classList.add("hidden");
    $("loginScreen").classList.remove("hidden");
    $("loginForm").reset();
    $("signupForm").reset();
    setAuthMode("login");
}

// Checks role + admission for a signed-in user. Throws if they may not use the student portal.
async function verifyStudent(user) {
    requireDB();

    const { data: portalRole, error: roleError } = await summitDB.rpc("current_portal_role");
    if (roleError) throw roleError;

    if (portalRole !== "student") {
        throw new Error(
            ["lecturer", "admin"].includes(portalRole)
                ? "This portal is for students only. Lecturer and administrator accounts are not supported here."
                : "Your portal role is not authorised."
        );
    }

    const admissionNumber = user.user_metadata?.admission_number;
    if (!admissionNumber) {
        throw new Error("Admission number is missing. Contact the University Registrar.");
    }

    const { error: claimError } = await summitDB.rpc("claim_student_admission", {
        p_admission_number: admissionNumber
    });
    if (claimError) throw claimError;

    return portalRole;
}

function enterPortal(user, role) {
    const fullName = user.user_metadata?.full_name || user.email;

    // Escaped because these values are inserted into innerHTML templates
    student.name = esc(fullName);
    student.email = esc(user.email);
    student.id = esc(user.user_metadata?.admission_number || user.id);
    currentRole = role;

    $("topAvatar").textContent = String(fullName)
        .split(" ").filter(Boolean).map(x => x[0]).join("").slice(0, 2).toUpperCase() || "ST";

    $("loginScreen").classList.add("hidden");
    $("app").classList.remove("hidden");
    go("dashboard");
}

// ---------- STUDENT REGISTRATION ----------
$("signupForm").addEventListener("submit", async (e) => {
    e.preventDefault();

    const fullName = $("signupName").value.trim().replace(/\s+/g, " ");
    const admissionNumber = $("admissionNumber").value.trim().toUpperCase();
    const email = $("signupEmail").value.trim().toLowerCase();
    const password = $("signupPassword").value;

    if (fullName.length < 3) return showAuthMessage("Please enter your full name.", true);
    if (!ADMISSION_RE.test(admissionNumber)) return showAuthMessage("Enter a valid admission number, e.g. SUM/2026/001.", true);
    if (!EMAIL_RE.test(email)) return showAuthMessage("Enter a valid email address.", true);
    if (password.length < 8) return showAuthMessage("Password must be at least 8 characters.", true);

    const button = $("signupForm").querySelector("button[type=submit]");
    const idle = "Create student account →";
    setBusy(button, true, "Creating account...", idle);

    try {
        requireDB();

        const { data, error } = await summitDB.auth.signUp({
            email,
            password,
            options: { data: { full_name: fullName, admission_number: admissionNumber } }
        });
        if (error) throw error;

        // Supabase returns an empty identities list when the email is already registered
        if (data.user && Array.isArray(data.user.identities) && data.user.identities.length === 0) {
            throw new Error("An account with this email already exists. Please sign in.");
        }

        if (data.session) {
            const { error: claimError } = await summitDB.rpc("claim_student_admission", {
                p_admission_number: admissionNumber
            });
            await summitDB.auth.signOut();
            if (claimError) throw claimError;
        }

        $("signupForm").reset();
        setAuthMode("login");
        $("loginEmail").value = email;
        showAuthMessage(
            data.session
                ? "Registration successful! You can now sign in."
                : "Account created. Check your email to confirm your address, then sign in."
        );
    } catch (error) {
        showAuthMessage(friendlyError(error), true);
    } finally {
        setBusy(button, false, "", idle);
    }
});

// ---------- STUDENT LOGIN ----------
$("loginForm").addEventListener("submit", async (e) => {
    e.preventDefault();

    const email = $("loginEmail").value.trim().toLowerCase();
    const password = $("loginPassword").value;

    if (!EMAIL_RE.test(email)) return showAuthMessage("Enter a valid email address.", true);
    if (!password) return showAuthMessage("Enter your password.", true);

    const button = $("loginForm").querySelector("button[type=submit]");
    const idle = "Sign in to portal →";
    setBusy(button, true, "Signing in...", idle);

    try {
        requireDB();

        const { data, error } = await summitDB.auth.signInWithPassword({ email, password });
        if (error) throw error;

        const role = await verifyStudent(data.user);

        $("authMessage").classList.add("hidden");
        $("loginPassword").value = "";
        enterPortal(data.user, role);
    } catch (error) {
        try { if (typeof summitDB !== "undefined") await summitDB.auth.signOut(); } catch (_) {}
        showAuthMessage(friendlyError(error), true);
    } finally {
        setBusy(button, false, "", idle);
    }
});

// ---------- LOGOUT ----------
$("logout").addEventListener("click", async () => {
    try { if (typeof summitDB !== "undefined") await summitDB.auth.signOut(); } catch (_) {}
    backToLogin();
});

// ---------- MOBILE NAVIGATION ----------
$("menuBtn").addEventListener("click", (e) => {
    e.stopPropagation();
    $("sidebar").classList.toggle("open");
});
document.addEventListener("click", (e) => {
    const sb = $("sidebar");
    if (sb.classList.contains("open") && !sb.contains(e.target) && e.target !== $("menuBtn")) {
        sb.classList.remove("open");
    }
});
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") $("sidebar").classList.remove("open");
});
window.addEventListener("resize", () => {
    if (window.innerWidth > 700) $("sidebar").classList.remove("open");
});

// Sidebar links (kept from original behaviour)
document.querySelectorAll("#nav button").forEach(b => b.addEventListener("click", () => go(b.dataset.page)));

// ---------- SESSION RESTORE + AUTO SIGN-OUT ----------
(async function initSession() {
    try {
        requireDB();

        summitDB.auth.onAuthStateChange((event) => {
            if (event === "SIGNED_OUT" && !$("app").classList.contains("hidden")) backToLogin();
        });

        const { data } = await summitDB.auth.getSession();
        if (data && data.session) {
            const role = await verifyStudent(data.session.user);
            enterPortal(data.session.user, role);
        }
    } catch (error) {
        try { if (typeof summitDB !== "undefined") await summitDB.auth.signOut(); } catch (_) {}
        showAuthMessage(friendlyError(error), true);
    }
})();
</script>
</body>
</html>
