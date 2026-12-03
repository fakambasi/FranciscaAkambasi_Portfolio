/* =========================================================
   Francisca Akambasi | Portfolio interactions
   ========================================================= */

/* ---------------------------------------------------------
   1. CASE STUDY DATA
   Edit this list to add, remove, or update projects.
   category: cloud | erp | analytics | health
   --------------------------------------------------------- */
const PROJECTS = [
  {
    id: "walmart",
    title: "Retail Analytics Dashboard",
    client: "Walmart (simulation)",
    category: "analytics",
    tag: "Analytics · Retail",
    color: "#1f5fbf",
    summary: "Led a 27-day dashboard delivery for an SVP sponsor, from charter through stakeholder sign-off.",
    methods: ["Agile", "Steering", "Change control"],
    challenge:
      "Senior retail leadership needed a single analytics dashboard to replace scattered reports, on a compressed timeline and with several business units competing for scope.",
    role: [
      "Authored the project charter and stakeholder register for the SVP sponsor",
      "Built the schedule and tracked milestones across a 27-day delivery window",
      "Ran steering committee updates and managed scope through formal change requests",
      "Coordinated across UX, engineering, and business stakeholders",
    ],
    artifacts: ["Executive project charter", "Steering committee decks", "Change requests", "RAID log", "Closure package"],
  },
  {
    id: "starbucks",
    title: "Oracle Cloud ERP Rollout",
    client: "Starbucks (simulation)",
    category: "erp",
    tag: "ERP · Finance systems",
    color: "#00704a",
    summary: "Managed a full-lifecycle Oracle Cloud ERP rollout through closure, with phase-gate governance.",
    methods: ["Hybrid", "Phase gates", "P6 schedule"],
    challenge:
      "Move core finance and operations processes onto Oracle Cloud ERP while keeping the business running and stakeholders aligned through each phase.",
    role: [
      "Drove the project from initiation through formal closure",
      "Maintained the integrated schedule and phase-gate deliverables",
      "Prepared steering committee materials and decision logs",
      "Ran change control and captured lessons learned at close",
    ],
    artifacts: ["Project charter", "Integrated schedule", "Steering committee decks", "Change requests", "Closure package"],
  },
  {
    id: "atlassian",
    title: "Atlassian Cloud Migration",
    client: "Enterprise programme (simulation)",
    category: "cloud",
    tag: "Cloud · Migration",
    color: "#0b6e69",
    summary: "Executive PM command center for migrating Jira and Confluence from on-premises to Atlassian Cloud.",
    methods: ["Programme mgmt", "Cutover planning", "RAID"],
    challenge:
      "Migrate collaboration tooling to the cloud with minimal disruption to teams that rely on Jira and Confluence every day.",
    role: [
      "Planned migration waves and cutover activities",
      "Maintained the RAID log and escalated blockers early",
      "Produced executive status reporting for programme leadership",
      "Coordinated communications and readiness for end users",
    ],
    artifacts: ["Programme plan", "Cutover runbook", "RAID log", "Executive status reports"],
  },
  {
    id: "servicenow",
    title: "ServiceNow ITSM Implementation",
    client: "IT operations (simulation)",
    category: "cloud",
    tag: "ITSM · Service management",
    color: "#3a4658",
    summary: "Coordinated an ITSM implementation covering incident, request, and change workflows.",
    methods: ["Agile", "Requirements", "UAT"],
    challenge:
      "Standardize IT service management on a single platform so incidents, requests, and changes are tracked consistently.",
    role: [
      "Facilitated requirements sessions with IT and business stakeholders",
      "Tracked sprint delivery and UAT readiness",
      "Managed risks, issues, and dependencies across workstreams",
      "Prepared go-live and handoff documentation",
    ],
    artifacts: ["Requirements backlog", "UAT plan", "Go-live checklist", "Status reports"],
  },
  {
    id: "maersk",
    title: "Agentic AP Automation",
    client: "Maersk (simulation)",
    category: "erp",
    tag: "AI · Finance automation",
    color: "#42b0d5",
    summary: "Simulation command center for an AI-assisted accounts payable automation initiative.",
    methods: ["AI adoption", "Process mapping", "Governance"],
    challenge:
      "Introduce AI agents into accounts payable workflows while keeping controls, accuracy, and stakeholder trust intact.",
    role: [
      "Mapped current-state and future-state AP processes",
      "Coordinated finance, IT, and controls stakeholders",
      "Tracked risks around data quality and process change",
      "Reported progress through a simulation command center",
    ],
    artifacts: ["Process maps", "Risk register", "Command-center dashboard", "Stakeholder updates"],
  },
  {
    id: "healthcare",
    title: "Healthcare Technology Portfolio",
    client: "Atlas Project Operations",
    category: "health",
    tag: "Healthcare IT · Portfolio",
    color: "#d98e04",
    summary: "Portfolio lead across healthcare technology and care-delivery initiatives, supporting multiple PMs.",
    methods: ["Portfolio mgmt", "PMO support", "Phase gates"],
    challenge:
      "Keep a portfolio of healthcare technology projects aligned, documented, and moving through phase gates on schedule.",
    role: [
      "Supported project managers with daily phase-gate deliverables",
      "Standardized documentation and status reporting across projects",
      "Applied a human-services lens to care-delivery workflows",
      "Tracked portfolio-level risks and dependencies",
    ],
    artifacts: ["Portfolio tracker", "Phase-gate templates", "Status reports", "RAID logs"],
  },
];

/* ---------------------------------------------------------
   2. HELPERS
   --------------------------------------------------------- */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------------------------------------------------------
   3. RENDER PROJECT CARDS
   --------------------------------------------------------- */
function renderProjects() {
  const grid = $("#project-grid");
  grid.innerHTML = PROJECTS.map(
    (p) => `
    <button class="project-card reveal" data-category="${p.category}" data-id="${p.id}"
            style="--card-accent:${p.color}" aria-haspopup="dialog">
      <span class="tag">${p.tag}</span>
      <h3>${p.title}</h3>
      <p>${p.summary}</p>
      <div class="card-meta">${p.methods.map((m) => `<span>${m}</span>`).join("")}</div>
      <span class="card-link">Read case study →</span>
    </button>`
  ).join("");
}

/* ---------------------------------------------------------
   4. FILTERS
   --------------------------------------------------------- */
function initFilters() {
  const buttons = $$(".filter");
  buttons.forEach((btn) =>
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      buttons.forEach((b) => {
        b.classList.toggle("is-active", b === btn);
        b.setAttribute("aria-pressed", b === btn);
      });
      $$(".project-card").forEach((card) => {
        const show = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("hidden", !show);
        if (show) card.classList.add("visible");
      });
    })
  );
}

/* ---------------------------------------------------------
   5. CASE STUDY MODAL
   --------------------------------------------------------- */
let lastFocused = null;

function openModal(id) {
  const p = PROJECTS.find((x) => x.id === id);
  if (!p) return;
  lastFocused = document.activeElement;

  $("#modal-body").innerHTML = `
    <span class="tag">${p.tag} · ${p.client}</span>
    <h3 id="modal-title">${p.title}</h3>
    <p>${p.summary}</p>
    <h4>The challenge</h4>
    <p>${p.challenge}</p>
    <h4>My role</h4>
    <ul>${p.role.map((r) => `<li>${r}</li>`).join("")}</ul>
    <h4>Key artifacts</h4>
    <div class="card-meta">${p.artifacts.map((a) => `<span>${a}</span>`).join("")}</div>
    <p class="modal-note">This case study comes from simulation-based PMO work. Artifact samples are available on request.</p>
  `;

  const modal = $("#project-modal");
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  $(".modal-close", modal).focus();
}

function closeModal() {
  const modal = $("#project-modal");
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
  if (lastFocused) lastFocused.focus();
}

function initModal() {
  $("#project-grid").addEventListener("click", (e) => {
    const card = e.target.closest(".project-card");
    if (card) openModal(card.dataset.id);
  });
  $$("[data-close]").forEach((el) => el.addEventListener("click", closeModal));

  document.addEventListener("keydown", (e) => {
    const modal = $("#project-modal");
    if (!modal.classList.contains("open")) return;
    if (e.key === "Escape") closeModal();
    // Keep keyboard focus inside the dialog
    if (e.key === "Tab") {
      const focusables = $$("button, a[href], [tabindex]:not([tabindex='-1'])", $(".modal-dialog"));
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
}

/* ---------------------------------------------------------
   6. NAVIGATION: mobile menu, sticky header, active link
   --------------------------------------------------------- */
function initNav() {
  const toggle = $(".nav-toggle");
  const nav = $("#site-nav");
  const header = $(".site-header");

  toggle.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", !open);
    toggle.setAttribute("aria-label", open ? "Open menu" : "Close menu");
    nav.classList.toggle("open", !open);
  });

  $$("a", nav).forEach((link) =>
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    })
  );

  const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 10);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Highlight the nav link for the section in view
  const links = $$(".site-nav a[href^='#']");
  const sections = links.map((l) => $(l.getAttribute("href"))).filter(Boolean);
  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          links.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === `#${entry.target.id}`));
        }
      });
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );
  sections.forEach((s) => spy.observe(s));
}

/* ---------------------------------------------------------
   7. SCROLL REVEAL + HERO ANIMATIONS
   --------------------------------------------------------- */
function initReveal() {
  const items = $$(".reveal");
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("visible"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          entry.target.style.transitionDelay = `${Math.min(i * 70, 280)}ms`;
          entry.target.classList.add("visible");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  items.forEach((el) => io.observe(el));
}

function animateCount(el) {
  const target = parseInt(el.dataset.count, 10);
  const suffix = el.dataset.suffix || "";
  if (prefersReducedMotion) { el.textContent = target + suffix; return; }
  const duration = 1200;
  const start = performance.now();
  const tick = (now) => {
    const t = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - t, 3);
    el.textContent = Math.round(eased * target) + suffix;
    if (t < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

function initHeroAnimations() {
  $$("[data-count]").forEach(animateCount);

  // Fill the phase-gate track one step at a time
  const phases = $$(".phase-track li");
  phases.forEach((li, i) => {
    setTimeout(() => li.classList.add("done"), prefersReducedMotion ? 0 : 400 + i * 260);
  });
}

/* ---------------------------------------------------------
   8. CONTACT FORM
   No backend is needed: on submit, the form opens the
   visitor's email app with the message pre-filled.
   To use a form service instead (Formspree, Netlify Forms),
   replace the mailto block below with a fetch() call.
   --------------------------------------------------------- */
function initContactForm() {
  const form = $("#contact-form");
  const status = $("#form-status");
  const toEmail = $("#email-link").getAttribute("href").replace("mailto:", "");

  const rules = {
    name: (v) => (v.trim().length >= 2 ? "" : "Please enter your name."),
    email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? "" : "Please enter a valid email address."),
    message: (v) => (v.trim().length >= 10 ? "" : "Please write a short message (10+ characters)."),
  };

  const validateField = (input) => {
    const msg = rules[input.name](input.value);
    const field = input.closest(".field");
    field.classList.toggle("invalid", !!msg);
    $(".error", field).textContent = msg;
    input.setAttribute("aria-invalid", !!msg);
    return !msg;
  };

  $$("input, textarea", form).forEach((input) =>
    input.addEventListener("blur", () => validateField(input))
  );

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const inputs = $$("input, textarea", form);
    const valid = inputs.map(validateField).every(Boolean);
    if (!valid) {
      status.textContent = "";
      inputs.find((i) => i.getAttribute("aria-invalid") === "true")?.focus();
      return;
    }
    const { name, email, message } = Object.fromEntries(new FormData(form));
    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name}\n${email}`);
    window.location.href = `mailto:${toEmail}?subject=${subject}&body=${body}`;
    status.textContent = "Thanks! Your email app should open with your message ready to send.";
    form.reset();
  });
}

/* ---------------------------------------------------------
   9. INIT
   --------------------------------------------------------- */
document.addEventListener("DOMContentLoaded", () => {
  renderProjects();
  initFilters();
  initModal();
  initNav();
  initReveal();
  initHeroAnimations();
  initContactForm();
  $("#year").textContent = new Date().getFullYear();
});
