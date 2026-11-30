<!DOCTYPE html>
<html lang="en">
<head <link rel="icon" type="image/svg+xml" href="favicon.svg">>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Summit University | Student Portal</title>
<link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' rx='22' fill='%23102744'/><text x='50' y='68' font-size='58' text-anchor='middle' fill='%23d5a84b' font-family='Arial' font-weight='bold'>S</text></svg>">
<style>
:root{--navy:#102744;--navy2:#17385f;--gold:#d5a84b;--ink:#17263a;--muted:#718096;--bg:#f4f7fb;--line:#e6ebf2;--white:#fff;--green:#16845b;--red:#c44d4d;--blue:#3976c6;--shadow:0 10px 30px rgba(24,46,75,.07)}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:14px/1.5 Inter,ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif}button,input,select{font:inherit}button{cursor:pointer}.hidden{display:none!important}
.login-wrap{min-height:100vh;display:grid;grid-template-columns:1.05fr .95fr;background:#fff}.login-art{background:linear-gradient(145deg,rgba(10,31,56,.94),rgba(22,57,95,.91)),radial-gradient(circle at 20% 20%,#52769a,#102744);color:white;padding:8vw;display:flex;flex-direction:column;justify-content:space-between;position:relative;overflow:hidden}.login-art:after{content:"";position:absolute;width:520px;height:520px;border:1px solid #ffffff20;border-radius:50%;right:-180px;bottom:-210px;box-shadow:0 0 0 50px #ffffff08,0 0 0 100px #ffffff06}.brand{display:flex;align-items:center;gap:12px;font-weight:800;letter-spacing:.04em}.crest{width:42px;height:42px;border:1px solid #d5a84b;border-radius:12px;display:grid;place-items:center;color:var(--gold);font-size:22px}.login-art h1{font-size:clamp(36px,5vw,62px);line-height:1.05;max-width:540px;margin:25px 0}.login-art p{color:#d4dfeb;max-width:470px;font-size:16px}.login-card-wrap{display:grid;place-items:center;padding:36px}.login-card{width:min(420px,100%)}.login-card h2{font-size:29px;margin:0 0 8px}.muted{color:var(--muted)}.field{display:grid;gap:7px;margin:18px 0}.field label{font-weight:650;font-size:13px}.field input,.field select{width:100%;padding:13px 14px;border:1px solid var(--line);border-radius:10px;background:white;outline:none}.field input:focus,.field select:focus{border-color:var(--blue);box-shadow:0 0 0 3px #3976c61a}.btn{border:0;border-radius:10px;padding:12px 17px;font-weight:700;background:var(--navy);color:white}.btn:hover{background:var(--navy2)}.btn:disabled{opacity:.65;cursor:not-allowed}.btn.gold{background:var(--gold);color:#17263a}.btn.light{background:#edf2f8;color:var(--navy)}.btn.small{padding:8px 11px;font-size:12px}.btn.block{width:100%;margin-top:8px}.demo-note{font-size:12px;background:#f5f7fa;padding:12px;border-radius:9px;margin-top:18px;color:#637083}
.app{min-height:100vh}.sidebar{position:fixed;inset:0 auto 0 0;width:252px;background:var(--navy);color:white;padding:24px 16px;display:flex;flex-direction:column;z-index:5}.sidebar .brand{padding:0 10px 28px}.sidebar .crest{flex-shrink:0}.nav-label{font-size:10px;text-transform:uppercase;letter-spacing:.13em;color:#91a5bc;padding:12px 12px 7px}.nav{display:grid;gap:4px}.nav button{border:0;background:transparent;color:#c7d3e1;text-align:left;padding:11px 12px;border-radius:9px;display:flex;align-items:center;gap:12px;font-weight:600}.nav button:hover,.nav button.active{background:#ffffff18;color:white}.nav button.active{box-shadow:inset 3px 0 var(--gold)}.nav .ico{width:20px;text-align:center;font-size:16px}.side-bottom{margin-top:auto;padding:15px 10px;color:#9fb0c3;font-size:11px;border-top:1px solid #ffffff20}
.main{margin-left:252px;min-height:100vh}.topbar{height:76px;background:#fff;border-bottom:1px solid var(--line);display:flex;align-items:center;justify-content:space-between;padding:0 34px;position:sticky;top:0;z-index:4}.crumb{font-weight:750;font-size:17px}.top-right{display:flex;align-items:center;gap:17px}.term{font-size:12px;color:var(--muted);background:#f4f6f9;padding:8px 11px;border-radius:8px}.avatar{width:37px;height:37px;border-radius:50%;background:#e8eef7;color:var(--navy);display:grid;place-items:center;font-weight:800}.content{padding:30px 34px;max-width:1450px;margin:auto}.welcome{display:flex;justify-content:space-between;align-items:flex-start;gap:18px;margin-bottom:25px}.welcome h1{margin:0 0 5px;font-size:27px}.welcome p{margin:0;color:var(--muted)}.grid{display:grid;gap:17px}.stats{grid-template-columns:repeat(4,minmax(0,1fr));margin-bottom:20px}.card{background:#fff;border:1px solid var(--line);border-radius:14px;padding:19px;box-shadow:var(--shadow)}.stat{display:flex;justify-content:space-between;align-items:flex-start}.stat .label{color:var(--muted);font-size:12px;font-weight:650}.stat .number{font-size:27px;font-weight:800;margin-top:7px}.stat .symbol{width:39px;height:39px;border-radius:11px;background:#eef3fa;display:grid;place-items:center;font-size:18px}.two{grid-template-columns:1.35fr 1fr}.three{grid-template-columns:repeat(3,1fr)}.card h3{margin:0 0 14px;font-size:15px}.card-head{display:flex;align-items:center;justify-content:space-between;margin-bottom:13px}.card-head h3{margin:0}.link{border:0;background:none;color:var(--blue);font-weight:700;font-size:12px}.progress{height:7px;background:#edf1f6;border-radius:9px;overflow:hidden;margin:9px 0}.progress span{display:block;height:100%;background:var(--gold);border-radius:9px}.course-row{padding:13px 0;border-top:1px solid var(--line);display:flex;justify-content:space-between;gap:15px}.course-row:first-of-type{border-top:0}.course-name{font-weight:700}.course-meta{font-size:12px;color:var(--muted);margin-top:3px}.pill{display:inline-flex;align-items:center;padding:4px 9px;border-radius:30px;font-size:11px;font-weight:750;background:#edf3fb;color:#386ba8}.pill.green{background:#e7f5ee;color:#16784f}.pill.gold{background:#fbf2df;color:#8d671f}.pill.red{background:#fbeaea;color:#a33d3d}.announcement{padding:12px 0;border-top:1px solid var(--line)}.announcement:first-of-type{border-top:0}.announcement strong{display:block}.announcement small{color:var(--muted)}.page-title{font-size:25px;margin:0 0 5px}.page-sub{color:var(--muted);margin:0 0 23px}.table-wrap{overflow:auto;background:white;border:1px solid var(--line);border-radius:13px;box-shadow:var(--shadow)}table{width:100%;border-collapse:collapse;min-width:650px}th,td{text-align:left;padding:14px 16px;border-bottom:1px solid var(--line)}th{font-size:11px;text-transform:uppercase;letter-spacing:.06em;color:var(--muted);background:#fafbfd}td{font-size:13px}tr:last-child td{border-bottom:0}.toolbar{display:flex;gap:10px;align-items:center;justify-content:space-between;margin-bottom:14px}.search{border:1px solid var(--line);border-radius:9px;padding:10px 12px;min-width:220px}.empty{padding:35px;text-align:center;color:var(--muted)}.notice{background:#fff8e8;border:1px solid #f3e2b9;color:#74591f;padding:13px 15px;border-radius:10px;margin-bottom:17px;font-size:12px}.timetable{display:grid;grid-template-columns:repeat(5,1fr);gap:9px}.day{background:white;border:1px solid var(--line);border-radius:11px;padding:12px;min-height:170px}.day h4{margin:0 0 12px}.slot{padding:9px;background:#edf3fb;border-left:3px solid var(--blue);border-radius:6px;margin:8px 0;font-size:11px}.slot strong{display:block;font-size:12px}.profile-grid{display:grid;grid-template-columns:180px 1fr;gap:22px}.profile-avatar{width:95px;height:95px;border-radius:50%;background:#eaf0f8;display:grid;place-items:center;font-size:32px;color:var(--navy);font-weight:800;margin-bottom:12px}.profile-field{padding:12px 0;border-bottom:1px solid var(--line)}.profile-field span{display:block;color:var(--muted);font-size:11px}.mobile-menu{display:none}
@media(max-width:1000px){.stats{grid-template-columns:repeat(2,1fr)}.two{grid-template-columns:1fr}.sidebar{width:220px}.main{margin-left:220px}.content{padding:24px}.topbar{padding:0 24px}}
@media(max-width:700px){.login-wrap{grid-template-columns:1fr}.login-art{display:none}.login-card-wrap{min-height:100vh}.sidebar{transform:translateX(-100%);transition:.2s;width:260px}.sidebar.open{transform:translateX(0)}.main{margin-left:0}.mobile-menu{display:inline-grid;border:0;background:#eef2f7;border-radius:8px;padding:8px}.topbar{height:65px;padding:0 15px}.content{padding:20px 15px}.stats{gap:10px}.card{padding:15px}.stat .number{font-size:23px}.welcome{display:block}.welcome .btn{margin-top:14px}.timetable{grid-template-columns:1fr 1fr}.profile-grid{grid-template-columns:1fr}.term{display:none}}
</style>
</head>
<body>
<section id="loginScreen" class="login-wrap">
 <div class="login-art">
  <div class="brand"><div class="crest">S</div><div>SUMMIT UNIVERSITY<div style="font-size:10px;font-weight:500;letter-spacing:.18em;color:#b9c8d8">LEARN · LEAD · TRANSFORM</div></div></div>
  <div><div style="color:#e1bd70;font-weight:700;letter-spacing:.14em;text-transform:uppercase;font-size:11px">Your future starts here</div><h1>Knowledge.<br>Opportunity.<br>Impact.</h1><p>A connected academic experience designed to help you learn, grow and achieve more.</p></div>
  <div style="font-size:11px;color:#aebed0">© 2026 Summit University · Demonstration portal</div>
 </div>
 <div class="login-card-wrap"><div class="login-card">
  <div class="brand" style="color:var(--navy);margin-bottom:38px"><div class="crest" style="background:var(--navy);color:var(--gold)">S</div><div>SUMMIT UNIVERSITY</div></div>

<h2 id="authTitle">Welcome back</h2>
<p class="muted" id="authDescription">Sign in to access your university portal.</p>

<!-- LOGIN FORM -->
<form id="loginForm" novalidate>
    <div class="field">
        <label for="loginEmail">University Email</label>
        <input id="loginEmail" type="email" autocomplete="username"
               placeholder="Enter your university email" required>
    </div>

    <div class="field">
        <label for="loginPassword">Password</label>
        <input id="loginPassword" type="password" autocomplete="current-password"
               placeholder="Enter your password" required>
    </div>

    <button class="btn block" type="submit">Sign in to portal →</button>
</form>

<!-- STUDENT REGISTRATION FORM -->
<form id="signupForm" class="hidden" novalidate>
    <div class="field">
        <label for="signupName">Full name</label>
        <input id="signupName" type="text" autocomplete="name"
               placeholder="Enter your full name" required>
    </div>

    <div class="field">
        <label for="admissionNumber">Admission number</label>
        <input id="admissionNumber" type="text"
               placeholder="SUM/2026/001" required>
    </div>

    <div class="field">
        <label for="signupEmail">University email</label>
        <input id="signupEmail" type="email" autocomplete="username"
               placeholder="Enter your registered email" required>
    </div>

    <div class="field">
        <label for="signupPassword">Create password</label>
        <input id="signupPassword" type="password" autocomplete="new-password"
               placeholder="At least 8 characters" minlength="8" required>
    </div>

    <button class="btn block gold" type="submit">Create student account →</button>
</form>

<div id="authMessage" class="demo-note hidden" role="status" aria-live="polite"></div>

<p style="margin-top:20px;text-align:center">
    <span id="registerPrompt">
        New student?
        <button type="button" class="link" id="showRegister">Create an account</button>
    </span>

    <span id="loginPrompt" class="hidden">
        Already registered?
        <button type="button" class="link" id="showLogin">Sign in</button>
    </span>
</p>

<div class="demo-note">
    <strong>Summit University Secure Portal</strong><br>
    Student registration and authentication are managed through
    the university's secure authentication system.
</div>

 </div></div>
</section>
<div id="app" class="app hidden">
 <aside class="sidebar" id="sidebar">
  <div class="brand"><div class="crest">S</div><div style="font-size:12px">SUMMIT UNIVERSITY<div style="font-size:9px;font-weight:500;color:#9fb0c3;letter-spacing:.12em">STUDENT PORTAL</div></div></div>
  <div class="nav-label">Workspace</div>
  <nav class="nav" id="nav">
   <button class="active" data-page="dashboard"><span class="ico">▦</span>Dashboard</button>
   <button data-page="courses"><span class="ico">▤</span>Course registration</button>
   <button data-page="results"><span class="ico">▥</span>Academic results</button>
   <button data-page="timetable"><span class="ico">▦</span>Timetable</button>
   <button data-page="fees"><span class="ico">▣</span>Fees &amp; payments</button>
   <button data-page="library"><span class="ico">▧</span>Library</button>
   <button data-page="announcements"><span class="ico">◉</span>Announcements</button>
   <div class="nav-label">Account</div>
   <button data-page="profile"><span class="ico">◎</span>My profile</button>
  </nav>
  <div class="side-bottom">Summit University Portal<br>Version 1.0 · Demo environment</div>
 </aside>
 <main class="main">
  <header class="topbar"><div style="display:flex;align-items:center;gap:12px"><button class="mobile-menu" id="menuBtn" aria-label="Open menu">☰</button><div class="crumb" id="crumb">Dashboard</div></div><div class="top-right"><span class="term">2026/2027 · Semester 1</span><div class="avatar" id="topAvatar">JK</div><button class="link" id="logout">Sign out</button></div></header>
  <div class="content" id="pageContent"></div>
 </main>
</div>

<!-- Supabase must load BEFORE the main script -->
<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>
<script src="supabase.js"></script>

<script>
const student={name:"Jordan Kamau",id:"SU/2024/001",programme:"Bachelor of Information Science",school:"School of Computing & Information Sciences",year:"Year 3 · Semester 1",email:"j.kamau@summit.ac.ke",phone:"+254 700 000 000"};
const courses=[
 {code:"SIS 3101",name:"Information Systems Analysis",lecturer:"Dr. M. Njoroge",credits:3,status:"Registered"},
 {code:"SIS 3102",name:"Database Management Systems",lecturer:"Ms. A. Wanjiku",credits:3,status:"Registered"},
 {code:"SIS 3103",name:"Research Methods",lecturer:"Dr. P. Otieno",credits:3,status:"Registered"},
 {code:"SIS 3104",name:"Digital Libraries",lecturer:"Mr. D. Mwangi",credits:3,status:"Registered"},
 {code:"SIS 3105",name:"Information Policy",lecturer:"Dr. E. Achieng",credits:3,status:"Registered"},
 {code:"SIS 3106",name:"Web Technologies",lecturer:"Mr. K. Maina",credits:3,status:"Available"},
 {code:"SIS 3107",name:"Knowledge Management",lecturer:"Ms. R. Njeri",credits:3,status:"Available"}
];
const results=[["SIS 2101","Information Organisation","A","4.0"],["SIS 2102","Computer Applications","B+","3.5"],["SIS 2103","Information Retrieval","A-","3.7"],["SIS 2104","ICT Foundations","B","3.0"],["SIS 2105","Communication Skills","A","4.0"]];
const schedule=[
 ["Monday","08:00","Database Management Systems","Lab 2"],["Monday","11:00","Research Methods","Room B14"],
 ["Tuesday","09:00","Information Systems Analysis","Room A08"],["Tuesday","14:00","Digital Libraries","Library Lab"],
 ["Wednesday","10:00","Web Technologies","Computer Lab 1"],["Thursday","08:00","Information Policy","Room C03"],["Friday","11:00","Knowledge Management","Room B11"]
];
const books=[["Introduction to Information Science","A. Reynolds","Available"],["Database System Concepts","A. Silberschatz","Available"],["Research Methods in the Social Sciences","C. Dawson","On loan"],["Digital Libraries: Principles and Practice","S. Chowdhury","Available"],["Web Technologies and Applications","J. Patel","Available"]];
let currentRole="student", currentPage="dashboard";
const $=id=>document.getElementById(id);
function go(page){currentPage=page;document.querySelectorAll("#nav button").forEach(b=>b.classList.toggle("active",b.dataset.page===page));$("crumb").textContent=({dashboard:"Dashboard",courses:"Course registration",results:"Academic results",timetable:"Class timetable",fees:"Fees & payments",library:"University library",announcements:"Announcements",profile:"My profile"}[page]||page);render();$("sidebar").classList.remove("open");}
function stat(label,num,symbol,sub=""){return `<div class="card"><div class="stat"><div><div class="label">${label}</div><div class="number">${num}</div>${sub?`<div class="muted" style="font-size:11px">${sub}</div>`:""}</div><div class="symbol">${symbol}</div></div></div>`}
function dashboard(){const roleLabel=({student:"Student",lecturer:"Lecturer",admin:"Administrator"}[currentRole]||"User");return `<div class="welcome"><div><h1>Good morning, ${student.name.split(" ")[0]} 👋</h1><p>Here is your academic overview for Semester 1, 2026/2027.</p></div><span class="pill green">● ${roleLabel} account active</span></div><div class="notice">Demonstration portal: the academic figures and records displayed below are sample data, not live university records. Role-specific permissions and live database pages must be configured separately.</div>
<div class="grid stats">${stat("Registered units","5","▤","15 credit hours")}${stat("Current GPA","3.65","★","Good academic standing")}${stat("Fee balance","KSh 12,500","▣","Statement updated today")}${stat("Library books","1","▧","Currently on loan")}</div>
<div class="grid two"><div class="card"><div class="card-head"><h3>My registered courses</h3><button class="link" onclick="go('courses')">View all →</button></div>${courses.filter(c=>c.status==="Registered").slice(0,4).map(c=>`<div class="course-row"><div><div class="course-name">${c.name}</div><div class="course-meta">${c.code} · ${c.credits} credit hours</div></div><span class="pill green">Registered</span></div>`).join("")}</div>
<div class="card"><div class="card-head"><h3>Latest announcements</h3><button class="link" onclick="go('announcements')">See all →</button></div><div class="announcement"><strong>Semester registration is open</strong><small>Academic Registrar · 26 Nov 2026</small></div><div class="announcement"><strong>Library orientation programme</strong><small>University Library · 24 Nov 2026</small></div><div class="announcement"><strong>Examination preparation guidelines</strong><small>Academic Affairs · 20 Nov 2026</small></div></div></div>
<div class="grid two" style="margin-top:17px"><div class="card"><h3>Academic progress</h3><div style="display:flex;justify-content:space-between"><span class="muted">Programme completion</span><strong>68%</strong></div><div class="progress"><span style="width:68%"></span></div><small class="muted">You are progressing through your degree programme.</small></div><div class="card"><h3>Next class</h3><div class="course-name">Information Systems Analysis</div><div class="course-meta">Tuesday · 9:00 AM · Room A08</div><div style="margin-top:14px"><span class="pill gold">Upcoming class</span></div></div></div>`}
function coursesPage(){return `<h1 class="page-title">Course registration</h1><p class="page-sub">Review your units and register for available courses.</p><div class="notice">Registration shown here is a demonstration. Course changes are stored only in this browser session.</div><div class="toolbar"><strong>2026/2027 · Semester 1</strong><span class="pill">${courses.filter(c=>c.status==="Registered").length} units registered</span></div><div class="table-wrap"><table><thead><tr><th>Course code</th><th>Course title</th><th>Lecturer</th><th>Credits</th><th>Status</th><th>Action</th></tr></thead><tbody>${courses.map((c,i)=>`<tr><td><strong>${c.code}</strong></td><td>${c.name}</td><td>${c.lecturer}</td><td>${c.credits}</td><td><span class="pill ${c.status==="Registered"?"green":"gold"}">${c.status}</span></td><td><button class="btn small ${c.status==="Registered"?"light":"gold"}" onclick="toggleCourse(${i})">${c.status==="Registered"?"Drop unit":"Register"}</button></td></tr>`).join("")}</tbody></table></div>`}
function resultsPage(){return `<h1 class="page-title">Academic results</h1><p class="page-sub">Your published grades and academic performance.</p><div class="grid stats">${stat("Cumulative GPA","3.65","★","Out of 4.00")}${stat("Units completed","25","✓","Across previous semesters")}${stat("Academic status","Good","◎","Satisfactory progress")}${stat("Current semester","Pending","◷","Results not yet published")}</div><div class="card"><div class="card-head"><h3>Previous semester results</h3><span class="pill green">Published</span></div><div class="table-wrap" style="box-shadow:none"><table><thead><tr><th>Unit code</th><th>Course</th><th>Grade</th><th>Grade points</th></tr></thead><tbody>${results.map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td><td><strong>${r[2]}</strong></td><td>${r[3]}</td></tr>`).join("")}</tbody></table></div><p class="muted" style="font-size:11px;margin:14px 0 0">Illustrative academic data. Official transcripts must be issued by the University Registrar.</p></div>`}
function timetablePage(){return `<h1 class="page-title">Class timetable</h1><p class="page-sub">Your weekly teaching schedule · Semester 1, 2026/2027.</p><div class="notice">Please confirm room allocations and any timetable changes through official university notices.</div><div class="timetable">${["Monday","Tuesday","Wednesday","Thursday","Friday"].map(day=>`<div class="day"><h4>${day}</h4>${schedule.filter(s=>s[0]===day).map(s=>`<div class="slot"><strong>${s[1]}</strong>${s[2]}<div style="color:#718096;margin-top:3px">${s[3]}</div></div>`).join("")||'<small class="muted">No scheduled classes</small>'}</div>`).join("")}</div>`}
function feesPage(){return `<h1 class="page-title">Fees & payments</h1><p class="page-sub">View your fee statement and payment information.</p><div class="grid three">${stat("Total fees","KSh 85,000","▣","Semester assessment")}${stat("Amount paid","KSh 72,500","✓","85.3% paid")}${stat("Outstanding balance","KSh 12,500","!","Due 15 Dec 2026")}</div><div class="card" style="margin-top:17px"><div class="card-head"><h3>Fee statement</h3><span class="pill gold">Balance outstanding</span></div><div class="table-wrap" style="box-shadow:none"><table><thead><tr><th>Date</th><th>Description</th><th>Reference</th><th>Amount</th><th>Status</th></tr></thead><tbody><tr><td>01 Sep 2026</td><td>Semester fees assessed</td><td>INV-260901</td><td>KSh 85,000</td><td><span class="pill gold">Assessed</span></td></tr><tr><td>04 Sep 2026</td><td>Student fee payment</td><td>DEMO-001</td><td>KSh 50,000</td><td><span class="pill green">Received</span></td></tr><tr><td>12 Oct 2026</td><td>Student fee payment</td><td>DEMO-002</td><td>KSh 22,500</td><td><span class="pill green">Received</span></td></tr></tbody></table></div><p class="muted" style="font-size:11px;margin-top:14px">This prototype does not connect to M-Pesa, a bank, or a university finance system. Do not use this screen to make payments.</p></div>`}
function libraryPage(){return `<h1 class="page-title">University library</h1><p class="page-sub">Discover learning resources and manage your borrowing activity.</p><div class="toolbar"><input class="search" id="bookSearch" placeholder="Search books or authors…" oninput="filterBooks()"><span class="pill green">Library access active</span></div><div class="table-wrap"><table><thead><tr><th>Resource title</th><th>Author</th><th>Availability</th><th>Action</th></tr></thead><tbody id="bookRows">${bookRows()}</tbody></table></div>`}
function bookRows(){return books.map((b,i)=>`<tr data-search="${(b[0]+" "+b[1]).toLowerCase()}"><td><strong>${b[0]}</strong></td><td>${b[1]}</td><td><span class="pill ${b[2]==="Available"?"green":"gold"}">${b[2]}</span></td><td><button class="btn small light" onclick="alert('${b[2]==="Available"?"Demo request recorded.":"This item is already on loan."}')">${b[2]==="Available"?"Request":"View"}</button></td></tr>`).join("")}
function announcementsPage(){return `<h1 class="page-title">Announcements</h1><p class="page-sub">Updates and notices from across Summit University.</p><div class="card"><div class="announcement"><span class="pill gold">Academic</span><strong style="margin-top:8px">Semester registration is now open</strong><small>Office of the Academic Registrar · 26 November 2026</small><p>Students are advised to review their programme requirements and complete unit registration before the published deadline.</p></div><div class="announcement"><span class="pill">Library</span><strong style="margin-top:8px">Library orientation programme</strong><small>University Library · 24 November 2026</small><p>New and continuing students can attend an orientation session on catalogue searching, e-resources and borrowing services.</p></div><div class="announcement"><span class="pill">Examinations</span><strong style="margin-top:8px">Examination preparation guidelines</strong><small>Academic Affairs · 20 November 2026</small><p>Review the examination regulations and ensure your student account has no outstanding administrative requirements.</p></div></div>`}
function profilePage(){return `<h1 class="page-title">My profile</h1><p class="page-sub">Your personal and academic information.</p><div class="card profile-grid"><div><div class="profile-avatar">${$("topAvatar").textContent}</div><strong>${student.name}</strong><div class="muted" style="font-size:12px">${student.id}</div><div style="margin-top:12px"><span class="pill green">Active student</span></div></div><div><h3>Personal information</h3>${[["Full name",student.name],["University ID",student.id],["Email address",student.email],["Phone number",student.phone],["Programme",student.programme],["School",student.school],["Year of study",student.year]].map(x=>`<div class="profile-field"><span>${x[0]}</span><strong>${x[1]}</strong></div>`).join("")}</div></div>`}
function render(){const pages={dashboard,courses:coursesPage,results:resultsPage,timetable:timetablePage,fees:feesPage,library:libraryPage,announcements:announcementsPage,profile:profilePage};$("pageContent").innerHTML=pages[currentPage]();}
function toggleCourse(i){courses[i].status=courses[i].status==="Registered"?"Available":"Registered";render()}
function filterBooks(){const q=$("bookSearch").value.toLowerCase();document.querySelectorAll("#bookRows tr").forEach(r=>r.style.display=r.dataset.search.includes(q)?"":"none")}

// ================= AUTHENTICATION =================
const demoStudent = { ...student };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ADMISSION_RE = /^[A-Za-z]{2,5}\/\d{4}\/\d{3,5}$/;   // e.g. SUM/2026/001

// Escape user-supplied text before it is placed into innerHTML templates
function esc(v) {
    const map = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
    return String(v ?? "").replace(/[&<>"']/g, c => map[c]);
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

// Returns to the login screen and clears signed-in state (safe to call repeatedly)
function backToLogin() {
    Object.assign(student, demoStudent);
    currentRole = "student";
    currentPage = "dashboard";
    $("sidebar").classList.remove("open");
    $("app").classList.add("hidden");
    $("loginScreen").classList.remove("hidden");
    $("loginForm").reset();
    $("signupForm").reset();
    setAuthMode("login");
}

// Confirms the signed-in user is a student with a valid admission claim
async function verifyPortalUser(user) {
    requireDB();

    const { data: portalRole, error: roleError } =
        await summitDB.rpc("current_portal_role");

    if (roleError) throw roleError;

    if (!["student", "lecturer", "admin"].includes(portalRole)) {
        throw new Error("Your portal role is not authorised. Contact the University Administrator.");
    }

    // Only student accounts need an admission-registry claim.
    if (portalRole === "student") {
        const admissionNumber = user.user_metadata?.admission_number;

        if (!admissionNumber) {
            throw new Error("Admission number is missing. Contact the University Registrar.");
        }

        const { error: claimError } = await summitDB.rpc("claim_student_admission", {
            p_admission_number: admissionNumber
        });

        if (claimError) throw claimError;
    }

    return portalRole;
}

function enterPortal(user, role) {
    const fullName = user.user_metadata?.full_name || user.email;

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

        const role = await verifyPortalUser(data.user);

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

// Sidebar links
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
            const role = await verifyPortalUser(data.session.user);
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
