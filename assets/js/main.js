/* =============================================================
   Francisca Akambasi | Portfolio behavior
   -------------------------------------------------------------
   You normally won't need to edit this file.
   Your text and lists live in assets/js/content.js.
   ============================================================= */

(function () {
  "use strict";

  // Open the site with ?review at the end of the address
  // (for example  .../FranciscaAkambasi_Portfolio/?review )
  // to see placeholders, hidden cards and yellow "verify" notes.
  var REVIEW_MODE = new URLSearchParams(window.location.search).has("review");

  /* ---------- Text helpers ---------- */

  // Make text safe to display.
  function esc(text) {
    var div = document.createElement("div");
    div.textContent = text == null ? "" : String(text);
    return div.innerHTML;
  }

  var PLACEHOLDER = /\[Add[^\]]*\]/g;

  // Prepare text for display.
  // Public site: [Add ...] placeholders are removed.
  // Review mode: they are kept and highlighted.
  // Returns "" when nothing real is left to show.
  function fmt(text) {
    if (text == null) return "";
    text = String(text);
    if (REVIEW_MODE) {
      return esc(text).replace(/\[Add[^\]]*\]/g, function (m) {
        return '<mark class="placeholder">' + m + "</mark>";
      });
    }
    var cleaned = text
      .replace(/\s*·\s*\[Add[^\]]*\]/g, "")   // "Gamma · [Add ...]" -> "Gamma"
      .replace(PLACEHOLDER, "")
      .replace(/[\s–—·-]+$/, "")             // "August 2025 – " -> "August 2025"
      .trim();
    return esc(cleaned);
  }

  function isPlaceholder(text) {
    return !text || String(text).replace(PLACEHOLDER, "").trim() === "";
  }

  function note(text) {
    return REVIEW_MODE && text
      ? '<p class="review-note"><strong>Verify:</strong> ' + esc(text) + "</p>"
      : "";
  }

  function isPublished(item) {
    return item.publish !== false || REVIEW_MODE;
  }

  function hiddenFlag(item) {
    return REVIEW_MODE && item.publish === false
      ? '<p class="hidden-flag">Hidden on the public site (publish: false)</p>'
      : "";
  }

  function list(items, className) {
    var html = (items || [])
      .map(fmt)
      .filter(function (t) { return t; })
      .map(function (t) { return "<li>" + t + "</li>"; })
      .join("");
    return html ? '<ul class="' + className + '">' + html + "</ul>" : "";
  }

  // Label/value pairs (used for project details and AI cards)
  function detailList(pairs) {
    var rows = pairs
      .map(function (p) {
        var value = fmt(p[1]);
        return value ? "<div><dt>" + esc(p[0]) + "</dt><dd>" + value + "</dd></div>" : "";
      })
      .join("");
    return rows ? '<dl class="detail-list">' + rows + "</dl>" : "";
  }

  /* ---------- Review mode banner and in-page notes ---------- */
  function setupReviewMode() {
    if (!REVIEW_MODE) return;
    document.body.classList.add("review-mode");
    var banner = document.createElement("div");
    banner.className = "review-banner";
    banner.setAttribute("role", "status");
    banner.innerHTML =
      "<strong>Review mode.</strong> Highlighted placeholders, hidden cards and yellow notes are visible only " +
      "to you. Remove <code>?review</code> from the address to see the public version.";
    document.body.insertBefore(banner, document.body.firstChild);

    document.querySelectorAll("[data-verify]").forEach(function (el) {
      el.insertAdjacentHTML("afterend", note(el.getAttribute("data-verify")));
    });
  }

  /* ---------- Resume links (hero button and Contact) ---------- */
  function setupResume() {
    var ready = PORTFOLIO.resumeFile && !isPlaceholder(PORTFOLIO.resumeFile);
    document.querySelectorAll("[data-resume]").forEach(function (el) {
      if (ready) {
        el.href = PORTFOLIO.resumeFile;
        el.textContent = el.classList.contains("btn") ? "Download resume" : "Download PDF";
        el.setAttribute("download", "");
        el.removeAttribute("aria-disabled");
        el.hidden = false;
      } else {
        // Placeholder: goes nowhere, so it can never open a missing file.
        el.addEventListener("click", function (e) { e.preventDefault(); });
      }
    });
  }

  /* ---------- Hero introduction ---------- */
  function renderIntro() {
    var el = document.getElementById("hero-intro");
    if (!el || !PORTFOLIO.heroIntro) return;
    var html = PORTFOLIO.heroIntro
      .map(fmt)
      .filter(function (t) { return t; })
      .map(function (t) { return "<p>" + t + "</p>"; })
      .join("");
    if (html) el.innerHTML = html;
  }

  // Headed groups of duties (used by the Atlas Portfolio Lead card)
  function groupsHtml(groups) {
    if (!groups || !groups.length) return "";
    var html = groups.map(function (g) {
      var items = list(g.duties, "work-highlights");
      return items ? '<div class="duty-group"><h4>' + fmt(g.heading) + "</h4>" + items + "</div>" : "";
    }).join("");
    return html ? '<div class="duty-groups">' + html + "</div>" : "";
  }

  /* ---------- Achievement strip ---------- */
  function renderAchievements() {
    var list = document.getElementById("achievement-list");
    if (!list) return;
    var items = (PORTFOLIO.achievements || []).filter(function (a) {
      return REVIEW_MODE || (a.publish === true && !isPlaceholder(a.value) && !isPlaceholder(a.label));
    });
    list.innerHTML = items.map(function (a) {
      var inner =
        '<span class="ach-value">' + fmt(a.value).replace("®", '<span class="reg">®</span>') + "</span>" +
        '<span class="ach-label">' + fmt(a.label) + "</span>" +
        (fmt(a.detail) ? '<span class="ach-detail">' + fmt(a.detail) + "</span>" : "");
      var link = a.link && !isPlaceholder(a.link) ? a.link : "";
      return (
        '<li class="ach-item' + (a.style === "title" ? " is-title" : "") + (a.publish === false ? " is-unpublished" : "") + '">' +
          (REVIEW_MODE && a.publish === false ? '<span class="hidden-flag">Hidden (publish: false)</span>' : "") +
          (link ? '<a class="ach-link" href="' + esc(link) + '">' + inner + "</a>" : inner) +
        "</li>"
      );
    }).join("");
    list.closest(".achievements").hidden = !items.length;
  }

  /* ---------- Roles I'm pursuing ---------- */
  function renderOpenTo() {
    document.querySelectorAll("[data-open-to]").forEach(function (el) {
      var text = fmt(PORTFOLIO.openTo);
      if (text) { el.innerHTML = text; } else { el.closest("[data-open-to-block]").hidden = true; }
    });
  }

  // A date range with a missing part stays hidden on the public site
  function datesText(d) {
    return (!REVIEW_MODE && /\[Add/.test(d || "")) ? "" : fmt(d);
  }

  /* ---------- Experience ---------- */
  function renderExperience() {
    var box = document.getElementById("experience-list");
    if (box) {
      box.innerHTML = PORTFOLIO.experience.filter(isPublished).map(function (x) {
        var dates = datesText(x.dates);
        var meta = fmt(x.meta);
        return (
          '<article class="xp-item fade-in' + (x.publish === false ? " is-unpublished" : "") + '">' +
            '<div class="xp-when">' +
              (x.label ? '<span class="work-type">' + esc(x.label) + "</span>" : "") +
              (dates ? '<p class="xp-dates">' + dates + "</p>" : "") +
              (meta ? '<p class="xp-meta">' + meta + "</p>" : "") +
            "</div>" +
            '<div class="xp-body">' +
              hiddenFlag(x) +
              "<h3>" + fmt(x.role) + "</h3>" +
              '<p class="xp-org">' + fmt(x.org) + "</p>" +
              (fmt(x.summary) ? '<p class="work-summary">' + fmt(x.summary) + "</p>" : "") +
              groupsHtml(x.groups) +
              list(x.duties, "work-highlights") +
              (x.skills && fmt(x.skills) ? '<p class="work-skills"><span>Skills</span>' + fmt(x.skills) + "</p>" : "") +
              note(x.verify) +
            "</div>" +
          "</article>"
        );
      }).join("");
    }

    var early = document.getElementById("earlier-list");
    if (early) {
      var items = (PORTFOLIO.earlierExperience || []).filter(isPublished);
      early.innerHTML = items.map(function (x) {
        return (
          '<li class="' + (x.publish === false ? "is-unpublished" : "") + '">' +
            hiddenFlag(x) +
            '<div class="early-head"><strong>' + fmt(x.role) + "</strong>" +
            '<span class="xp-dates">' + datesText(x.dates) + "</span></div>" +
            '<p class="xp-org">' + fmt(x.org) + "</p>" +
            (fmt(x.summary) ? "<p>" + fmt(x.summary) + "</p>" : "") +
          "</li>"
        );
      }).join("");
      var wrap = document.getElementById("earlier-block");
      if (wrap) wrap.hidden = !items.length;
    }
  }

  /* ---------- Selected work: case-study cards ---------- */
  function renderWork() {
    var grid = document.getElementById("work-grid");
    if (!grid) return;

    grid.innerHTML = PORTFOLIO.caseStudies.filter(isPublished).map(function (c) {
      var results = (c.results || [])
        .filter(function (r) { return fmt(r[1]); })
        .map(function (r) { return "<div><dt>" + esc(r[0]) + "</dt><dd>" + fmt(r[1]) + "</dd></div>"; })
        .join("");
      var footer = c.link && !isPlaceholder(c.link)
        ? '<a href="' + esc(c.link) + '">Read the case study<span class="visually-hidden">: ' + esc(c.title) + "</span> →</a>"
        : "<span>" + fmt(c.status) + "</span>";
      return (
        '<article class="work-card case-card fade-in' + (c.publish === false ? " is-unpublished" : "") + '">' +
          hiddenFlag(c) +
          '<div class="work-card-top">' +
            '<span class="work-type">' + esc(c.type) + "</span>" +
          "</div>" +
          "<h3>" + esc(c.title) + "</h3>" +
          (fmt(c.program) ? '<p class="work-dates">' + fmt(c.program) + "</p>" : "") +
          (fmt(c.role) ? '<p class="work-role">' + fmt(c.role) + "</p>" : "") +
          (fmt(c.summary) ? '<p class="work-summary">' + fmt(c.summary) + "</p>" : "") +
          (results ? '<dl class="result-list">' + results + "</dl>" : "") +
          (c.disclaimer && !isPlaceholder(c.disclaimer) ? '<p class="work-disclaimer">' + esc(c.disclaimer) + "</p>" : "") +
          (REVIEW_MODE && c.disclaimer && isPlaceholder(c.disclaimer) ? '<p class="approval-line">' + fmt(c.disclaimer) + "</p>" : "") +
          '<div class="work-footer">' + footer + "</div>" +
        "</article>"
      );
    }).join("");
  }

  // Workshop series parts, each with its own status
  function partsHtml(parts) {
    if (!parts || !parts.length) return "";
    return '<ol class="parts-list" aria-label="Series progress">' + parts.map(function (part) {
      var done = String(part.status).toLowerCase() === "delivered";
      var date = fmt(part.date);
      return '<li class="' + (done ? "is-done" : "is-planned") + '">' +
        '<span class="part-name">' + esc(part.name) + "</span>" +
        '<span class="part-status">' + esc(part.status) + (date ? " · " + date : "") + "</span></li>";
    }).join("") + "</ol>";
  }

  /* ---------- AI project cards ---------- */
  function renderAI() {
    var grid = document.getElementById("ai-grid");
    if (!grid) return;
    var items = PORTFOLIO.aiProjects.filter(isPublished);

    grid.innerHTML = items.map(function (p) {
      var statusClass = "status-" + p.status.toLowerCase().replace(/\s+/g, "-");
      return (
        '<article class="work-card ai-card fade-in' + (p.publish === false ? " is-unpublished" : "") + '">' +
          hiddenFlag(p) +
          '<div class="work-card-top">' +
            '<span class="status-badge ' + statusClass + '">' + esc(p.status) + "</span>" +
            '<span class="work-area">' + esc(p.category) + "</span>" +
          "</div>" +
          "<h3>" + esc(p.title) + "</h3>" +
          (p.purpose && fmt(p.purpose) ? '<p class="work-summary ai-purpose">' + fmt(p.purpose) + "</p>" : "") +
          partsHtml(p.parts) +
          detailList([
            ["Tools used", p.tools],
            ["Workflow", p.workflow],
            ["My contribution", p.contribution],
            ["Outcome", p.outcome],
          ]) +
          (REVIEW_MODE && p.basis ? '<p class="review-note"><strong>Basis:</strong> ' + esc(p.basis) + "</p>" : "") +
        "</article>"
      );
    }).join("");
  }

  /* ---------- About ---------- */
  function renderAbout() {
    var box = document.getElementById("about-text");
    if (!box) return;
    var paras = [].concat(
      PORTFOLIO.aboutBefore || [],
      [PORTFOLIO.aboutApproach],
      PORTFOLIO.aboutAfter || []
    );
    box.innerHTML = paras
      .map(function (t) {
        var html = fmt(t);
        return html ? "<p>" + html + "</p>" : "";
      })
      .join("");
  }

  /* ---------- Technical labs ---------- */

  // Turn any YouTube link into its 11-character video ID (or "" if not valid).
  function youtubeId(url) {
    if (!url || isPlaceholder(url)) return "";
    var m = String(url).match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/);
    return m ? m[1] : "";
  }

  function isValidLink(url) {
    return url && !isPlaceholder(url) && /^https?:\/\//i.test(url);
  }

  function labIsReady(lab) {
    return lab.publish === true && !isPlaceholder(lab.title);
  }

  function videoHtml(lab) {
    var id = youtubeId(lab.youtube);
    var showVideo = id && (lab.videoApproved === true || REVIEW_MODE);
    if (!showVideo) {
      return REVIEW_MODE && lab.youtube ? '<p class="approval-line">Video: ' + fmt(lab.youtube) + "</p>" : "";
    }
    var watchUrl = "https://www.youtube.com/watch?v=" + id;
    return (
      '<div class="lab-video">' +
        '<button type="button" class="video-thumb" data-video-id="' + id + '" aria-label="Play video: ' + esc(lab.title) + '">' +
          '<img src="https://i.ytimg.com/vi/' + id + '/hqdefault.jpg" alt="" loading="lazy" onerror="this.remove()" />' +
          '<span class="play-icon" aria-hidden="true"></span>' +
        "</button>" +
        '<a class="video-link" href="' + watchUrl + '" target="_blank" rel="noopener noreferrer">Watch on YouTube<span class="visually-hidden"> (opens in a new tab)</span> →</a>' +
        (REVIEW_MODE && lab.videoApproved !== true ? '<p class="approval-line">Video not approved yet (videoApproved: false). Hidden on the public site.</p>' : "") +
      "</div>"
    );
  }

  function renderLabs() {
    var grid = document.getElementById("labs-grid");
    var filterBox = document.getElementById("labs-filters");
    if (!grid) return;

    var labs = (PORTFOLIO.labs || []).filter(function (lab) {
      return REVIEW_MODE || labIsReady(lab);
    });

    // Featured labs first
    labs.sort(function (a, b) { return (b.featured === true) - (a.featured === true); });

    if (!labs.length) {
      grid.innerHTML = '<div class="labs-empty"><p>Lab demonstrations will be added here as I complete hands-on exercises in my Per Scholas training.</p></div>';
      if (filterBox) filterBox.hidden = true;
      return;
    }

    grid.innerHTML = labs.map(function (lab) {
      var cats = (lab.categories || []).map(fmt).filter(Boolean);
      var catData = (lab.categories || []).filter(function (c) { return !isPlaceholder(c); }).join("|");
      var resources = isValidLink(lab.resources)
        ? '<a href="' + esc(lab.resources) + '" target="_blank" rel="noopener noreferrer">Additional resources<span class="visually-hidden"> (opens in a new tab)</span> →</a>'
        : (REVIEW_MODE && lab.resources ? "<span>" + fmt(lab.resources) + "</span>" : "");
      var unpublished = !labIsReady(lab);

      return (
        '<article class="work-card lab-card fade-in' + (unpublished ? " is-unpublished" : "") + '" data-categories="' + esc(catData) + '">' +
          (REVIEW_MODE && unpublished ? '<p class="hidden-flag">Hidden on the public site (publish: false)</p>' : "") +
          '<div class="work-card-top">' +
            '<span class="work-type">Practical lab</span>' +
            (lab.featured ? '<span class="status-badge status-completed">Featured</span>' : "") +
          "</div>" +
          videoHtml(lab) +
          "<h3>" + fmt(lab.title) + "</h3>" +
          (cats.length ? '<p class="lab-cats">' + cats.join(" · ") + "</p>" : "") +
          (fmt(lab.overview) ? '<p class="work-summary">' + fmt(lab.overview) + "</p>" : "") +
          detailList([
            ["Skills demonstrated", lab.skills],
            ["Tools & technologies", lab.tools],
            ["Completed", lab.completed],
            ["Key learning", lab.learning],
          ]) +
          (resources ? '<div class="work-footer">' + resources + "</div>" : "") +
        "</article>"
      );
    }).join("");

    // Category filter buttons, built only from categories actually in use
    if (!filterBox) return;
    var used = [];
    labs.forEach(function (lab) {
      (lab.categories || []).forEach(function (c) {
        if (!isPlaceholder(c) && used.indexOf(c) === -1) used.push(c);
      });
    });
    if (used.length < 2) { filterBox.hidden = true; return; }
    filterBox.hidden = false;
    filterBox.innerHTML = ["All"].concat(used).map(function (c, i) {
      return '<button type="button" class="filter-btn' + (i === 0 ? " is-active" : "") + '" data-filter="' + esc(c) + '" aria-pressed="' + (i === 0) + '">' + esc(c) + "</button>";
    }).join("");
    filterBox.addEventListener("click", function (e) {
      var btn = e.target.closest(".filter-btn");
      if (!btn) return;
      var f = btn.getAttribute("data-filter");
      filterBox.querySelectorAll(".filter-btn").forEach(function (b) {
        var on = b === btn;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-pressed", on);
      });
      grid.querySelectorAll(".lab-card").forEach(function (card) {
        var cats = (card.getAttribute("data-categories") || "").split("|");
        card.hidden = !(f === "All" || cats.indexOf(f) !== -1);
      });
    });
  }

  // Click-to-play: the YouTube player only loads when a visitor presses play.
  function setupVideoPlayers() {
    document.addEventListener("click", function (e) {
      var thumb = e.target.closest(".video-thumb");
      if (!thumb) return;
      var id = thumb.getAttribute("data-video-id");
      var frame = document.createElement("iframe");
      frame.src = "https://www.youtube-nocookie.com/embed/" + id + "?autoplay=1&rel=0";
      frame.title = thumb.getAttribute("aria-label").replace("Play video: ", "Video: ");
      frame.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
      frame.allowFullscreen = true;
      frame.className = "video-frame";
      thumb.replaceWith(frame);
    });
  }

  /* ---------- Credentials, by category ---------- */
  function credentialIsReady(c) {
    return c.publish !== false && !isPlaceholder(c.name);
  }

  function renderCredentials() {
    var box = document.getElementById("cred-groups");
    if (!box) return;

    var creds = PORTFOLIO.credentials.filter(function (c) { return REVIEW_MODE || credentialIsReady(c); });

    box.innerHTML = PORTFOLIO.credentialCategories.map(function (cat) {
      var items = creds.filter(function (c) { return c.category === cat.name; });
      if (!items.length) {
        return REVIEW_MODE
          ? '<div class="cred-group"><h4 class="cred-group-title">' + esc(cat.label) + '</h4><p class="cred-empty">Nothing added yet. Only shown in review mode.</p></div>'
          : "";
      }
      var isBadges = cat.name.indexOf("Badges") === 0;
      return (
        '<div class="cred-group fade-in">' +
          '<h4 class="cred-group-title">' + esc(cat.label) + "</h4>" +
          '<ul class="cred-list' + (isBadges ? " badge-list" : "") + '">' +
          items.map(function (c) {
            var links = [];
            if (isValidLink(c.verifyUrl)) {
              links.push('<a href="' + esc(c.verifyUrl) + '" target="_blank" rel="noopener noreferrer">Verify<span class="visually-hidden"> ' + esc(c.name) + " (opens in a new tab)</span></a>");
            } else if (REVIEW_MODE && c.verifyUrl) {
              links.push("<span>" + fmt(c.verifyUrl) + "</span>");
            }
            if (c.file && !isPlaceholder(c.file)) {
              links.push('<a href="' + esc(c.file) + '" target="_blank" rel="noopener noreferrer">View certificate<span class="visually-hidden"> for ' + esc(c.name) + " (opens in a new tab)</span></a>");
            }
            var img = c.image && !isPlaceholder(c.image)
              ? '<img class="cred-image" src="' + esc(c.image) + '" alt="' + esc(c.name) + ' badge" loading="lazy" />'
              : "";
            var id = fmt(c.credentialId);
            var unpublished = !credentialIsReady(c);
            return (
              '<li class="cred-item' + (unpublished ? " is-unpublished" : "") + '">' +
                img +
                '<div class="cred-body">' +
                  (REVIEW_MODE && unpublished ? '<p class="hidden-flag">Hidden (publish: false)</p>' : "") +
                  (c.kind ? '<p class="cred-kind">' + esc(c.kind) + "</p>" : "") +
                  '<p class="cred-name">' + fmt(c.name) + "</p>" +
                  '<p class="cred-issuer">' + fmt(c.issuer) + (id ? " · ID " + id : "") + "</p>" +
                  note(c.verify) +
                "</div>" +
                '<div class="cred-meta">' + fmt(c.date) + links.join("") + "</div>" +
              "</li>"
            );
          }).join("") +
          "</ul></div>"
      );
    }).join("");
  }

  function renderSimpleLists() {
    var edu = document.getElementById("education-list");
    if (edu) {
      edu.innerHTML = PORTFOLIO.education.map(function (e) {
        return "<li><strong>" + esc(e.degree) + "</strong><span>" + esc(e.school) + "</span></li>";
      }).join("");
    }
    var up = document.getElementById("upcoming-list");
    if (up) {
      up.innerHTML = PORTFOLIO.upcoming.map(function (u) {
        return "<li><strong>" + esc(u.name) + "</strong><span>" + esc(u.note) + "</span></li>";
      }).join("");
    }
  }

  /* ---------- Mobile menu ---------- */
  function setupMenu() {
    var toggle = document.querySelector(".menu-toggle");
    var nav = document.getElementById("site-nav");
    if (!toggle || !nav) return;

    function setOpen(open) {
      nav.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.querySelector(".menu-toggle-label").textContent = open ? "Close" : "Menu";
    }

    toggle.addEventListener("click", function () {
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () { setOpen(false); });
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) { setOpen(false); toggle.focus(); }
    });
  }

  /* ---------- Underline the menu link for the section on screen ---------- */
  function setupCurrentSection() {
    if (!("IntersectionObserver" in window)) return;
    var links = Array.prototype.slice.call(document.querySelectorAll(".site-nav a"));
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        links.forEach(function (l) {
          l.classList.toggle("is-current", l.getAttribute("href") === "#" + entry.target.id);
        });
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    links.forEach(function (l) {
      var section = document.querySelector(l.getAttribute("href"));
      if (section) observer.observe(section);
    });
  }

  /* ---------- Gentle fade-in as cards scroll into view ---------- */
  function setupFadeIn() {
    var items = document.querySelectorAll(".fade-in");
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) {
      items.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    items.forEach(function (el) { observer.observe(el); });
  }

  /* ---------- Start ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    if (typeof PORTFOLIO === "undefined") {
      console.error("content.js did not load. Check for a missing comma or quotation mark.");
      return;
    }
    setupReviewMode();
    setupResume();
    renderIntro();
    renderAchievements();
    renderOpenTo();
    renderExperience();
    renderWork();
    renderLabs();
    setupVideoPlayers();
    renderAI();
    renderAbout();
    renderCredentials();
    renderSimpleLists();
    setupMenu();
    setupCurrentSection();
    setupFadeIn();
    document.getElementById("year").textContent = new Date().getFullYear();
  });
})();
