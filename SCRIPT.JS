
"use strict";
/* ==========================================
   CAMPUS CONNECT 2.0
   Competition Edition
   ========================================== */
/* 1. SHORTCUTS AND GENERAL UTILITIES */
const $ = id => document.getElementById(id);
const $$ = selector => [...document.querySelectorAll(selector)];
const STORAGE = {
    attendance: "cc_attendance",
    subjects: "cc_subjects",
    assignments: "cc_assignments",
    timetable: "cc_timetable",
    events: "cc_events",
    posts: "cc_posts",
    lost: "cc_lost",
    savedInternships: "cc_saved_internships",
    planner: "cc_planner",
    notes: "cc_notes",
    career: "cc_career",
    projects: "cc_projects",
    groups: "cc_groups",
    expenses: "cc_expenses",
    notifications: "cc_notifications",
    profile: "cc_profile",
    focus: "cc_focus",
    darkMode: "cc_dark_mode",
    settings: "cc_settings",
    flashcards: "cc_flashcards"
};
function load(key, fallback) {
    try {
        const value = localStorage.getItem(key);
        return value === null ? fallback : JSON.parse(value);
    } catch (error) {
        console.error("Storage read error:", error);
        return fallback;
    }
}
function save(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
        console.error("Storage write error:", error);
        notify("Could not save data in this browser.");
    }
}
function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}
function notify(message) {
    const box = $("messageBox");
    if (!box) return;
    box.textContent = message;
    box.classList.add("show");
    clearTimeout(notify.timeout);
    notify.timeout = setTimeout(() => box.classList.remove("show"), 2600);
}
function today() {
    return new Date().toISOString().slice(0, 10);
}
function formatDate(value) {
    if (!value) return "No date";
    const date = new Date(value + "T00:00:00");
    if (Number.isNaN(date.getTime())) return value;
    return date.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric"
    });
}
function money(value) {
    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0
    }).format(Number(value) || 0);
}
function makeId() {
    return Date.now() + Math.floor(Math.random() * 1000);
}

/* 2. APPLICATION DATA */
let attendance = load(STORAGE.attendance, [
    { id: 1, subject: "Mathematics", status: "Present", date: today() },
    { id: 2, subject: "Programming", status: "Present", date: today() },
    { id: 3, subject: "Physics", status: "Absent", date: today() },
    { id: 4, subject: "Electronics", status: "Present", date: today() }
]);
let subjects = load(STORAGE.subjects, [
    { id: 1, name: "Mathematics", credits: 4, grade: "A" },
    { id: 2, name: "Programming", credits: 4, grade: "A+" },
    { id: 3, name: "Physics", credits: 3, grade: "B+" }
]);
let assignments = load(STORAGE.assignments, [
    { id: 1, name: "JavaScript Practice", subject: "Programming", date: today(), priority: "High", completed: false },
    { id: 2, name: "Mathematics Worksheet", subject: "Mathematics", date: today(), priority: "Medium", completed: false }
]);
let timetable = load(STORAGE.timetable, [
    { id: 1, subject: "Mathematics", day: "Monday", time: "09:00", room: "Block A" },
    { id: 2, subject: "Programming", day: "Monday", time: "11:00", room: "Lab 2" }
]);
let events = load(STORAGE.events, [
    { id: 1, name: "Coding Competition", date: "2026-12-05", location: "Computer Lab", registered: false },
    { id: 2, name: "Technology Workshop", date: "2026-12-10", location: "Auditorium", registered: false },
    { id: 3, name: "Cultural Fest", date: "2026-12-15", location: "Main Campus", registered: false }
]);
let posts = load(STORAGE.posts, []);
let lostItems = load(STORAGE.lost, []);
let plannerTasks = load(STORAGE.planner, []);
let notes = load(STORAGE.notes, []);
let projects = load(STORAGE.projects, []);
let groups = load(STORAGE.groups, []);
let expenses = load(STORAGE.expenses, []);
let notifications = load(STORAGE.notifications, []);
let flashcards = load(STORAGE.flashcards, []);
let savedInternships = load(STORAGE.savedInternships, []);
let profile = load(STORAGE.profile, {
    name: "Student",
    email: "student@example.com",
    course: "B.Tech Computer Science",
    semester: "1"
});
let career = load(STORAGE.career, {
    goal: "",
    skills: "",
    portfolio: "",
    linkedin: "",
    about: ""
});
let focusMinutes = load(STORAGE.focus, 0);
const gradePoints = {
    O: 10, "A+": 9, A: 8, "B+": 7, B: 6, C: 5, D: 4, F: 0
};
const internships = [
    { id: 1, title: "Web Development Intern", company: "Example Technologies", type: "Remote", skills: "HTML, CSS, JavaScript" },
    { id: 2, title: "Python Developer Intern", company: "Example Labs", type: "Hybrid", skills: "Python, Problem Solving" },
    { id: 3, title: "Cybersecurity Intern", company: "Example Security", type: "Remote", skills: "Networking, Linux" },
    { id: 4, title: "UI Design Intern", company: "Example Studio", type: "On-site", skills: "Figma, UI Design" }
];
const notices = [
    { id: 1, title: "Semester Examination Update", category: "Academic", date: today(), description: "Check your official university portal for examination updates." },
    { id: 2, title: "Workshop Registration", category: "Events", date: today(), description: "Registration is open for upcoming student workshops." },
    { id: 3, title: "Library Notice", category: "General", date: today(), description: "Check the official library notice board for timings." }
];
const resources = [
    { id: 1, title: "Introduction to Python", subject: "Programming", type: "Study guide", description: "Beginner-friendly Python concepts." },
    { id: 2, title: "Calculus Notes", subject: "Mathematics", type: "Study guide", description: "Revision material for calculus." },
    { id: 3, title: "Basic Electronics", subject: "Electronics", type: "Study guide", description: "An introduction to electronics." }
];
const campusLocations = [
    { name: "Main Library", icon: "📚", description: "Reading and study space", category: "Study" },
    { name: "Computer Lab", icon: "💻", description: "Programming and practical sessions", category: "Academic" },
    { name: "Auditorium", icon: "🎭", description: "Events and presentations", category: "Events" },
    { name: "Cafeteria", icon: "☕", description: "Food and refreshments", category: "Facilities" },
    { name: "Sports Complex", icon: "🏟️", description: "Sports and recreation", category: "Sports" },
    { name: "Administration Block", icon: "🏢", description: "Student administration office", category: "Administration" }
];

/* 3. NOTIFICATION CENTRE */
function addNotification(title, message, category = "General") {
    notifications.unshift({
        id: makeId(),
        title,
        message,
        category,
        date: new Date().toLocaleString("en-IN"),
        read: false
    });
    notifications = notifications.slice(0, 100);
    save(STORAGE.notifications, notifications);
    renderNotifications();
}
function renderNotifications() {
    const list = $("notificationList");
    const badge = $("notificationBadge");
    const unread = notifications.filter(item => !item.read).length;
    if (badge) {
        badge.textContent = unread;
        badge.style.display = unread ? "inline-block" : "none";
    }
    if (!list) return;
    list.innerHTML = notifications.length
        ? notifications.map(item => `
      <div class="list-item">
        <div>
          <strong>${escapeHTML(item.title)}</strong>
          <p>${escapeHTML(item.message)}</p>
          <small>${escapeHTML(item.category)} · ${escapeHTML(item.date)}</small>
        </div>
        <button data-read-notification="${item.id}">
          ${item.read ? "Read" : "Mark read"}
        </button>
      </div>
    `).join("")
        : "<p>No notifications yet.</p>";
}
$("notificationList")?.addEventListener("click", event => {
    const button = event.target.closest("[data-read-notification]");
    if (!button) return;
    const id = Number(button.dataset.readNotification);
    notifications = notifications.map(item =>
        item.id === id ? { ...item, read: true } : item
    );
    save(STORAGE.notifications, notifications);
    renderNotifications();
});
$("clearNotifications")?.addEventListener("click", () => {
    notifications = [];
    save(STORAGE.notifications, notifications);
    renderNotifications();
    notify("Notifications cleared.");
});
$("notificationButton")?.addEventListener("click", () => {
    showPage("notifications");
});

/* 4. NAVIGATION */
const pageTitles = {
    dashboard: "Dashboard",
    analytics: "Academic Analytics",
    attendance: "Attendance Tracker",
    cgpa: "CGPA Calculator",
    planner: "Study Planner",
    assignments: "Assignments",
    timetable: "Timetable",
    assistant: "AI Study Companion",
    notes: "Notes Workspace",
    flashcards: "Flashcards",
    career: "Career Hub",
    studentid: "Digital Student ID",
    community: "Student Community",
    events: "Campus Events",
    lostfound: "Lost and Found",
    campusmap: "Campus Map",
    internships: "Internship Portal",
    pomodoro: "Focus Studio",
    expenses: "Expense Tracker",
    notices: "Notice Board",
    resources: "Study Materials",
    notifications: "Notification Centre",
    profile: "My Profile",
    settings: "Settings"
};
function showPage(pageId) {
    const target = $(pageId);
    if (!target || !target.classList.contains("page")) return;
    $$(".page").forEach(page => page.classList.remove("active"));
    target.classList.add("active");
    $$(".nav-link").forEach(button => {
        button.classList.toggle("active", button.dataset.page === pageId);
    });
    if ($("pageTitle")) {
        $("pageTitle").textContent = pageTitles[pageId] || "Campus Connect";
    }
    $("sidebar")?.classList.remove("open");
    if (pageId === "analytics") renderAnalytics();
    if (pageId === "studentid") renderStudentID();
    window.scrollTo({ top: 0, behavior: "smooth" });
}
$$(".nav-link[data-page]").forEach(button => {
    button.addEventListener("click", () => showPage(button.dataset.page));
});
$$("[data-go]").forEach(button => {
    button.addEventListener("click", () => showPage(button.dataset.go));
});
$("menuButton")?.addEventListener("click", () => {
    $("sidebar")?.classList.toggle("open");
});

/* 5. PROFILE AND DIGITAL ID */
function renderProfile() {
    const firstLetter = (profile.name || "S").charAt(0).toUpperCase();
    if ($("welcomeStudentName")) $("welcomeStudentName").textContent = profile.name;
    if ($("sidebarStudentName")) $("sidebarStudentName").textContent = profile.name;
    if ($("sidebarAvatar")) $("sidebarAvatar").textContent = firstLetter;
    if ($("profileButton")) $("profileButton").textContent = firstLetter;
    if ($("studentName")) $("studentName").value = profile.name;
    if ($("studentEmail")) $("studentEmail").value = profile.email;
    if ($("studentCourse")) $("studentCourse").value = profile.course;
    if ($("studentSemester")) $("studentSemester").value = profile.semester;
}
$("profileButton")?.addEventListener("click", () => showPage("profile"));
$("profileForm")?.addEventListener("submit", event => {
    event.preventDefault();
    profile = {
        name: $("studentName").value.trim(),
        email: $("studentEmail").value.trim(),
        course: $("studentCourse").value.trim(),
        semester: $("studentSemester").value.trim()
    };
    save(STORAGE.profile, profile);
    renderProfile();
    renderStudentID();
    notify("Profile updated successfully.");
});
function renderStudentID() {
    const firstLetter = (profile.name || "S").charAt(0).toUpperCase();
    if ($("idAvatar")) $("idAvatar").textContent = firstLetter;
    if ($("idStudentName")) $("idStudentName").textContent = profile.name;
    if ($("idCourse")) $("idCourse").textContent = profile.course;
    if ($("idEmail")) $("idEmail").textContent = profile.email;
    if ($("idSemester")) $("idSemester").textContent = "Semester " + profile.semester;
    if ($("idNumber")) $("idNumber").textContent = "CC-" + String(profile.email.length + 100000).padStart(6, "0");
}
$("downloadIdButton")?.addEventListener("click", () => {
    const card = $("studentIdCard");
    if (!card) return;
    window.print();
});
// Demo login only, not secure authentication.
$("loginForm")?.addEventListener("submit", event => {
    event.preventDefault();
    $("loginPage").hidden = true;
    notify("Demo login successful.");
});
$("logoutButton")?.addEventListener("click", () => {
    $("loginPage").hidden = false;
    notify("You have left the demo portal.");
});

/* 6. ATTENDANCE TRACKER AND PREDICTOR */
function attendanceSummary() {
    const total = attendance.length;
    const present = attendance.filter(item => item.status === "Present").length;
    const absent = total - present;
    const percentage = total ? present / total * 100 : 0;
    return { total, present, absent, percentage };
}
function renderAttendance() {
    const summary = attendanceSummary();
    const fields = {
        attendanceStat: summary.percentage.toFixed(0) + "%",
        overallAttendance: summary.percentage.toFixed(0) + "%",
        presentCount: summary.present,
        absentCount: summary.absent
    };
    Object.entries(fields).forEach(([id, value]) => {
        if ($(id)) $(id).textContent = value;
    });
    if ($("attendanceList")) {
        $("attendanceList").innerHTML = attendance.length
            ? attendance.map(item => `
        <div class="list-item">
          <div><strong>${escapeHTML(item.subject)}</strong><p>${formatDate(item.date)}</p></div>
          <span class="status ${item.status === "Present" ? "success" : "danger"}">${item.status}</span>
          <button class="delete-button" data-delete-attendance="${item.id}">Delete</button>
        </div>
      `).join("")
            : "<p>No attendance records yet.</p>";
    }
    save(STORAGE.attendance, attendance);
}
$("attendanceForm")?.addEventListener("submit", event => {
    event.preventDefault();
    const subject = $("attendanceSubject").value.trim();
    const status = $("attendanceStatus").value;
    if (!subject) return notify("Enter a subject.");
    attendance.unshift({
        id: makeId(), subject, status, date: today()
    });
    renderAttendance();
    $("attendanceForm").reset();
    addNotification("Attendance updated", `${subject}: ${status}`, "Academics");
    notify("Attendance record added.");
});
$("attendanceList")?.addEventListener("click", event => {
    const button = event.target.closest("[data-delete-attendance]");
    if (!button) return;
    attendance = attendance.filter(item => item.id !== Number(button.dataset.deleteAttendance));
    renderAttendance();
    notify("Attendance record deleted.");
});
$("attendancePredictButton")?.addEventListener("click", () => {
    const { present, total } = attendanceSummary();
    const futurePresent = Math.max(0, Number($("predictPresent").value) || 0);
    const futureAbsent = Math.max(0, Number($("predictAbsent").value) || 0);
    const futureTotal = total + futurePresent + futureAbsent;
    const predicted = futureTotal
        ? ((present + futurePresent) / futureTotal) * 100
        : 0;
    $("attendancePrediction").textContent =
        `Estimated attendance: ${predicted.toFixed(2)}% after those classes. This is a projection, not an official attendance record.`;
});

/* 7. CGPA CALCULATOR AND GOAL PREDICTOR */
function calculateCGPA() {
    const credits = subjects.reduce((sum, item) => sum + Number(item.credits), 0);
    const points = subjects.reduce((sum, item) =>
        sum + Number(item.credits) * (gradePoints[item.grade] ?? 0), 0
    );
    return {
        credits,
        cgpa: credits ? points / credits : 0
    };
}
function renderCGPA() {
    const result = calculateCGPA();
    if ($("cgpaResult")) $("cgpaResult").textContent = result.cgpa.toFixed(2);
    if ($("cgpaStat")) $("cgpaStat").textContent = result.cgpa.toFixed(2);
    if ($("subjectList")) {
        $("subjectList").innerHTML = subjects.length
            ? subjects.map(item => `
        <div class="list-item">
          <div><strong>${escapeHTML(item.name)}</strong><p>${item.credits} credits · Grade ${item.grade}</p></div>
          <button class="delete-button" data-delete-subject="${item.id}">Delete</button>
        </div>
      `).join("")
            : "<p>Add subjects to calculate your CGPA.</p>";
    }
    save(STORAGE.subjects, subjects);
}
$("cgpaForm")?.addEventListener("submit", event => {
    event.preventDefault();
    const name = $("subjectName").value.trim();
    const credits = Number($("subjectCredits").value);
    const grade = $("subjectGrade").value;
    if (!name || credits < 1 || credits > 10 || !Object.hasOwn(gradePoints, grade)) {
        return notify("Enter valid subject details.");
    }
    subjects.push({ id: makeId(), name, credits, grade });
    renderCGPA();
    $("cgpaForm").reset();
    addNotification("CGPA updated", `${name} was added to your subjects.`, "Academics");
    notify("Subject added.");
});
$("subjectList")?.addEventListener("click", event => {
    const button = event.target.closest("[data-delete-subject]");
    if (!button) return;
    subjects = subjects.filter(item => item.id !== Number(button.dataset.deleteSubject));
    renderCGPA();
});
$("cgpaPredictButton")?.addEventListener("click", () => {
    const { credits, cgpa } = calculateCGPA();
    const target = Number($("targetCGPA").value);
    const futureCredits = Number($("futureCredits").value);
    if (target < 0 || target > 10 || futureCredits <= 0) {
        return notify("Enter a valid target and credit value.");
    }
    if (credits === 0) {
        $("cgpaPrediction").textContent = "Add your current subjects first.";
        return;
    }
    const requiredSGPA = (target * (credits + futureCredits) - cgpa * credits) / futureCredits;
    if (requiredSGPA > 10) {
        $("cgpaPrediction").textContent =
            `You would need an SGPA of ${requiredSGPA.toFixed(2)}, which is above 10. This target cannot be reached in one semester under this simplified model.`;
    } else if (requiredSGPA <= 0) {
        $("cgpaPrediction").textContent =
            "Your current weighted CGPA is already at or above this target under the model.";
    } else {
        $("cgpaPrediction").textContent =
            `You need approximately ${requiredSGPA.toFixed(2)} SGPA in the next ${futureCredits} credits to reach your target. This is an estimate.`;
    }
});

/* 8. ASSIGNMENT MANAGER */
function renderAssignments() {
    const filter = $("assignmentFilter")?.value || "all";
    const filtered = assignments.filter(item => {
        if (filter === "pending") return !item.completed;
        if (filter === "completed") return item.completed;
        return true;
    });
    if ($("assignmentList")) {
        $("assignmentList").innerHTML = filtered.length
            ? filtered.map(item => `
        <div class="list-item">
          <div><strong>${escapeHTML(item.name)}</strong><p>${escapeHTML(item.subject)} · Due ${formatDate(item.date)}</p><small>Priority: ${item.priority}</small></div>
          <div class="item-actions">
            <button data-toggle-assignment="${item.id}">${item.completed ? "Undo" : "Complete"}</button>
            <button class="delete-button" data-delete-assignment="${item.id}">Delete</button>
          </div>
        </div>
      `).join("")
            : "<p>No assignments found.</p>";
    }
    const pending = assignments.filter(item => !item.completed).length;
    if ($("assignmentStat")) $("assignmentStat").textContent = pending;
    save(STORAGE.assignments, assignments);
    renderDashboardAssignments();
}
function renderDashboardAssignments() {
    const container = $("dashboardAssignments");
    if (!container) return;
    const pending = assignments.filter(item => !item.completed).slice(0, 4);
    container.innerHTML = pending.length
        ? pending.map(item => `<div class="list-item"><div><strong>${escapeHTML(item.name)}</strong><p>Due ${formatDate(item.date)}</p></div></div>`).join("")
        : "<p>No pending assignments.</p>";
    if ($("assignmentStat")) {
        $("assignmentStat").textContent = assignments.filter(item => !item.completed).length;
    }
}
$("assignmentForm")?.addEventListener("submit", event => {
    event.preventDefault();
    assignments.push({
        id: makeId(),
        name: $("assignmentName").value.trim(),
        subject: $("assignmentSubject").value.trim(),
        date: $("assignmentDate").value,
        priority: $("assignmentPriority").value,
        completed: false
    });
    renderAssignments();
    $("assignmentForm").reset();
    addNotification("New assignment", "A new assignment was added.", "Academics");
    notify("Assignment added.");
});
$("assignmentFilter")?.addEventListener("change", renderAssignments);
$("assignmentList")?.addEventListener("click", event => {
    const toggle = event.target.closest("[data-toggle-assignment]");
    const remove = event.target.closest("[data-delete-assignment]");
    if (toggle) {
        const id = Number(toggle.dataset.toggleAssignment);
        assignments = assignments.map(item =>
            item.id === id ? { ...item, completed: !item.completed } : item
        );
        renderAssignments();
    }
    if (remove) {
        assignments = assignments.filter(item => item.id !== Number(remove.dataset.deleteAssignment));
        renderAssignments();
        notify("Assignment deleted.");
    }
});

/* 9. SMART STUDY PLANNER */
function renderPlanner() {
    const filter = $("plannerFilter")?.value || "all";
    const filtered = plannerTasks.filter(task => {
        if (filter === "pending") return !task.completed;
        if (filter === "completed") return task.completed;
        return true;
    });
    if ($("plannerList")) {
        $("plannerList").innerHTML = filtered.length
            ? filtered.map(task => `
        <div class="list-item">
          <div>
            <strong>${escapeHTML(task.title)}</strong>
            <p>${escapeHTML(task.subject)} · ${formatDate(task.date)} · ${task.duration} min</p>
            <small>${escapeHTML(task.priority)} priority</small>
          </div>
          <div class="item-actions">
            <button data-toggle-planner="${task.id}">${task.completed ? "Undo" : "Done"}</button>
            <button class="delete-button" data-delete-planner="${task.id}">Delete</button>
          </div>
        </div>
      `).join("")
            : "<p>No study tasks yet.</p>";
    }
    const completed = plannerTasks.filter(task => task.completed).length;
    const total = plannerTasks.length;
    if ($("plannerTotal")) $("plannerTotal").textContent = total;
    if ($("plannerCompleted")) $("plannerCompleted").textContent = completed;
    if ($("plannerRate")) $("plannerRate").textContent = total ? Math.round(completed / total * 100) + "%" : "0%";
    save(STORAGE.planner, plannerTasks);
}
$("plannerForm")?.addEventListener("submit", event => {
    event.preventDefault();
    plannerTasks.push({
        id: makeId(),
        title: $("plannerTask").value.trim(),
        subject: $("plannerSubject").value.trim(),
        date: $("plannerDate").value,
        duration: Number($("plannerDuration").value),
        priority: $("plannerPriority").value,
        completed: false
    });
    renderPlanner();
    $("plannerForm").reset();
    addNotification("Study task added", "Your planner has a new task.", "Planner");
    notify("Study task added.");
});
$("plannerFilter")?.addEventListener("change", renderPlanner);
$("plannerList")?.addEventListener("click", event => {
    const toggle = event.target.closest("[data-toggle-planner]");
    const remove = event.target.closest("[data-delete-planner]");
    if (toggle) {
        const id = Number(toggle.dataset.togglePlanner);
        plannerTasks = plannerTasks.map(task =>
            task.id === id ? { ...task, completed: !task.completed } : task
        );
        renderPlanner();
    }
    if (remove) {
        plannerTasks = plannerTasks.filter(task => task.id !== Number(remove.dataset.deletePlanner));
        renderPlanner();
    }
});

/* 10. TIMETABLE */
function renderTimetable() {
    const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
    const sorted = [...timetable].sort((a, b) =>
        days.indexOf(a.day) - days.indexOf(b.day) || a.time.localeCompare(b.time)
    );
    if ($("timetableList")) {
        $("timetableList").innerHTML = sorted.length
            ? sorted.map(item => `
        <div class="list-item">
          <div><strong>${escapeHTML(item.subject)}</strong><p>${item.day} · ${item.time} · ${escapeHTML(item.room)}</p></div>
          <button class="delete-button" data-delete-class="${item.id}">Delete</button>
        </div>
      `).join("")
            : "<p>No classes added.</p>";
    }
    save(STORAGE.timetable, timetable);
}
$("timetableForm")?.addEventListener("submit", event => {
    event.preventDefault();
    timetable.push({
        id: makeId(),
        subject: $("classSubject").value.trim(),
        day: $("classDay").value,
        time: $("classTime").value,
        room: $("classRoom").value.trim()
    });
    renderTimetable();
    $("timetableForm").reset();
    notify("Class added to timetable.");
});
$("timetableList")?.addEventListener("click", event => {
    const button = event.target.closest("[data-delete-class]");
    if (!button) return;
    timetable = timetable.filter(item => item.id !== Number(button.dataset.deleteClass));
    renderTimetable();
});

/* 11. AI STUDY COMPANION DEMO */
function addChatMessage(message, sender) {
    const container = $("chatMessages");
    if (!container) return;
    const element = document.createElement("div");
    element.className = `chat-message ${sender}`;
    element.textContent = message;
    container.appendChild(element);
    container.scrollTop = container.scrollHeight;
}
function assistantAnswer(question) {
    const q = question.toLowerCase();
    if (q.includes("cgpa") || q.includes("grade")) {
        return "CGPA is a credit-weighted average of grade points. Multiply each subject's credits by its grade points, add them, and divide by total credits.";
    }
    if (q.includes("attendance")) {
        return "Attendance percentage = (Classes attended ÷ Total classes) × 100. Use the Attendance Predictor to estimate how future classes may change it.";
    }
    if (q.includes("javascript") || q.includes("js")) {
        return "JavaScript adds behaviour to websites. Learn variables, data types, functions, conditions, loops, arrays, objects, DOM selection and event listeners.";
    }
    if (q.includes("python")) {
        return "Start Python with variables, input/output, operators, if-else, loops, lists, functions and small practice programs.";
    }
    if (q.includes("exam") || q.includes("revision")) {
        return "Try this revision cycle: review one concept, close your notes, recall the main points, solve practice questions, then revisit anything you missed.";
    }
    if (q.includes("plan") || q.includes("schedule")) {
        return "Choose three important tasks for today. Give each a realistic time estimate, schedule breaks, and start with the task that matters most.";
    }
    if (q.includes("cybersecurity")) {
        return "A good beginner cybersecurity path is computer fundamentals, networking, Linux, Python, security concepts and legal practice labs.";
    }
    return "I can help with study strategies, programming basics, CGPA concepts and academic planning. Try asking about a specific topic.";
}
function sendChat(message) {
    const question = message.trim();
    if (!question) return;
    addChatMessage(question, "user");
    addChatMessage(assistantAnswer(question), "assistant");
}
$("chatForm")?.addEventListener("submit", event => {
    event.preventDefault();
    sendChat($("chatInput").value);
    $("chatInput").value = "";
});
$$("[data-question]").forEach(button => {
    button.addEventListener("click", () => sendChat(button.dataset.question));
});

/* 12. NOTES WORKSPACE */
function renderNotes() {
    const query = $("noteSearch")?.value.toLowerCase().trim() || "";
    const filtered = notes.filter(note =>
        `${note.title} ${note.subject} ${note.content}`.toLowerCase().includes(query)
    );
    if ($("notesList")) {
        $("notesList").innerHTML = filtered.length
            ? filtered.map(note => `
        <div class="list-item">
          <div>
            <strong>${escapeHTML(note.title)}</strong>
            <p>${escapeHTML(note.subject || "General")} · ${formatDate(note.date)}</p>
            <small>${escapeHTML(note.content.slice(0, 130))}${note.content.length > 130 ? "..." : ""}</small>
          </div>
          <button class="delete-button" data-delete-note="${note.id}">Delete</button>
        </div>
      `).join("")
            : "<p>No notes found.</p>";
    }
    save(STORAGE.notes, notes);
}
$("noteForm")?.addEventListener("submit", event => {
    event.preventDefault();
    notes.unshift({
        id: makeId(),
        title: $("noteTitle").value.trim(),
        subject: $("noteSubject").value.trim(),
        content: $("noteContent").value.trim(),
        date: today()
    });
    renderNotes();
    $("noteForm").reset();
    notify("Note saved.");
});
$("noteSearch")?.addEventListener("input", renderNotes);
$("notesList")?.addEventListener("click", event => {
    const button = event.target.closest("[data-delete-note]");
    if (!button) return;
    notes = notes.filter(note => note.id !== Number(button.dataset.deleteNote));
    renderNotes();
    notify("Note deleted.");
});

/* 13. CAREER HUB AND PROJECT PORTFOLIO */
function renderCareer() {
    if ($("careerGoal")) $("careerGoal").value = career.goal;
    if ($("careerSkills")) $("careerSkills").value = career.skills;
    if ($("careerPortfolio")) $("careerPortfolio").value = career.portfolio;
    if ($("careerLinkedin")) $("careerLinkedin").value = career.linkedin;
    if ($("careerAbout")) $("careerAbout").value = career.about;
    if ($("careerPreview")) {
        $("careerPreview").innerHTML = `
      <strong>Career goal:</strong> ${escapeHTML(career.goal || "Not set")}<br>
      <strong>Skills:</strong> ${escapeHTML(career.skills || "Not added")}<br>
      <strong>About:</strong> ${escapeHTML(career.about || "No introduction yet")}<br>
      <strong>Portfolio:</strong> ${escapeHTML(career.portfolio || "Not added")}<br>
      <strong>LinkedIn:</strong> ${escapeHTML(career.linkedin || "Not added")}
    `;
    }
    if ($("projectList")) {
        $("projectList").innerHTML = projects.length
            ? projects.map(project => `
        <div class="list-item">
          <div><strong>${escapeHTML(project.name)}</strong><p>${escapeHTML(project.tech)}</p><small>${escapeHTML(project.description)}</small></div>
          <button class="delete-button" data-delete-project="${project.id}">Delete</button>
        </div>
      `).join("")
            : "<p>No projects added yet.</p>";
    }
}
$("careerForm")?.addEventListener("submit", event => {
    event.preventDefault();
    career = {
        goal: $("careerGoal").value.trim(),
        skills: $("careerSkills").value.trim(),
        portfolio: $("careerPortfolio").value.trim(),
        linkedin: $("careerLinkedin").value.trim(),
        about: $("careerAbout").value.trim()
    };
    save(STORAGE.career, career);
    renderCareer();
    notify("Career profile saved.");
});
$("projectForm")?.addEventListener("submit", event => {
    event.preventDefault();
    projects.push({
        id: makeId(),
        name: $("projectName").value.trim(),
        tech: $("projectTech").value.trim(),
        description: $("projectDescription").value.trim()
    });
    save(STORAGE.projects, projects);
    renderCareer();
    $("projectForm").reset();
    notify("Project added to your portfolio.");
});
$("projectList")?.addEventListener("click", event => {
    const button = event.target.closest("[data-delete-project]");
    if (!button) return;
    projects = projects.filter(project => project.id !== Number(button.dataset.deleteProject));
    save(STORAGE.projects, projects);
    renderCareer();
});

/* 14. STUDENT COMMUNITY AND STUDY GROUPS */
function renderCommunity() {
    if ($("communityPosts")) {
        $("communityPosts").innerHTML = posts.length
            ? posts.map(post => `
        <article class="community-post">
          <div class="post-heading"><strong>${escapeHTML(post.author)}</strong><small>${escapeHTML(post.date)}</small></div>
          <p>${escapeHTML(post.text)}</p>
          <button data-like-post="${post.id}">Like (${post.likes})</button>
        </article>
      `).join("")
            : "<p>No community posts yet. Start a conversation!</p>";
    }
    if ($("groupsList")) {
        $("groupsList").innerHTML = groups.length
            ? groups.map(group => `
        <div class="list-item"><div><strong>${escapeHTML(group.name)}</strong><p>${escapeHTML(group.topic)}</p></div><button class="delete-button" data-delete-group="${group.id}">Delete</button></div>
      `).join("")
            : "<p>No study groups created yet.</p>";
    }
    save(STORAGE.posts, posts);
    save(STORAGE.groups, groups);
}
$("postForm")?.addEventListener("submit", event => {
    event.preventDefault();
    const text = $("postInput").value.trim();
    if (!text) return;
    posts.unshift({
        id: makeId(),
        author: profile.name,
        text,
        date: new Date().toLocaleDateString("en-IN"),
        likes: 0
    });
    renderCommunity();
    $("postForm").reset();
    notify("Your post was published.");
});
$("communityPosts")?.addEventListener("click", event => {
    const button = event.target.closest("[data-like-post]");
    if (!button) return;
    const id = Number(button.dataset.likePost);
    posts = posts.map(post => post.id === id ? { ...post, likes: post.likes + 1 } : post);
    renderCommunity();
});
$("groupForm")?.addEventListener("submit", event => {
    event.preventDefault();
    groups.push({
        id: makeId(),
        name: $("groupName").value.trim(),
        topic: $("groupTopic").value.trim()
    });
    renderCommunity();
    $("groupForm").reset();
    notify("Study group created.");
});
$("groupsList")?.addEventListener("click", event => {
    const button = event.target.closest("[data-delete-group]");
    if (!button) return;
    groups = groups.filter(group => group.id !== Number(button.dataset.deleteGroup));
    renderCommunity();
});

/* 15. CAMPUS EVENTS */
function renderEvents() {
    if ($("eventList")) {
        $("eventList").innerHTML = events.map(item => `
      <div class="list-item">
        <div><strong>${escapeHTML(item.name)}</strong><p>${formatDate(item.date)} · ${escapeHTML(item.location)}</p></div>
        <button data-register-event="${item.id}">${item.registered ? "Cancel registration" : "Register"}</button>
      </div>
    `).join("");
    }
    const registered = events.filter(item => item.registered);
    if ($("registeredEvents")) {
        $("registeredEvents").innerHTML = registered.length
            ? registered.map(item => `<div class="list-item"><strong>${escapeHTML(item.name)}</strong><small>${formatDate(item.date)}</small></div>`).join("")
            : "<p>No event registrations yet.</p>";
    }
    if ($("eventStat")) $("eventStat").textContent = registered.length;
    save(STORAGE.events, events);
}
$("eventList")?.addEventListener("click", event => {
    const button = event.target.closest("[data-register-event]");
    if (!button) return;
    const id = Number(button.dataset.registerEvent);
    events = events.map(item =>
        item.id === id ? { ...item, registered: !item.registered } : item
    );
    renderEvents();
    notify("Event registration updated.");
});

/* 16. LOST AND FOUND */
function renderLostItems() {
    if (!$("lostList")) return;
    $("lostList").innerHTML = lostItems.length
        ? lostItems.map(item => `
      <div class="list-item">
        <div><strong>${escapeHTML(item.name)} · ${escapeHTML(item.type)}</strong><p>${escapeHTML(item.location)}</p><small>Contact: ${escapeHTML(item.contact)}</small></div>
        <button class="delete-button" data-delete-lost="${item.id}">Delete</button>
      </div>
    `).join("")
        : "<p>No lost or found items posted.</p>";
    save(STORAGE.lost, lostItems);
}
$("lostForm")?.addEventListener("submit", event => {
    event.preventDefault();
    lostItems.unshift({
        id: makeId(),
        name: $("lostItem").value.trim(),
        type: $("lostType").value,
        location: $("lostLocation").value.trim(),
        contact: $("lostContact").value.trim(),
        date: today()
    });
    renderLostItems();
    $("lostForm").reset();
    notify("Item posted.");
});
$("lostList")?.addEventListener("click", event => {
    const button = event.target.closest("[data-delete-lost]");
    if (!button) return;
    lostItems = lostItems.filter(item => item.id !== Number(button.dataset.deleteLost));
    renderLostItems();
});

/* 17. CAMPUS MAP DIRECTORY */
function renderCampusMap() {
    const query = $("mapSearch")?.value.toLowerCase().trim() || "";
    const filtered = campusLocations.filter(location =>
        `${location.name} ${location.description} ${location.category}`.toLowerCase().includes(query)
    );
    if ($("campusMapGrid")) {
        $("campusMapGrid").innerHTML = filtered.length
            ? filtered.map(location => `
        <div class="map-location">
          <span>${location.icon}</span>
          <strong>${escapeHTML(location.name)}</strong>
          <p>${escapeHTML(location.description)}</p>
          <small>${escapeHTML(location.category)}</small>
        </div>
      `).join("")
            : "<p>No matching campus locations.</p>";
    }
}
$("mapSearch")?.addEventListener("input", renderCampusMap);

/* 18. INTERNSHIP PORTAL */
function renderInternships() {
    const query = $("internshipSearch")?.value.toLowerCase().trim() || "";
    const filtered = internships.filter(item =>
        `${item.title} ${item.company} ${item.type} ${item.skills}`.toLowerCase().includes(query)
    );
    if ($("internshipList")) {
        $("internshipList").innerHTML = filtered.length
            ? filtered.map(item => `
        <div class="list-item">
          <div><strong>${escapeHTML(item.title)}</strong><p>${escapeHTML(item.company)} · ${escapeHTML(item.type)}</p><small>${escapeHTML(item.skills)}</small></div>
          <button data-save-internship="${item.id}">${savedInternships.includes(item.id) ? "Unsave" : "Save"}</button>
        </div>
      `).join("")
            : "<p>No matching internships.</p>";
    }
    const saved = internships.filter(item => savedInternships.includes(item.id));
    if ($("savedInternships")) {
        $("savedInternships").innerHTML = saved.length
            ? saved.map(item => `<div class="list-item"><strong>${escapeHTML(item.title)}</strong><small>${escapeHTML(item.company)}</small></div>`).join("")
            : "<p>No saved internships.</p>";
    }
}
$("internshipSearch")?.addEventListener("input", renderInternships);
$("internshipList")?.addEventListener("click", event => {
    const button = event.target.closest("[data-save-internship]");
    if (!button) return;
    const id = Number(button.dataset.saveInternship);
    savedInternships = savedInternships.includes(id)
        ? savedInternships.filter(value => value !== id)
        : [...savedInternships, id];
    save(STORAGE.savedInternships, savedInternships);
    renderInternships();
});

/* 19. POMODORO FOCUS TIMER */
let timerDuration = 25 * 60;
let timerRemaining = timerDuration;
let timerInterval = null;
let timerRunning = false;
let timerMode = "Focus";
function updateTimerDisplay() {
    const minutes = Math.floor(timerRemaining / 60);
    const seconds = timerRemaining % 60;
    if ($("timerDisplay")) {
        $("timerDisplay").textContent =
            `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
    }
    if ($("timerMode")) $("timerMode").textContent = timerMode.toUpperCase() + " SESSION";
    const progress = timerDuration
        ? ((timerDuration - timerRemaining) / timerDuration) * 100
        : 0;
    if ($("timerProgress")) $("timerProgress").style.width = progress + "%";
    if ($("totalFocusMinutes")) $("totalFocusMinutes").textContent = focusMinutes;
    if ($("dashboardFocusMinutes")) $("dashboardFocusMinutes").textContent = focusMinutes;
}
function stopTimer() {
    clearInterval(timerInterval);
    timerInterval = null;
    timerRunning = false;
}
function completeTimer() {
    stopTimer();
    if (timerMode === "Focus") {
        const minutes = Math.round(timerDuration / 60);
        focusMinutes += minutes;
        save(STORAGE.focus, focusMinutes);
        addNotification("Focus session completed", `${minutes} focus minutes recorded.`, "Focus");
        notify("Focus session complete. Great work!");
    } else {
        notify("Break complete. Ready for another session?");
    }
    updateTimerDisplay();
}
function startTimer() {
    if (timerRunning) return;
    timerRunning = true;
    timerInterval = setInterval(() => {
        if (timerRemaining > 0) {
            timerRemaining--;
            updateTimerDisplay();
        } else {
            completeTimer();
        }
    }, 1000);
}
$("timerStart")?.addEventListener("click", startTimer);
$("timerPause")?.addEventListener("click", () => {
    stopTimer();
    notify("Timer paused.");
});
$("timerReset")?.addEventListener("click", () => {
    stopTimer();
    timerRemaining = timerDuration;
    updateTimerDisplay();
});
$$("[data-minutes]").forEach(button => {
    button.addEventListener("click", () => {
        stopTimer();
        timerMode = button.dataset.mode;
        timerDuration = Number(button.dataset.minutes) * 60;
        timerRemaining = timerDuration;
        updateTimerDisplay();
    });
});

/* 20. EXPENSE TRACKER */
function renderExpenses() {
    const total = expenses.reduce((sum, item) => sum + Number(item.amount), 0);
    if ($("expenseTotal")) $("expenseTotal").textContent = money(total);
    if ($("expenseCount")) $("expenseCount").textContent = expenses.length;
    if ($("expenseList")) {
        $("expenseList").innerHTML = expenses.length
            ? expenses.map(item => `
        <div class="list-item">
          <div><strong>${escapeHTML(item.name)}</strong><p>${escapeHTML(item.category)} · ${formatDate(item.date)}</p></div>
          <strong>${money(item.amount)}</strong>
          <button class="delete-button" data-delete-expense="${item.id}">Delete</button>
        </div>
      `).join("")
            : "<p>No expenses recorded yet.</p>";
    }
    save(STORAGE.expenses, expenses);
    renderExpenseChart();
}
$("expenseForm")?.addEventListener("submit", event => {
    event.preventDefault();
    const amount = Number($("expenseAmount").value);
    if (!Number.isFinite(amount) || amount <= 0) {
        return notify("Enter a valid expense amount.");
    }
    expenses.unshift({
        id: makeId(),
        name: $("expenseName").value.trim(),
        amount,
        category: $("expenseCategory").value,
        date: $("expenseDate").value
    });
    renderExpenses();
    $("expenseForm").reset();
    notify("Expense recorded.");
});
$("expenseList")?.addEventListener("click", event => {
    const button = event.target.closest("[data-delete-expense]");
    if (!button) return;
    expenses = expenses.filter(item => item.id !== Number(button.dataset.deleteExpense));
    renderExpenses();
});

/* 21. NOTICE BOARD AND STUDY RESOURCES */
function renderNotices() {
    const category = $("noticeFilter")?.value || "all";
    const filtered = notices.filter(item =>
        category === "all" || item.category === category
    );
    if ($("noticeList")) {
        $("noticeList").innerHTML = filtered.map(item => `
      <div class="list-item">
        <div><strong>${escapeHTML(item.title)}</strong><p>${escapeHTML(item.description)}</p><small>${item.category} · ${formatDate(item.date)}</small></div>
      </div>
    `).join("");
    }
    if ($("dashboardNotices")) {
        $("dashboardNotices").innerHTML = notices.slice(0, 3).map(item =>
            `<div class="list-item"><div><strong>${escapeHTML(item.title)}</strong><p>${item.category}</p></div></div>`
        ).join("");
    }
}
$("noticeFilter")?.addEventListener("change", renderNotices);
function renderResources() {
    const query = $("resourceSearch")?.value.toLowerCase().trim() || "";
    const subject = $("resourceSubject")?.value || "all";
    const filtered = resources.filter(item =>
        `${item.title} ${item.description} ${item.subject}`.toLowerCase().includes(query) &&
        (subject === "all" || item.subject === subject)
    );
    if ($("resourceList")) {
        $("resourceList").innerHTML = filtered.length
            ? filtered.map(item => `
        <div class="list-item">
          <div><strong>${escapeHTML(item.title)}</strong><p>${escapeHTML(item.subject)} · ${escapeHTML(item.type)}</p><small>${escapeHTML(item.description)}</small></div>
        </div>
      `).join("")
            : "<p>No matching resources.</p>";
    }
}
$("resourceSearch")?.addEventListener("input", renderResources);
$("resourceSubject")?.addEventListener("change", renderResources);

/* 22. ACADEMIC ANALYTICS AND CHARTS */
const chartInstances = {};
function drawChart(id, config) {
    const canvas = $(id);
    if (!canvas || typeof Chart === "undefined") return;
    if (chartInstances[id]) chartInstances[id].destroy();
    chartInstances[id] = new Chart(canvas, config);
}
function renderAnalytics() {
    const summary = attendanceSummary();
    const cgpa = calculateCGPA().cgpa;
    const completed = assignments.filter(item => item.completed).length;
    if ($("analyticsAttendance")) $("analyticsAttendance").textContent = summary.percentage.toFixed(0) + "%";
    if ($("analyticsCGPA")) $("analyticsCGPA").textContent = cgpa.toFixed(2);
    if ($("completedTasks")) $("completedTasks").textContent = completed;
    if ($("analyticsFocus")) $("analyticsFocus").textContent = focusMinutes + " min";
    drawChart("attendanceChart", {
        type: "doughnut",
        data: {
            labels: ["Present", "Absent"],
            datasets: [{
                data: [summary.present, summary.absent],
                backgroundColor: ["#27835e", "#e5a2a0"],
                borderWidth: 0
            }]
        },
        options: { responsive: true, plugins: { legend: { position: "bottom" } } }
    });
    drawChart("gradeChart", {
        type: "bar",
        data: {
            labels: subjects.map(item => item.name),
            datasets: [{
                label: "Grade points",
                data: subjects.map(item => gradePoints[item.grade] ?? 0),
                backgroundColor: "#398565",
                borderRadius: 7
            }]
        },
        options: {
            responsive: true,
            scales: { y: { beginAtZero: true, max: 10 } },
            plugins: { legend: { display: false } }
        }
    });
    const insights = [];
    if (summary.total === 0) {
        insights.push("Add attendance records to unlock attendance insights.");
    } else if (summary.percentage >= 85) {
        insights.push("Your recorded attendance is currently strong. Keep monitoring it.");
    } else if (summary.percentage >= 75) {
        insights.push("Your attendance is getting close to a common 75% benchmark. Check your institution's actual rules.");
    } else {
        insights.push("Your recorded attendance is below 75%. Review your attendance record and consult your institution's attendance policy.");
    }
    if (subjects.length) {
        insights.push(`Your current credit-weighted CGPA from entered subjects is ${cgpa.toFixed(2)}.`);
    } else {
        insights.push("Add subjects and grades to view your CGPA insights.");
    }
    const pending = assignments.filter(item => !item.completed).length;
    insights.push(`You have ${pending} pending assignment(s).`);
    if ($("academicInsights")) {
        $("academicInsights").innerHTML = insights.map(text =>
            `<div class="insight">${escapeHTML(text)}</div>`
        ).join("");
    }
}

/* 23. EXPENSE CHART */
function renderExpenseChart() {
    const totals = {};
    expenses.forEach(item => {
        totals[item.category] = (totals[item.category] || 0) + Number(item.amount);
    });
    drawChart("expenseChart", {
        type: "doughnut",
        data: {
            labels: Object.keys(totals),
            datasets: [{
                data: Object.values(totals),
                backgroundColor: ["#174b3b", "#d6a85f", "#76a98d", "#8c9fb4", "#c77d70", "#a5a5a5"],
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            plugins: { legend: { position: "bottom" } }
        }
    });
}

/* 24. GLOBAL SEARCH */
const searchPages = [
    ["dashboard", "dashboard home overview"],
    ["analytics", "analytics academic performance charts"],
    ["attendance", "attendance classes present absent"],
    ["cgpa", "cgpa grades credits calculator"],
    ["planner", "planner study plan revision"],
    ["assignments", "assignments homework deadlines"],
    ["timetable", "timetable classes schedule"],
    ["assistant", "assistant ai study help"],
    ["notes", "notes workspace writing"],
    ["flashcards", "flashcards revision practice quiz cards"],
    ["career", "career portfolio skills projects"],
    ["studentid", "student id identity card"],
    ["community", "community discussions posts groups"],
    ["events", "events registration"],
    ["lostfound", "lost found belongings"],
    ["campusmap", "campus map library cafeteria"],
    ["internships", "internship jobs opportunities"],
    ["pomodoro", "pomodoro timer focus"],
    ["expenses", "expenses money budget"],
    ["notices", "notices announcements"],
    ["resources", "resources study material"]
];
$("globalSearch")?.addEventListener("keydown", event => {
    if (event.key !== "Enter") return;
    const query = event.target.value.toLowerCase().trim();
    if (!query) return;
    const match = searchPages.find(([id, words]) =>
        id.includes(query) || words.includes(query)
    );
    if (match) {
        showPage(match[0]);
    } else {
        notify("No matching section found.");
    }
});

/* 25. FLASHCARDS */
let activeFlashcardIndex = 0;
let flashcardRevealed = false;
function renderFlashcards() {
    if ($("flashcardList")) {
        $("flashcardList").innerHTML = flashcards.length
            ? flashcards.map(item => `
                <div class="list-item">
                    <div>
                        <strong>${escapeHTML(item.front)}</strong>
                        <p>${escapeHTML(item.subject)}</p>
                        <small>${escapeHTML(item.back)}</small>
                    </div>
                    <button class="delete-button" data-delete-flashcard="${item.id}">Delete</button>
                </div>
            `).join("")
            : "<p>No flashcards yet.</p>";
    }
    if (!flashcards.length) {
        if ($("flashcardStudy")) $("flashcardStudy").innerHTML =
            "<p>Create flashcards above to start practising.</p>";
        if ($("flashcardProgress")) $("flashcardProgress").textContent = "";
        return;
    }
    activeFlashcardIndex = Math.min(activeFlashcardIndex, flashcards.length - 1);
    const card = flashcards[activeFlashcardIndex];
    if ($("flashcardProgress")) {
        $("flashcardProgress").textContent =
            `Card ${activeFlashcardIndex + 1} of ${flashcards.length}`;
    }
    if ($("flashcardStudy")) {
        $("flashcardStudy").innerHTML = `
            <div class="flashcard-face">
                <small>${escapeHTML(card.subject)}</small>
                <h3>${escapeHTML(flashcardRevealed ? card.back : card.front)}</h3>
            </div>
            <div class="timer-controls">
                <button class="secondary-button" id="flashcardReveal">
                    ${flashcardRevealed ? "Show front" : "Reveal answer"}
                </button>
                <button class="primary-button" id="flashcardNext">Next card</button>
            </div>
        `;
    }
    save(STORAGE.flashcards, flashcards);
}
$("flashcardForm")?.addEventListener("submit", event => {
    event.preventDefault();
    const subject = $("flashcardSubject").value.trim();
    const front = $("flashcardFront").value.trim();
    const back = $("flashcardBack").value.trim();
    if (!subject || !front || !back) return notify("Complete all flashcard fields.");
    flashcards.push({ id: makeId(), subject, front, back, correct: 0 });
    $("flashcardForm").reset();
    activeFlashcardIndex = flashcards.length - 1;
    flashcardRevealed = false;
    renderFlashcards();
    notify("Flashcard saved.");
});
$("flashcardStudy")?.addEventListener("click", event => {
    if (event.target.closest("#flashcardReveal")) {
        flashcardRevealed = !flashcardRevealed;
        renderFlashcards();
    }
    if (event.target.closest("#flashcardNext")) {
        activeFlashcardIndex = (activeFlashcardIndex + 1) % flashcards.length;
        flashcardRevealed = false;
        renderFlashcards();
    }
});
$("flashcardList")?.addEventListener("click", event => {
    const button = event.target.closest("[data-delete-flashcard]");
    if (!button) return;
    flashcards = flashcards.filter(card =>
        card.id !== Number(button.dataset.deleteFlashcard)
    );
    activeFlashcardIndex = 0;
    flashcardRevealed = false;
    renderFlashcards();
});

/* 26. CALENDAR, BACKUP AND DEADLINE REMINDERS */
function downloadText(filename, content, type = "text/plain") {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
}
function calendarDate(date, time = "090000") {
    const cleanDate = date.replace(/-/g, "");
    return `${cleanDate}T${time}`;
}
$("exportCalendarButton")?.addEventListener("click", () => {
    const pending = assignments.filter(item => !item.completed && item.date);
    if (!pending.length) return notify("No pending assignments to export.");
    const lines = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//Campus Connect//Student Portal//EN"
    ];
    pending.forEach(item => {
        lines.push(
            "BEGIN:VEVENT",
            `UID:${item.id}@campus-connect.local`,
            `DTSTART:${calendarDate(item.date)}`,
            `DTEND:${calendarDate(item.date, "100000")}`,
            `SUMMARY:${escapeHTML(item.name).replace(/&amp;/g, "&")}`,
            `DESCRIPTION:${escapeHTML(item.subject).replace(/&amp;/g, "&")} - ${item.priority} priority`,
            "END:VEVENT"
        );
    });
    lines.push("END:VCALENDAR");
    downloadText("campus-connect-deadlines.ics", lines.join("\r\n"),
        "text/calendar");
    notify("Calendar file exported.");
});
$("exportDataButton")?.addEventListener("click", () => {
    const backup = {};
    Object.entries(STORAGE).forEach(([name, key]) => {
        const value = localStorage.getItem(key);
        if (value !== null) backup[name] = JSON.parse(value);
    });
    downloadText("campus-connect-backup.json", JSON.stringify(backup, null, 2),
        "application/json");
    notify("Campus Connect backup exported.");
});
$("importDataInput")?.addEventListener("change", event => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
        try {
            const backup = JSON.parse(String(reader.result));
            if (!backup || typeof backup !== "object") throw new Error("Invalid backup");
            Object.entries(STORAGE).forEach(([name, key]) => {
                if (Object.hasOwn(backup, name)) {
                    localStorage.setItem(key, JSON.stringify(backup[name]));
                }
            });
            window.location.reload();
        } catch (error) {
            console.error("Backup import error:", error);
            notify("Could not import this backup file.");
        }
    };
    reader.readAsText(file);
});
function generateDeadlineReminders() {
    const todayDate = new Date(today() + "T00:00:00");
    let generated = false;
    assignments.forEach(item => {
        if (item.completed || !item.date) return;
        const due = new Date(item.date + "T00:00:00");
        const days = Math.round((due - todayDate) / 86400000);
        if (days < 0 || days > 3) return;
        const title = days === 0
            ? `Due today: ${item.name}`
            : `Deadline in ${days} day${days === 1 ? "" : "s"}: ${item.name}`;
        const alreadyAdded = notifications.some(note =>
            note.category === "Deadline" && note.message === title
        );
        if (!alreadyAdded) {
            addNotification("Assignment deadline", title, "Deadline");
            generated = true;
        }
    });
    if (generated) renderNotifications();
}

/* 27. SETTINGS AND DARK MODE */
function applyDarkMode(enabled) {
    document.body.classList.toggle("dark-mode", enabled);
    save(STORAGE.darkMode, enabled);
    if ($("darkMode")) $("darkMode").checked = enabled;
}
$("darkMode")?.addEventListener("change", event => {
    applyDarkMode(event.target.checked);
});
const savedSettings = load(STORAGE.settings, {
    email: true,
    events: true
});
if ($("emailNotifications")) $("emailNotifications").checked = savedSettings.email;
if ($("eventNotifications")) $("eventNotifications").checked = savedSettings.events;
$("emailNotifications")?.addEventListener("change", event => {
    savedSettings.email = event.target.checked;
    save(STORAGE.settings, savedSettings);
});
$("eventNotifications")?.addEventListener("change", event => {
    savedSettings.events = event.target.checked;
    save(STORAGE.settings, savedSettings);
});

/* 26. RESET DEMO DATA */
$("resetDataButton")?.addEventListener("click", () => {
    const confirmed = window.confirm(
        "This will delete Campus Connect demo data saved in this browser. Continue?"
    );
    if (!confirmed) return;
    Object.values(STORAGE).forEach(key => localStorage.removeItem(key));
    window.location.reload();
});

/* 27. DASHBOARD DATE AND INITIALISATION */
function renderDate() {
    if ($("currentDate")) {
        $("currentDate").textContent = new Date().toLocaleDateString("en-IN", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric"
        });
    }
}
function renderDashboardChart() {
    const summary = attendanceSummary();
    drawChart("dashboardChart", {
        type: "bar",
        data: {
            labels: ["Present", "Absent"],
            datasets: [{
                label: "Recorded classes",
                data: [summary.present, summary.absent],
                backgroundColor: ["#27835e", "#d6a85f"],
                borderRadius: 8
            }]
        },
        options: {
            responsive: true,
            plugins: { legend: { display: false } },
            scales: { y: { beginAtZero: true, ticks: { precision: 0 } } }
        }
    });
}
function initialiseApp() {
    renderDate();
    renderProfile();
    renderStudentID();
    renderFlashcards();
    generateDeadlineReminders();
    renderAttendance();
    renderCGPA();
    renderAssignments();
    renderPlanner();
    renderTimetable();
    renderEvents();
    renderCommunity();
    renderLostItems();
    renderInternships();
    renderExpenses();
    renderNotes();
    renderCareer();
    renderCampusMap();
    renderNotices();
    renderNotifications();
    renderTimerDisplay();
    applyDarkMode(load(STORAGE.darkMode, false));
    renderDashboardChart();
    renderAnalytics();
    showPage("dashboard");
}
function renderTimerDisplay() {
    updateTimerDisplay();
}
document.addEventListener("DOMContentLoaded", initialiseApp);
