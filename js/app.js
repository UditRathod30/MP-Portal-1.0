/* -------------------------------------------------------------
   MP Citizen Portal 2.0 - Core JS Frontend Architecture
   ------------------------------------------------------------- */

// Global App State
const AppState = {
    currentLanguage: 'EN',
    currentTheme: 'light',
    currentContrast: 'normal',
    fontSizeScale: 1,
    isLoggedIn: false,
    currentUser: null, // will hold user object
    activeRole: 'citizen' // default dashboard role
};

// Multilingual Dictionary (English & Hindi translation mapping)
const Translations = {
    EN: {
        brandName: "MP Citizen Portal 2.0",
        home: "Home",
        dashboard: "Dashboard",
        services: "Services",
        help: "Help Center",
        feedback: "Feedback",
        profile: "Profile",
        settings: "Settings",
        heroTagline: "One Platform. Every Government Service. For Every Citizen.",
        searchPlaceholder: "Search services, certificates, schemes, departments...",
        quickServicesTitle: "Quick Government Action Hub",
        popularServicesTitle: "Popular Services",
        latestNotificationsTitle: "Latest Notifications",
        governmentSchemesTitle: "Government Yojanas / Schemes",
        citizenStatisticsTitle: "Madhya Pradesh at a Glance",
        footerCopyright: "© 2026 Government of Madhya Pradesh. Designed for Digital India.",
        login: "Login",
        logout: "Logout",
        signup: "Sign Up",
        voiceTextPrompt: "Listening... Please speak now.",
        trackTitle: "Track Application Status",
        trackInputLabel: "Enter Application Reference Number",
        trackBtn: "Track",
        trackPlaceholder: "e.g., MP-834927",
        welcomeBack: "Welcome back",
        recentActivities: "Recent Activities",
        savedServices: "Saved Services",
        upcomingDeadlines: "Upcoming Deadlines",
        digilockerShortcut: "Access DigiLocker"
    },
    HI: {
        brandName: "म.प्र. नागरिक पोर्टल 2.0",
        home: "होम",
        dashboard: "डैशबोर्ड",
        services: "सेवाएं",
        help: "सहायता केंद्र",
        feedback: "प्रतिक्रिया",
        profile: "प्रोफ़ाइल",
        settings: "सेटिंग्स",
        heroTagline: "एक मंच। हर सरकारी सेवा। हर नागरिक के लिए।",
        searchPlaceholder: "सेवाएं, प्रमाण पत्र, योजनाएं, विभाग खोजें...",
        quickServicesTitle: "त्वरित सरकारी सेवा हब",
        popularServicesTitle: "लोकप्रिय सेवाएं",
        latestNotificationsTitle: "नवीनतम सूचनाएं",
        governmentSchemesTitle: "सरकारी योजनाएं",
        citizenStatisticsTitle: "एक नजर में मध्य प्रदेश",
        footerCopyright: "© 2026 मध्य प्रदेश सरकार। डिजिटल इंडिया के लिए डिजाइन किया गया।",
        login: "लॉगिन",
        logout: "लॉगआउट",
        signup: "साइन अप",
        voiceTextPrompt: "सुन रहा हूँ... कृपया अब बोलें।",
        trackTitle: "आवेदन की स्थिति ट्रैक करें",
        trackInputLabel: "आवेदन संदर्भ संख्या दर्ज करें",
        trackBtn: "ट्रैक करें",
        trackPlaceholder: "जैसे, MP-834927",
        welcomeBack: "आपका स्वागत है",
        recentActivities: "हाल की गतिविधियां",
        savedServices: "सहेजी गई सेवाएं",
        upcomingDeadlines: "आगामी समय सीमा",
        digilockerShortcut: "डिजीलॉकर एक्सेस करें"
    }
};

// Mock Application Database for Tracker
const mockApplications = {
    "MP-10101": {
        service: "Domicile Certificate (मूल निवासी प्रमाण पत्र)",
        status: "approved",
        steps: [
            { title: "Application Submitted", date: "2026-06-25", completed: true },
            { title: "Document Verification", date: "2026-06-26", completed: true },
            { title: "Approved by SDM Officer", date: "2026-06-28", completed: true }
        ]
    },
    "MP-20202": {
        service: "Income Certificate (आय प्रमाण पत्र)",
        status: "pending",
        steps: [
            { title: "Application Submitted", date: "2026-06-29", completed: true },
            { title: "Document Verification", date: "2026-07-01", completed: true },
            { title: "Pending Approval", date: "In Progress", completed: false }
        ]
    },
    "MP-30303": {
        service: "Scholarship Form (म.प्र. छात्रवृत्ति)",
        status: "rejected",
        steps: [
            { title: "Application Submitted", date: "2026-06-15", completed: true },
            { title: "Document Verification (Failed due to missing income certificate)", date: "2026-06-18", completed: true },
            { title: "Rejected", date: "2026-06-19", completed: false }
        ]
    }
};

// Mock Pending Applications for Admin dashboard
let adminApplicationsList = [
    { id: "MP-98234", name: "Rahul Sharma", service: "Driving License renewal", department: "Transport", date: "2026-07-02", status: "pending" },
    { id: "MP-98235", name: "Sunita Patel", service: "Ladli Behna Registration", department: "Women & Child", date: "2026-07-02", status: "pending" },
    { id: "MP-98236", name: "Shyamlal Yadav", service: "PM Kisan Subsidy Claim", department: "Agriculture", date: "2026-07-01", status: "pending" },
    { id: "MP-98237", name: "Aditi Chouhan", service: "Post-Metric Scholarship", department: "Higher Education", date: "2026-07-01", status: "approved" },
];

// Mock Registered Users database
const mockUsers = [
    { email: "student@mp.gov.in", name: "Arjun Verma", role: "student" },
    { email: "farmer@mp.gov.in", name: "Rameshwar Singh", role: "farmer" },
    { email: "women@mp.gov.in", name: "Jyoti Bundela", role: "women" },
    { email: "admin@mp.gov.in", name: "Director General MP", role: "admin" },
    { email: "citizen@mp.gov.in", name: "Amit Rathore", role: "citizen" }
];

// Document Ready Initialization
document.addEventListener("DOMContentLoaded", () => {
    initRouter();
    initAccessibility();
    initForms();
    initTracker();
    initA11yResizer();
    checkAuthSession();
    setupDropdowns();
    renderStatisticsCounter();
    
    // Add scroll effect on Navbar
    window.addEventListener("scroll", () => {
        const header = document.querySelector(".navbar-header");
        if (window.scrollY > 30) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    });
});

/* -------------------------------------------------------------
   SPA Router System
   ------------------------------------------------------------- */
function initRouter() {
    const handleRoute = () => {
        let hash = window.location.hash || "#home";
        
        // Remove trailing slashes or sub-parameters for simplicity
        hash = hash.split("?")[0];
        
        // Hide all views
        document.querySelectorAll(".page-view").forEach(view => {
            view.classList.remove("active");
        });
        
        // Toggle view container
        let targetViewId = hash.replace("#", "view-");
        
        // Role dashboard dynamic routing override
        if (hash.startsWith("#dashboard")) {
            if (!AppState.isLoggedIn) {
                showToast("Please login first to view your dashboard.", "error");
                window.location.hash = "#login";
                return;
            }
            targetViewId = `view-dashboard-${AppState.activeRole}`;
        }
        
        const targetView = document.getElementById(targetViewId);
        if (targetView) {
            targetView.classList.add("active");
            window.scrollTo(0, 0);
        } else {
            // 404 handler
            const page404 = document.getElementById("view-444") || document.getElementById("view-404");
            if (page404) page404.classList.add("active");
        }
        
        // Highlight correct nav links
        document.querySelectorAll(".nav-link-item").forEach(link => {
            const href = link.getAttribute("data-target");
            if (href === hash) {
                link.classList.add("active");
            } else {
                link.classList.remove("active");
            }
        });
    };
    
    window.addEventListener("hashchange", handleRoute);
    handleRoute(); // Call once at start
}

/* -------------------------------------------------------------
   Accessibility & Preferences Core Controls
   ------------------------------------------------------------- */
function initAccessibility() {
    // Dark/Light Theme Toggle
    const themeBtn = document.getElementById("nav-theme-toggle");
    if (themeBtn) {
        themeBtn.addEventListener("click", () => {
            AppState.currentTheme = AppState.currentTheme === "light" ? "dark" : "light";
            document.documentElement.setAttribute("data-theme", AppState.currentTheme);
            themeBtn.querySelector("i").className = AppState.currentTheme === "light" ? "fas fa-moon" : "fas fa-sun";
            showToast(`Theme changed to ${AppState.currentTheme} mode.`, "info");
        });
    }

    // High Contrast Toggler
    const contrastBtn = document.getElementById("a11y-contrast");
    if (contrastBtn) {
        contrastBtn.addEventListener("click", (e) => {
            e.preventDefault();
            AppState.currentContrast = AppState.currentContrast === "normal" ? "high" : "normal";
            document.documentElement.setAttribute("data-contrast", AppState.currentContrast);
            showToast(`High Contrast Mode: ${AppState.currentContrast === "high" ? "Enabled" : "Disabled"}.`, "info");
        });
    }

    // Translation Toggler (Language Toggle)
    const langBtn = document.getElementById("nav-lang-toggle");
    if (langBtn) {
        langBtn.addEventListener("click", () => {
            AppState.currentLanguage = AppState.currentLanguage === "EN" ? "HI" : "EN";
            translateUI();
            langBtn.textContent = AppState.currentLanguage === "EN" ? "हिं" : "EN";
            showToast(`Language switched to ${AppState.currentLanguage === "EN" ? "English" : "Hindi"}.`, "info");
        });
    }
}

// Text Scale (+A / -A / A Reset) Accessibility handlers
function initA11yResizer() {
    const btnInc = document.getElementById("a11y-inc-font");
    const btnDec = document.getElementById("a11y-dec-font");
    const btnReset = document.getElementById("a11y-reset-font");

    if (btnInc) {
        btnInc.addEventListener("click", (e) => {
            e.preventDefault();
            if (AppState.fontSizeScale < 1.3) {
                AppState.fontSizeScale += 0.1;
                document.documentElement.style.setProperty("--font-scale", AppState.fontSizeScale);
            }
        });
    }
    if (btnDec) {
        btnDec.addEventListener("click", (e) => {
            e.preventDefault();
            if (AppState.fontSizeScale > 0.8) {
                AppState.fontSizeScale -= 0.1;
                document.documentElement.style.setProperty("--font-scale", AppState.fontSizeScale);
            }
        });
    }
    if (btnReset) {
        btnReset.addEventListener("click", (e) => {
            e.preventDefault();
            AppState.fontSizeScale = 1.0;
            document.documentElement.style.setProperty("--font-scale", AppState.fontSizeScale);
        });
    }
}

// Translate all elements with data-translate attribute
function translateUI() {
    const lang = AppState.currentLanguage;
    document.querySelectorAll("[data-translate]").forEach(el => {
        const key = el.getAttribute("data-translate");
        if (Translations[lang][key]) {
            if (el.tagName === "INPUT") {
                el.placeholder = Translations[lang][key];
            } else {
                el.textContent = Translations[lang][key];
            }
        }
    });
}

/* -------------------------------------------------------------
   Dynamic Authentication Forms & User Session Handler
   ------------------------------------------------------------- */
function initForms() {
    const loginForm = document.getElementById("login-form-element");
    if (loginForm) {
        loginForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const emailInput = document.getElementById("login-email").value.trim().toLowerCase();
            const passwordInput = document.getElementById("login-password").value;

            if (!emailInput || !passwordInput) {
                showToast("Please fill all required credentials.", "error");
                return;
            }

            // Mock database validation
            const user = mockUsers.find(u => u.email === emailInput);
            if (user) {
                loginUser(user);
            } else {
                // If unregistered, login as regular citizen
                loginUser({ email: emailInput, name: emailInput.split("@")[0].toUpperCase(), role: "citizen" });
            }
        });
    }

    const registerForm = document.getElementById("register-form-element");
    if (registerForm) {
        registerForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const name = document.getElementById("reg-name").value.trim();
            const email = document.getElementById("reg-email").value.trim().toLowerCase();
            const role = document.getElementById("reg-role").value;

            if (!name || !email) {
                showToast("Please enter all details.", "error");
                return;
            }

            // Sign Up successful
            showToast("Registration successful! Logging in...", "success");
            setTimeout(() => {
                loginUser({ email, name, role });
            }, 1000);
        });
    }

    // Google Login Sim
    const googleBtn = document.getElementById("google-login-mock");
    if (googleBtn) {
        googleBtn.addEventListener("click", () => {
            showToast("Simulating secure authentication via Identity Server...", "info");
            setTimeout(() => {
                loginUser({ email: "citizen.digital@mp.gov.in", name: "Digital Citizen", role: "citizen" });
            }, 1000);
        });
    }
}

function checkAuthSession() {
    const session = localStorage.getItem("mp_citizen_session");
    if (session) {
        const user = JSON.parse(session);
        loginUser(user, true); // login without toast alert
    } else {
        updateNavbarAuthLayout(false);
    }
}

function loginUser(user, silent = false) {
    AppState.isLoggedIn = true;
    AppState.currentUser = user;
    AppState.activeRole = user.role;
    
    localStorage.setItem("mp_citizen_session", JSON.stringify(user));
    updateNavbarAuthLayout(true);
    
    // Update Dashboard content view
    initUserDashboardData();
    
    if (!silent) {
        showToast(`Successfully logged in as ${user.name} (${user.role.toUpperCase()})`, "success");
        window.location.hash = "#dashboard";
    }
}

function logoutUser() {
    AppState.isLoggedIn = false;
    AppState.currentUser = null;
    AppState.activeRole = 'citizen';
    localStorage.removeItem("mp_citizen_session");
    updateNavbarAuthLayout(false);
    showToast("Successfully logged out from secure session.", "info");
    window.location.hash = "#home";
}

function updateNavbarAuthLayout(isLogged) {
    const profileContainer = document.getElementById("profile-dropdown-wrapper");
    const loginLink = document.getElementById("nav-login-link");
    const navbarDashboardLink = document.getElementById("nav-dash-link");
    
    if (isLogged) {
        if (loginLink) loginLink.style.display = "none";
        if (profileContainer) profileContainer.style.display = "block";
        if (navbarDashboardLink) navbarDashboardLink.style.display = "block";
        
        // Set profile avatar letter or image
        const avatar = document.getElementById("nav-profile-img");
        if (avatar) {
            avatar.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(AppState.currentUser.name)}&background=0F4C81&color=fff`;
        }
    } else {
        if (loginLink) loginLink.style.display = "block";
        if (profileContainer) profileContainer.style.display = "none";
        if (navbarDashboardLink) navbarDashboardLink.style.display = "none";
    }
}

/* -------------------------------------------------------------
   User Dashboards Initialization & Updates
   ------------------------------------------------------------- */
function initUserDashboardData() {
    const user = AppState.currentUser;
    if (!user) return;

    // Set Welcome texts
    document.querySelectorAll(".dash-welcome-text").forEach(el => {
        el.textContent = `${Translations[AppState.currentLanguage].welcomeBack}, ${user.name}!`;
    });

    // Populate Profile Fields
    const profEmail = document.getElementById("profile-email-disp");
    const profName = document.getElementById("profile-name-disp");
    const profRole = document.getElementById("profile-role-disp");
    if (profEmail) profEmail.textContent = user.email;
    if (profName) profName.textContent = user.name;
    if (profRole) profRole.textContent = user.role.toUpperCase();

    // Load sub-dashboard metrics specifically
    if (user.role === 'admin') {
        renderAdminDashboard();
    } else if (user.role === 'student') {
        renderStudentDashboard();
    } else if (user.role === 'farmer') {
        renderFarmerDashboard();
    } else if (user.role === 'women') {
        renderWomenDashboard();
    } else {
        renderCitizenDashboard();
    }
}

// Student Dashboard metrics
function renderStudentDashboard() {
    // We can populate specific student lists if needed
}

// Farmer Dashboard Mandi Rates Tracker
function renderFarmerDashboard() {
    // Dynamic mandir rates sim
    const rates = [
        { crop: "Wheat (गेहूं)", rate: "₹2,275 / Quintal", status: "up" },
        { crop: "Soybean (सोयाबीन)", rate: "₹4,650 / Quintal", status: "down" },
        { crop: "Gram (चना)", rate: "₹5,400 / Quintal", status: "up" }
    ];
    const mandiContainer = document.getElementById("mandi-rates-list");
    if (mandiContainer) {
        mandiContainer.innerHTML = rates.map(r => `
            <div style="display:flex; justify-content:space-between; padding:8px 0; border-bottom:1px solid rgba(255,255,255,0.1)">
                <span>${r.crop}</span>
                <span style="font-weight:600; color: ${r.status === 'up' ? '#4ade80' : '#f87171'}">
                    ${r.rate} <i class="fas fa-arrow-${r.status}"></i>
                </span>
            </div>
        `).join("");
    }
}

// Women Dashboard Yojanas status
function renderWomenDashboard() {
    // Women-specific dynamic logic
}

// Citizen Dashboard updates
function renderCitizenDashboard() {
    // Custom citizen logic
}

// Admin Panel approvals & charts renderer
function renderAdminDashboard() {
    // Render Custom SVG charts
    const barChart = document.getElementById("admin-applications-chart");
    if (barChart) {
        // Clear previous content
        barChart.innerHTML = "";
        const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];
        const values = [65, 80, 45, 95, 120, 110];
        
        months.forEach((m, idx) => {
            const hPercent = (values[idx] / 120) * 80; // Scale to 80% height max
            const col = document.createElement("div");
            col.className = "bar-chart-column";
            col.innerHTML = `
                <div class="bar-element" style="height: ${hPercent}%" data-value="${values[idx]}"></div>
                <span class="bar-label">${m}</span>
            `;
            barChart.appendChild(col);
        });
    }

    // Populate Pending Applications list
    populateAdminApplications();
}

function populateAdminApplications() {
    const listContainer = document.getElementById("admin-pending-approvals");
    if (listContainer) {
        listContainer.innerHTML = adminApplicationsList.map(app => `
            <tr>
                <td><strong>${app.id}</strong></td>
                <td>${app.name}</td>
                <td>${app.service}</td>
                <td>${app.date}</td>
                <td><span class="badge-status badge-${app.status}">${app.status.toUpperCase()}</span></td>
                <td>
                    ${app.status === 'pending' ? `
                        <button class="btn-primary" style="padding:4px 10px; background:#16a34a; font-size:11px" onclick="actionAdminApp('${app.id}', 'approved')">Approve</button>
                        <button class="btn-primary" style="padding:4px 10px; background:#dc2626; font-size:11px" onclick="actionAdminApp('${app.id}', 'rejected')">Reject</button>
                    ` : `
                        <span style="font-size:12px; color:var(--text-muted)">Completed</span>
                    `}
                </td>
            </tr>
        `).join("");
    }
}

// Admin actions
window.actionAdminApp = function(appId, status) {
    const app = adminApplicationsList.find(a => a.id === appId);
    if (app) {
        app.status = status;
        showToast(`Application ${appId} has been ${status}.`, status === 'approved' ? "success" : "error");
        populateAdminApplications();
    }
};

/* -------------------------------------------------------------
   Interactive Application Tracker Engine
   ------------------------------------------------------------- */
function initTracker() {
    const trackBtn = document.getElementById("btn-track-submit");
    if (trackBtn) {
        trackBtn.addEventListener("click", () => {
            const appNum = document.getElementById("input-track-id").value.trim().toUpperCase();
            const resultsBox = document.getElementById("application-track-results");
            
            if (!appNum) {
                showToast("Please enter an application reference number.", "error");
                return;
            }

            const app = mockApplications[appNum];
            if (app) {
                resultsBox.innerHTML = `
                    <div class="tracker-results">
                        <h4 style="font-size:16px; margin-bottom:12px">${app.service}</h4>
                        <p style="font-size:13px; margin-bottom:16px">Overall Status: 
                            <span class="badge-status badge-${app.status}" style="text-transform:uppercase">${app.status}</span>
                        </p>
                        <ul class="timeline-list">
                            ${app.steps.map(step => `
                                <li class="timeline-step ${step.completed ? 'completed' : 'active'}">
                                    <div class="timeline-step-title">${step.title}</div>
                                    <div class="timeline-step-date">${step.date}</div>
                                </li>
                            `).join("")}
                        </ul>
                    </div>
                `;
            } else {
                resultsBox.innerHTML = `
                    <div class="tracker-results" style="color:var(--secondary); text-align:center; padding: 20px 0;">
                        <i class="fas fa-exclamation-triangle" style="font-size:24px; margin-bottom:8px"></i>
                        <p style="font-size:13px">Application ID <strong>${appNum}</strong> not found. Use mock IDs: MP-10101, MP-20202, or MP-30303.</p>
                    </div>
                `;
            }
        });
    }
}

/* -------------------------------------------------------------
   Global UI Components Helper (Toasts, Dropdowns, Counter)
   ------------------------------------------------------------- */
function showToast(message, type = "info") {
    const container = document.getElementById("toast-notifications-wrapper");
    if (!container) return;

    const toast = document.createElement("div");
    toast.className = `toast-alert toast-${type}`;
    
    let icon = "fa-info-circle";
    if (type === "success") icon = "fa-check-circle";
    if (type === "error") icon = "fa-exclamation-circle";
    
    toast.innerHTML = `
        <i class="fas ${icon}" style="font-size:20px"></i>
        <div style="font-size:14px; font-weight:500">${message}</div>
    `;
    
    container.appendChild(toast);
    
    // Auto remove toast after 4 seconds
    setTimeout(() => {
        toast.style.animation = "fadeOut 0.4s forwards";
        setTimeout(() => {
            toast.remove();
        }, 400);
    }, 4000);
}

function setupDropdowns() {
    // Dropdown profile toggle
    const trigger = document.getElementById("profile-avatar-trigger");
    const menu = document.getElementById("profile-dropdown-menu");
    
    if (trigger && menu) {
        trigger.addEventListener("click", (e) => {
            e.stopPropagation();
            menu.classList.toggle("open");
        });
        
        document.addEventListener("click", () => {
            menu.classList.remove("open");
        });
    }
}

function renderStatisticsCounter() {
    const counters = document.querySelectorAll(".stat-num");
    counters.forEach(counter => {
        const updateCount = () => {
            const target = +counter.getAttribute("data-target");
            const count = +counter.innerText.replace(/[^0-9]/g, '');
            const speed = 200; // lower is faster
            const increment = target / speed;

            if (count < target) {
                counter.innerText = Math.ceil(count + increment).toLocaleString() + (counter.getAttribute("data-suffix") || "");
                setTimeout(updateCount, 1);
            } else {
                counter.innerText = target.toLocaleString() + (counter.getAttribute("data-suffix") || "");
            }
        };
        updateCount();
    });
}

// Global scope export for HTML event bindings
window.logoutUser = logoutUser;
window.showToast = showToast;
window.changeRole = function(role) {
    AppState.activeRole = role;
    if (AppState.currentUser) AppState.currentUser.role = role;
    showToast(`Role switched to: ${role.toUpperCase()}`, "info");
    initUserDashboardData();
    window.location.hash = `#dashboard-${role}`;
};
