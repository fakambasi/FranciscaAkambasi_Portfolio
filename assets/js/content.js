/* =====================================================================
   CONTENT FILE: edit your portfolio text here
   =====================================================================

   This is the ONLY file you need to edit to update your website.
   In Notepad, press Ctrl + F and search for a section name:

     RESUME                      HERO INTRODUCTION
     ACHIEVEMENTS                ROLES I'M PURSUING
     EXPERIENCE                  ATLAS PROJECT OPS
     PERSCHOLAS TRAINING
     EARLIER EXPERIENCE          SELECTED WORK
     TECHNICAL LABS              AI PROJECTS
     CERTIFICATIONS              DIGITAL BADGES
     ABOUT ME                    EDUCATION

   ---------------------------------------------------------------------
   HOW PLACEHOLDERS WORK
   ---------------------------------------------------------------------
   Any text that starts with  [Add   is a placeholder.
   - Placeholders are HIDDEN on your public website.
   - Placeholders are SHOWN, highlighted, when you open the site with
     ?review at the end of the address.
   - To fill one in, replace the whole thing, brackets included.
       Before:  date: "[Add date earned]",
       After:   date: "March 2025",

   ---------------------------------------------------------------------
   publish: true / false
   ---------------------------------------------------------------------
   publish: false  = hidden on the public site, visible in review mode.
   publish: true   = visible to everyone.

   ---------------------------------------------------------------------
   THREE SAFETY RULES
   ---------------------------------------------------------------------
   1. Keep the quotation marks "like this" around every piece of text.
   2. Keep the comma at the end of each line and after each } block.
   3. If your text needs a quotation mark, use a single one ' instead.

   If a section of the website goes blank after an edit, a comma or
   quotation mark is missing near the line you changed.
   ===================================================================== */

const PORTFOLIO = {


  /* ===================================================================
     RESUME
     ===================================================================
     The "Download resume" button stays as "Resume coming soon" until:
       1. Your PDF is named exactly:  Francisca-Akambasi-Resume.pdf
       2. It is uploaded to GitHub in the folder:  assets/resume/
       3. You change the line below to:
          resumeFile: "assets/resume/Francisca-Akambasi-Resume.pdf",
     Before uploading, remove your phone number if you don't want it public.
     =================================================================== */
  resumeFile: "",


  /* ===================================================================
     HERO INTRODUCTION   (the paragraphs under "Hi, I'm Francine.")
     ===================================================================
     Each line in quotation marks is one paragraph.
     If you change this text, also update the same text in index.html
     (search for "hero-intro") so the page doesn't jump while loading.
     =================================================================== */
  heroIntro: [
    "I'm a PMP-certified project management professional and portfolio leader with over nine years of experience across human services, higher education, and retail operations.",
    "My master's degree in social work, with a focus on management and leadership, shapes how I lead projects, work with people, and connect business needs with technology.",
  ],


  /* ===================================================================
     ACHIEVEMENTS   (the dark strip under the introduction)
     ===================================================================
     Each { ... } block is one highlight.
       value    the large number or short word, for example "9+"
       label    what it measures
       detail   an optional second line (leave "" for none)
       style    optional: "title" for a job title instead of a number
                (shown in a smaller size so it balances the numbers)
       link     optional: a section or case study to link to,
                for example "#credentials" (leave "" for none)
       publish  true = shown; false = hidden until it's verified

     TO ADD ONE: copy a whole block, paste it in the order you want,
     change the words, and set publish: true. Four or five highlights
     fit best on one row; six or more wrap neatly onto a second row.

     Only publish a number once you can back it up. Label simulation
     results as simulations, for example detail: "Live PMO simulation".
     =================================================================== */
  achievements: [
    { publish: true, value: "9+",   label: "Years of professional experience", detail: "", link: "#experience" },
    { publish: true, value: "PMP®", label: "Project Management Professional",   detail: "", link: "#credentials" },
    { publish: true, value: "MSW",  label: "Management & Leadership",            detail: "University of Michigan", link: "#credentials" },
    { publish: true, value: "Portfolio Lead", style: "title", label: "Healthcare Technology & Care Delivery", detail: "Atlas Project Operations", link: "#experience" },

    // ---------- Future highlights (hidden until verified) ----------
    { publish: false, value: "[Add number]", label: "Projects managed or coordinated", detail: "", link: "" },
    { publish: false, value: "[Add number]", label: "Professionals coached or mentored", detail: "", link: "" },
    { publish: false, value: "[Add number]", label: "Workshops delivered", detail: "", link: "" },
  ],


  /* ===================================================================
     ROLES I'M PURSUING   (shown under your introduction and in Contact)
     =================================================================== */
  openTo:
    "Project Manager, Project Coordinator, PMO Analyst, IT Project Manager and Scrum Master roles, along with healthcare technology, technology operations, cybersecurity project coordination and IT support positions.",


  /* ===================================================================
     EXPERIENCE
     ===================================================================
     Shown newest first, in the order below.
     label = the small tag beside the role, for example
       "Current role" | "Previous role" | "Training"
     =================================================================== */
  experience: [

    /* ---------------------------------------------------------------
       ATLAS PROJECT OPS: CURRENT ROLE (Portfolio Lead)
       Source: the Portfolio Lead entry provided by Eddie Rizvi.
       --------------------------------------------------------------- */
    {
      publish: true,
      label: "Current role",
      role: "Portfolio Lead, Healthcare Technology & Care Delivery",
      org: "Atlas Project Operations",
      dates: "October 2026 – Present",
      meta: "Part-time · Remote",
      summary:
        "Atlas Project Operations runs a live PMO where project managers deliver simulated enterprise projects under formal phase-gate governance. Each Portfolio Lead leads one domain of that PMO. I lead Healthcare Technology & Care Delivery: project environments where clinical workflow, patient safety, care delivery and health-sector requirements shape how the work is planned and delivered.",
      groups: [
        {
          heading: "Portfolio leadership",
          duties: [
            "Lead the healthcare domain of the PMO across six areas: clinical systems and EHR, patient access and digital health, revenue cycle and interoperability, population health and value-based care, behavioral health programs, and quality and accreditation",
          ],
        },
        {
          heading: "Portfolio intelligence",
          duties: [
            "Track what health systems and payers fund and hire for, including CMS-0057-F prior authorization and interoperability rules, EHR platform cycles, ambient documentation and Joint Commission Accreditation 360",
            "Capture sourced findings, with selected findings cleared by Atlas for publication; contributing author on Atlas Project Operations research",
          ],
        },
        {
          heading: "Portfolio development",
          duties: [
            "Delivered the portfolio's initial assessment to Atlas leadership, recommending healthcare projects backed by cited market and employer evidence; Atlas approved one recommendation for development",
            "Completed the first quarterly portfolio review for Atlas leadership: market developments, coverage gaps and project recommendations",
          ],
        },
        {
          heading: "Practitioner support",
          duties: [
            "Serve as domain lead for project managers in the portfolio: answer healthcare delivery questions, review project drafts for clinical and operational realism, and report where work is stalling",
          ],
        },
        {
          heading: "Workshops & industry relationships",
          duties: [
            "Design and run live sessions on patient portal launches, EHR migrations and turning regulatory deadlines into delivery programs; host healthcare practitioners as guest speakers",
            "Build relationships across health systems, payers, EHR and revenue cycle vendors and health IT consultancies to bring practitioner input and hiring intelligence into the portfolio",
          ],
        },
      ],
      skills: "Healthcare IT · EHR · Revenue Cycle Management · Value-Based Care · Market Research · Portfolio Management · Stakeholder Engagement · Project Management",
    },

    /* ---------------------------------------------------------------
       ATLAS PROJECT OPS: PREVIOUS ROLE (Project Coordinator, Volunteer)
       The end month is still needed. Until you add it, the dates stay
       hidden on the public site.
       --------------------------------------------------------------- */
    {
      publish: true,
      label: "Previous role",
      role: "Project Coordinator (Volunteer)",
      org: "Atlas Project Operations",
      dates: "August 2025 – [Add end month and year]",
      meta: "Remote",
      summary:
        "Coordination role in Atlas Project Operations' simulation-based live PMO before I became Portfolio Lead.",
      duties: [
        "Coordinated documentation and phase-gate deliverables for project managers running concurrent simulated workstreams",
        "Guided members through charters, RAID logs and stakeholder registers ahead of gate reviews",
        "Acted as the point of contact between members and project leads to keep coordination standards consistent",
      ],
      verify: "Dates and duties come from your W360_REDO resume. Add the month this role ended.",
    },

    /* ---------------------------------------------------------------
       PERSCHOLAS TRAINING
       --------------------------------------------------------------- */
    {
      publish: true,
      label: "Training · In progress",
      role: "AI-Enabled Healthcare IT Technician",
      org: "Per Scholas",
      dates: "November 30, 2026 – March 26, 2027 (expected)",
      meta: "",
      summary:
        "Technical training in IT support for healthcare settings: computer hardware, operating systems, networking and troubleshooting, with hands-on labs on campus. Certificates earned along the way are listed under Credentials.",
    },
  ],

  /* ---------------------------------------------------------------
     EARLIER EXPERIENCE   (short entries, from your W360_REDO resume)
     Set publish: false on any entry you'd rather not show.
     --------------------------------------------------------------- */
  earlierExperience: [
    {
      publish: true,
      role: "Research Assistant",
      org: "University of Michigan School of Social Work",
      dates: "July 2023 – June 2025",
      summary:
        "Kept research documentation organized for the African-Centered Social Work Program and the Center for Equitable Family and Community Well-Being, conducted stakeholder interviews, and coordinated with program stakeholders to keep tasks on schedule.",
    },
    {
      publish: true,
      role: "MSW Field Placement, DEI Office (now Flourish Office)",
      org: "University of Michigan School of Social Work",
      dates: "July 2023 – June 2025",
      summary:
        "Coordinated student leadership and program initiatives from planning through execution, including meetings, events and status documentation.",
    },
    {
      publish: true,
      role: "Direct Support Staff",
      org: "Ark Regional Services, Laramie, WY",
      dates: "April 2018 – May 2023",
      summary:
        "Supported people with disabilities through individualized plans, kept accurate daily documentation to agency and compliance standards, and coordinated handoffs across shifts.",
    },
    {
      publish: true,
      role: "Overnight Stock Associate",
      org: "Walmart Inc., Laramie, WY",
      dates: "January 2014 – March 2018",
      summary:
        "Prioritized freight across five departments to meet nightly deadlines and trained new associates on stocking procedures.",
    },
  ],


  /* ===================================================================
     SELECTED WORK (CASE STUDIES)
     ===================================================================
     Each card shows a short summary now. When a full case study is
     written, its page link goes in  link: "" .
     result = your individual result, in the exact wording of the source.
     status = the small line at the bottom of the card.
     =================================================================== */
  caseStudies: [
    {
      publish: true,
      type: "Portfolio Leadership",
      title: "Building the Healthcare Technology Portfolio",
      program: "Atlas Project Operations",
      role: "Portfolio Lead",
      summary:
        "The first assessment of Atlas's healthcare technology portfolio, delivered to Atlas leadership with project recommendations backed by cited market and employer evidence. Atlas approved one recommendation for development.",
      results: [],
      disclaimer: "",
      status: "Full case study in progress",
      link: "",
    },
    {
      publish: true,
      type: "Simulation",
      title: "Atlassian Cloud Migration Programme",
      program: "The Gauntlet · Live PMO simulation, The Eddie System",
      role: "Project Manager (simulation)",
      summary: "A 27-day competitive simulation of an Atlassian Cloud migration.",
      results: [
        ["Individual composite score", "96.7"],
        ["Individual ranking", "1st of 7"],
      ],
      disclaimer: "Scenario based on Booking.com. Independent simulation, not affiliated with or endorsed by Booking.com.",
      status: "Full case study in progress",
      link: "",
    },
    {
      publish: true,
      type: "Simulation",
      title: "Agentic Invoice Processing Rollout",
      program: "The Standoff · Agentic AP Edition · Live PMO simulation, The Eddie System",
      role: "IT Project Manager (simulation)",
      summary: "A 27-day competitive simulation of an agentic AI rollout for accounts payable invoice processing.",
      results: [
        ["Individual composite score", "94.5"],
        ["Individual ranking", "2nd of 15 (2nd-place prize)"],
      ],
      disclaimer: "Scenario based on Maersk. Independent simulation, not affiliated with or endorsed by A.P. Moller - Maersk.",
      status: "Full case study in progress",
      link: "",
    },
    {
      publish: true,
      type: "Simulation",
      title: "SharePoint Server 2013 Decommissioning",
      program: "Simulation, The Eddie System",
      role: "Project Manager (simulation)",
      summary: "A 27-day competitive simulation of a large-scale IT decommissioning.",
      results: [
        ["Individual final score", "99.1/100"],
        ["Individual ranking", "3rd of 19+"],
      ],
      disclaimer: "",
      status: "Full case study in progress",
      link: "",
    },

    /* ---------- Hidden drafts (kept for later; not on the public site) ---------- */
    {
      publish: false,
      type: "Simulation",
      title: "Retail Analytics Dashboard",
      program: "[Add program or simulation source]",
      role: "Project Manager (simulation)",
      summary: "[Add project details]",
      results: [],
      disclaimer: "[Add disclaimer if based on a real company]",
      status: "Hidden until details are confirmed",
      link: "",
    },
    {
      publish: false,
      type: "Simulation",
      title: "ERP Implementation Simulation",
      program: "[Add program or simulation source]",
      role: "[Add your role]",
      summary: "[Add project details once the name discrepancy is resolved]",
      results: [],
      disclaimer: "[Add disclaimer if based on a real company]",
      status: "Hidden until details are confirmed",
      link: "",
    },
  ],


  /* ===================================================================
     TECHNICAL LABS
     ===================================================================
     HOW TO ADD A NEW LAB
       1. Copy the whole LAB TEMPLATE block below, from { to },
       2. Paste it directly under the template.
       3. Fill in the fields. Leave any optional field as it is.
       4. Change publish: false to publish: true when the lab is
          complete and approved to show.

     FIELDS
       title         name of the lab                       (required)
       categories    one or more, copied exactly from this list:
                       "IT Support and Troubleshooting"
                       "Computer Hardware and Components"
                       "Operating Systems"
                       "Networking"
                       "Healthcare IT"
                       "Artificial Intelligence and Healthcare Technology"
                       "Cybersecurity"
                       "Other Technical Labs"
       overview      what the exercise involved           (optional)
       skills        skills you actually applied          (optional)
       tools         equipment and software you used      (optional)
       completed     for example "January 2027"           (optional)
       learning      what you accomplished or learned     (optional)
       youtube       the full YouTube link, for example
                     "https://www.youtube.com/watch?v=VIDEO_ID"
                     or "https://youtu.be/VIDEO_ID"       (optional)
       videoApproved true only once you've confirmed the video can be
                     public and contains no private information
       resources     a link to screenshots or documents   (optional)
       featured      true = shown first, with a "Featured" label
       publish       true = visible on the public website

     Before publishing a video, check that no other students,
     instructors, passwords, account details, private screens or
     restricted classroom materials are visible or audible.
     =================================================================== */
  labs: [

    // ---------- LAB TEMPLATE (stays hidden; copy it to add a lab) ----------
    {
      publish: false,
      featured: false,
      title: "[Add lab title]",
      categories: ["[Add skill category]"],
      overview: "[Add a short overview of the lab]",
      skills: "[Add skills demonstrated]",
      tools: "[Add tools and technologies used]",
      completed: "[Add completion date]",
      learning: "[Add key learning or outcome]",
      youtube: "[Add YouTube link]",
      videoApproved: false,
      resources: "[Add link to screenshots or documents]",
    },
    // ---------- Paste new labs below this line ----------

  ],


  /* ===================================================================
     AI PROJECTS
     ===================================================================
     status: "Completed" | "In progress" | "Proposed"
     basis  (review mode only) says what the card is based on.
     Proposed projects stay publish: false.
     =================================================================== */
  aiProjects: [

    /* ---------------------------------------------------------------
       INTERVIEW READINESS WORKSHOP SERIES
       Update each part's status and date as it is delivered.
       Part status options: "Delivered" | "Planned"
       When all three parts are delivered, change status to "Completed".
       --------------------------------------------------------------- */
    {
      publish: true,
      status: "In progress",
      title: "Interview Readiness Workshop Series",
      category: "AI-supported educational resources",
      purpose:
        "A three-part workshop series that prepares community members for job interviews.",
      parts: [
        { name: "Part One",   status: "Delivered", date: "December 2026" },
        { name: "Part Two",   status: "Planned",   date: "[Add date]" },
        { name: "Part Three", status: "Planned",   date: "[Add date]" },
      ],
      tools: "Gamma · [Add any other AI tools you used, e.g. ChatGPT or Claude]",
      workflow: "[Add the steps you used to build the workshop with AI]",
      contribution:
        "Developing educational materials, organizing workshop content, preparing presentations and facilitating learning. Lead presenter for Part One.",
      outcome: "[Add outcome once the series is complete]",
      basis: "Based on work you have described. Earlier you mentioned Part Two was scheduled for January 20, 2027. Add that date if it still applies, and confirm which AI tools you used.",
    },

    /* ---------------------------------------------------------------
       AI-ASSISTED PORTFOLIO DEVELOPMENT
       --------------------------------------------------------------- */
    {
      publish: true,
      status: "In progress",
      title: "AI-Assisted Portfolio Development",
      category: "AI-assisted workflows & quality control",
      purpose:
        "AI tools supported the planning, drafting, organization and development of this professional portfolio website.",
      tools: "Claude",
      workflow:
        "I set the requirements and approved a staged plan → AI drafted the website files → I reviewed every statement for accuracy → unverified content was flagged and corrected → I decide what is published",
      contribution:
        "I provided the professional direction, decisions, content review, corrections and final judgment. The AI did not create or manage the portfolio on its own.",
      outcome: "[Add outcome once the site is published]",
      basis: "Based on this portfolio redesign.",
    },

    /* ---------------------------------------------------------------
       PROPOSED (hidden): AI-ASSISTED PMO DOCUMENTATION TOOLKIT
       --------------------------------------------------------------- */
    {
      publish: false,
      status: "Proposed",
      title: "AI-Assisted PMO Documentation Toolkit",
      category: "AI-assisted PMO documentation",
      purpose:
        "A set of structured prompts and review steps for drafting PMO documents such as project charters, RAID logs and status reports, with human review before anything is used.",
      tools: "[Add project details]",
      workflow: "[Add project details]",
      contribution: "[Add project details]",
      outcome: "[Add project details]",
      basis: "Proposed project, not completed work. Keep it hidden until you start it.",
    },
  ],


  /* ===================================================================
     ABOUT ME
     ===================================================================
     Each line in quotation marks is one paragraph.
     The approach paragraph stays hidden until you write it.
     =================================================================== */
  aboutBefore: [
    "My path into project management started in social work. I earned a BSW from the University of Wyoming and an MSW from the University of Michigan, where my training focused on macro practice: how programs, organizations and systems are designed and run.",
  ],

  aboutApproach: "[Add your personal project management approach]",

  aboutAfter: [
    "Today I lead the Healthcare Technology & Care Delivery portfolio at Atlas Project Operations, and I'm completing the AI-Enabled Healthcare IT Technician program at Per Scholas. Healthcare technology is where my interests meet: systems that only work when the people using them are supported.",
  ],


  /* ===================================================================
     CERTIFICATIONS
     ===================================================================
     HOW TO ADD A CERTIFICATE OR BADGE
       1. Find the CREDENTIAL TEMPLATE at the bottom of this list.
       2. Copy it, paste it above the template, and fill it in.
       3. Change publish: false to publish: true.

     category: copy exactly one of these:
       "Project Management & Agile"
       "IT Support & Technical"
       "Artificial Intelligence"
       "Cybersecurity"
       "Digital Badges & Learning Achievements"

     kind: the type of credential, shown as a small label:
       "Professional certification"   exam-based (e.g. PMP)
       "Course certificate"           completion of a course or program
       "Digital badge"                platform badge (Coursera, Cisco NetAcad)

     Optional:
       credentialId  only if printed on your certificate
       verifyUrl     full link starting with https://
       file          a certificate image or PDF uploaded to
                     assets/certificates/ , for example
                     "assets/certificates/google-it-support.pdf"
       image         a badge image uploaded to assets/badges/ , for
                     example "assets/badges/netacad-it-essentials.png"
     =================================================================== */
  credentials: [

    // ---------- PROJECT MANAGEMENT & AGILE ----------
    {
      publish: true,
      category: "Project Management & Agile",
      kind: "Professional certification",
      name: "Project Management Professional (PMP)",
      issuer: "Project Management Institute (PMI)",
      date: "[Add date earned]",
      credentialId: "[Add credential ID, if you want it shown]",
      verifyUrl: "[Add verification URL, if available]",
      file: "",
    },
    {
      publish: true,
      category: "Project Management & Agile",
      kind: "Professional certification",
      // Title, issuer, dates and ID match the certificate (SCRUMstudy, ID 1159130)
      name: "Scrum Master Certified (SMC®)",
      issuer: "SCRUMstudy (VMEdu, Inc.)",
      date: "April 2026 · Valid through April 2029",
      credentialId: "1159130",       // delete the number (keep the quotes) to hide it
      verifyUrl: "[Add verification URL, if available]",
      file: "",
      verify: "Matches your certificate: SCRUMstudy (VMEdu, Inc.), granted April 17, 2026, expires April 17, 2029, ID 1159130. Add a verification link if SCRUMstudy provides one.",
    },
    {
      publish: true,
      category: "Project Management & Agile",
      kind: "Professional certification",
      name: "Asana Workflow Specialist",
      issuer: "Asana",
      date: "[Add date earned]",
      credentialId: "",
      verifyUrl: "[Add verification URL, if available]",
      file: "",
    },
    {
      publish: false,
      category: "Project Management & Agile",
      kind: "Course certificate",
      name: "Google Project Management Certificate",
      issuer: "Google, via Coursera",
      date: "[Add date earned]",
      credentialId: "",
      verifyUrl: "[Add verification URL, if available]",
      file: "",
      verify: "Listed on your W360_REDO resume but not confirmed here. Change publish to true if you have earned it.",
    },

    // ---------- IT SUPPORT & TECHNICAL ----------
    {
      publish: true,
      category: "IT Support & Technical",
      kind: "Course certificate",
      name: "Google IT Support Professional Certificate",
      issuer: "Google, via Coursera",
      date: "December 2026",
      credentialId: "",
      verifyUrl: "[Add verification URL, if available]",
      file: "",
    },

    // ---------- ARTIFICIAL INTELLIGENCE ----------
    // (Add AI certificates here: Per Scholas, Coursera or other verified platforms)

    // ---------- CYBERSECURITY ----------
    // (Add cybersecurity certificates here: Per Scholas, Cisco Networking Academy, etc.)

    // ---------- DIGITAL BADGES ----------
    // (Add Coursera badges, Cisco NetAcad badges and other verified badges here)

    // ---------- CREDENTIAL TEMPLATE (stays hidden; copy it to add one) ----------
    {
      publish: false,
      category: "Digital Badges & Learning Achievements",
      kind: "Digital badge",
      name: "[Add credential or badge name]",
      issuer: "[Add issuing organization, e.g. Cisco Networking Academy]",
      date: "[Add date earned]",
      credentialId: "",
      verifyUrl: "[Add verification URL, if available]",
      file: "",
      image: "",
    },
  ],

  // Category order on the page (you don't need to change this)
  credentialCategories: [
    { name: "Project Management & Agile",            label: "Project Management & Agile Certifications" },
    { name: "IT Support & Technical",                label: "IT Support & Technical Certifications" },
    { name: "Artificial Intelligence",               label: "Artificial Intelligence Certifications" },
    { name: "Cybersecurity",                         label: "Cybersecurity Certifications" },
    { name: "Digital Badges & Learning Achievements", label: "Digital Badges & Learning Achievements" },
  ],


  /* ===================================================================
     EDUCATION
     =================================================================== */
  education: [
    { degree: "Master of Social Work (MSW)", school: "University of Michigan" },
    { degree: "Bachelor of Social Work (BSW)", school: "University of Wyoming" },
  ],

  // IN PROGRESS & UPCOMING: goals only, not earned credentials
  upcoming: [
    { name: "AI-Enabled Healthcare IT Technician", note: "Per Scholas · in progress, through March 26, 2027" },
    { name: "CompTIA A+", note: "Exam planned after completing Per Scholas training" },
    { name: "Cybersecurity coursework", note: "Planned for 2027" },
  ],
};
