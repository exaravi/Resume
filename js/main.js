/* ============================================================
   Naeem Ahmed — Data Galaxy Portfolio
   Main Interactions, Charts, Filters, Modal, Sphere & Motion
   ============================================================ */

(function () {
  "use strict";

  const prefersReducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const appState = {
    activeCategory: "all",
    searchQuery: "",
    selectedSkill: "",
    featuredOnly: false,
    expandedIds: new Set(),
    flippedIds: new Set(),
    animationsPaused: prefersReducedMotion,
    theme: "dark",
    charts: {},
    lastFocusedElement: null,
    toastTimer: null,
    typingTimer: null,
    sphereRaf: null
  };

  /* -------------------- Utilities -------------------- */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getCategoryColor(catId) {
    const varMap = {
      all: "var(--violet)",
      excel: "var(--cat-excel)",
      sql: "var(--cat-sql)",
      powerbi: "var(--cat-powerbi)",
      "python-apps": "var(--cat-python-apps)",
      "python-analysis": "var(--cat-python-analysis)",
      tableau: "var(--cat-tableau)",
      ml: "var(--cat-ml)"
    };
    if (varMap[catId]) return varMap[catId];
    const found = CATEGORIES.find((c) => c.id === catId);
    return found ? found.color : "var(--violet)";
  }

  function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    if (appState.toastTimer) clearTimeout(appState.toastTimer);
    appState.toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 2800);
  }

  async function copyToClipboard(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (e) {
        // Fallback below (common on file:// protocol)
      }
    }
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.left = "-9999px";
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (e) {
      ok = false;
    }
    document.body.removeChild(ta);
    return ok;
  }

  /* -------------------- Loader (< 1.5s) -------------------- */
  function initLoader() {
    const loader = document.getElementById("loader");
    if (!loader) return;
    if (prefersReducedMotion) {
      loader.classList.add("is-done");
      return;
    }
    setTimeout(() => {
      loader.classList.add("is-done");
    }, 980);
  }

  /* -------------------- Profile Flags (GitHub & Resume) -------------------- */
  function applyProfileLinks() {
    const portraitImg = document.getElementById("hero-portrait-img");
    if (portraitImg && PROFILE && PROFILE.photo) {
      portraitImg.src = PROFILE.photo;
    }

    const hasGithub = typeof GITHUB_URL === "string" && GITHUB_URL.trim().length > 0;
    document.querySelectorAll(".github-link").forEach((el) => {
      if (hasGithub) {
        el.href = GITHUB_URL.trim();
        el.hidden = false;
      } else {
        el.hidden = true;
      }
    });

    const hasResume = Boolean(PROFILE && PROFILE.hasResumeFile && PROFILE.resumePath);
    document.querySelectorAll(".resume-link").forEach((el) => {
      if (hasResume) {
        el.href = PROFILE.resumePath;
        el.hidden = false;
      } else {
        el.hidden = true;
      }
    });

    const yearEl = document.getElementById("footer-year");
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  /* -------------------- Theme Toggle -------------------- */
  function applyTheme(theme) {
    appState.theme = theme === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", appState.theme);
    const toggleBtn = document.getElementById("theme-toggle-btn");
    if (toggleBtn) {
      toggleBtn.setAttribute(
        "aria-label",
        appState.theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
      );
    }
    try {
      localStorage.setItem("na-portfolio-theme", appState.theme);
    } catch (e) {
      // Ignore storage errors in private mode
    }
    if (window.GalaxyScene && typeof window.GalaxyScene.setTheme === "function") {
      window.GalaxyScene.setTheme(appState.theme);
    }
    updateChartsTheme();
  }

  function initTheme() {
    let saved = "dark";
    try {
      const stored = localStorage.getItem("na-portfolio-theme");
      if (stored === "light" || stored === "dark") saved = stored;
    } catch (e) {
      saved = "dark";
    }
    applyTheme(saved);

    const toggleBtn = document.getElementById("theme-toggle-btn");
    if (toggleBtn) {
      toggleBtn.addEventListener("click", () => {
        applyTheme(appState.theme === "dark" ? "light" : "dark");
      });
    }
  }

  /* -------------------- Pause Animations Toggle -------------------- */
  function applyPauseState(paused) {
    appState.animationsPaused = Boolean(paused);
    document.body.classList.toggle("animations-paused", appState.animationsPaused);

    const btn = document.getElementById("pause-animations-btn");
    if (btn) {
      btn.setAttribute("aria-pressed", String(appState.animationsPaused));
      const label = btn.querySelector(".pause-label");
      if (label) {
        label.textContent = appState.animationsPaused ? "Resume animations" : "Pause animations";
      }
    }

    if (window.GalaxyScene && typeof window.GalaxyScene.setPaused === "function") {
      window.GalaxyScene.setPaused(appState.animationsPaused);
    }

    if (appState.animationsPaused) {
      destroyTiltInstances();
      if (appState.typingTimer) {
        clearTimeout(appState.typingTimer);
        appState.typingTimer = null;
      }
      const roleEl = document.getElementById("typing-role");
      if (roleEl && PROFILE.roles.length) roleEl.textContent = PROFILE.roles[0];
    } else {
      initTiltOnCards();
      startTypingEffect();
    }
  }

  function initPauseToggle() {
    const btn = document.getElementById("pause-animations-btn");
    if (!btn) return;
    applyPauseState(appState.animationsPaused);
    btn.addEventListener("click", () => {
      applyPauseState(!appState.animationsPaused);
      showToast(appState.animationsPaused ? "Animations paused" : "Animations resumed");
    });
  }

  /* -------------------- Typing Effect -------------------- */
  function startTypingEffect() {
    const el = document.getElementById("typing-role");
    if (!el || !PROFILE.roles.length) return;
    if (appState.typingTimer) clearTimeout(appState.typingTimer);

    if (appState.animationsPaused) {
      el.textContent = PROFILE.roles[0];
      return;
    }

    let roleIndex = 0;
    let charIndex = PROFILE.roles[0].length;
    let deleting = true;

    function tick() {
      if (appState.animationsPaused) return;
      const current = PROFILE.roles[roleIndex];
      if (!deleting) {
        charIndex++;
        el.textContent = current.slice(0, charIndex);
        if (charIndex === current.length) {
          deleting = true;
          appState.typingTimer = setTimeout(tick, 1750);
          return;
        }
        appState.typingTimer = setTimeout(tick, 75);
      } else {
        charIndex--;
        el.textContent = current.slice(0, charIndex);
        if (charIndex === 0) {
          deleting = false;
          roleIndex = (roleIndex + 1) % PROFILE.roles.length;
          appState.typingTimer = setTimeout(tick, 320);
          return;
        }
        appState.typingTimer = setTimeout(tick, 40);
      }
    }

    appState.typingTimer = setTimeout(tick, 1800);
  }

  /* -------------------- Render Stats & Counters -------------------- */
  function renderStats() {
    const grid = document.getElementById("stats-grid");
    if (!grid) return;
    const colors = ["#22D3EE", "#7C5CFF", "#FFC857"];
    grid.innerHTML = PROFILE.stats
      .map(
        (stat, idx) => `
        <div class="stat-card glass-card" style="--stat-color: ${colors[idx % colors.length]}">
          <span class="stat-number" data-target="${stat.value}" data-suffix="${escapeHtml(stat.suffix)}">${appState.animationsPaused ? `${stat.value}${escapeHtml(stat.suffix)}` : `0${escapeHtml(stat.suffix)}`}</span>
          <span class="stat-label">${escapeHtml(stat.label)}</span>
        </div>
      `
      )
      .join("");

    let animated = false;
    function runCounters() {
      if (animated) return;
      animated = true;
      const nums = grid.querySelectorAll(".stat-number");
      nums.forEach((node) => {
        const target = Number(node.dataset.target || 0);
        const suffix = node.dataset.suffix || "";
        if (appState.animationsPaused) {
          node.textContent = `${target}${suffix}`;
          return;
        }
        const duration = 1100;
        const start = performance.now();
        function step(now) {
          const t = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - t, 3);
          node.textContent = `${Math.round(target * eased)}${suffix}`;
          if (t < 1) requestAnimationFrame(step);
          else node.textContent = `${target}${suffix}`;
        }
        requestAnimationFrame(step);
      });
    }

    if ("IntersectionObserver" in window && !appState.animationsPaused) {
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              runCounters();
              obs.disconnect();
            }
          });
        },
        { threshold: 0.35 }
      );
      obs.observe(grid);
    } else {
      runCounters();
    }
  }

  /* -------------------- Render Skills & 3D Tag Sphere -------------------- */
  function renderSkillGroups() {
    const container = document.getElementById("skill-groups-container");
    if (!container) return;

    container.innerHTML = SKILL_GROUPS.map((group, idx) => {
      const isOpen = idx === 0 || idx === 1;
      return `
        <article class="glass-card skill-group-card" style="--group-color: ${group.color}">
          <button
            type="button"
            class="accordion-trigger"
            aria-expanded="${isOpen}"
            aria-controls="${group.id}-panel"
            data-accordion-target="${group.id}-panel"
          >
            <div class="skill-group-title-wrap">
              <span class="group-dot" aria-hidden="true"></span>
              <div>
                <div class="skill-group-name">${escapeHtml(group.name)}</div>
                <div class="skill-group-count">${group.skills.length} skills</div>
              </div>
            </div>
            <svg class="chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="m6 9 6 6 6-6"></path>
            </svg>
          </button>
          <div id="${group.id}-panel" class="accordion-panel ${isOpen ? "is-open" : ""}">
            <div class="accordion-inner">
              <p class="skill-group-desc">${escapeHtml(group.description)}</p>
              <div class="chips-wrap">
                ${group.skills
                  .map(
                    (skill) =>
                      `<button type="button" class="skill-chip" data-filter-skill="${escapeHtml(skill)}">${escapeHtml(skill)}</button>`
                  )
                  .join("")}
              </div>
            </div>
          </div>
        </article>
      `;
    }).join("");

    // Wire accordion toggles
    container.querySelectorAll(".accordion-trigger").forEach((btn) => {
      btn.addEventListener("click", () => {
        const panel = document.getElementById(btn.dataset.accordionTarget);
        if (!panel) return;
        const expanded = btn.getAttribute("aria-expanded") === "true";
        btn.setAttribute("aria-expanded", String(!expanded));
        panel.classList.toggle("is-open", !expanded);
      });
    });

    // Wire skill chip jump-to-filter
    container.querySelectorAll("[data-filter-skill]").forEach((chip) => {
      chip.addEventListener("click", () => {
        jumpToSkillFilter(chip.dataset.filterSkill);
      });
    });
  }

  function initSkillSphere() {
    const sphere = document.getElementById("skill-sphere");
    if (!sphere) return;

    const tagsData = [];
    SKILL_GROUPS.forEach((group) => {
      group.skills.forEach((skill) => {
        tagsData.push({ label: skill, color: group.color });
      });
    });

    const total = tagsData.length;
    const nodes = tagsData.map((item, i) => {
      // Fibonacci sphere distribution
      const phi = Math.acos(-1 + (2 * i + 1) / total);
      const theta = Math.sqrt(total * Math.PI) * phi;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "sphere-tag";
      btn.style.setProperty("--tag-color", item.color);
      btn.textContent = item.label;
      btn.setAttribute("aria-label", `Filter projects by ${item.label}`);
      btn.addEventListener("click", () => jumpToSkillFilter(item.label));
      sphere.appendChild(btn);

      return {
        el: btn,
        x: Math.cos(theta) * Math.sin(phi),
        y: Math.sin(theta) * Math.sin(phi),
        z: Math.cos(phi)
      };
    });

    let rotX = 0.004;
    let rotY = 0.007;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let inView = true;

    function getRadius() {
      return Math.min(sphere.clientWidth, sphere.clientHeight) * 0.4;
    }

    function rotatePoints(ax, ay) {
      const cosX = Math.cos(ax);
      const sinX = Math.sin(ax);
      const cosY = Math.cos(ay);
      const sinY = Math.sin(ay);
      const radius = getRadius();

      nodes.forEach((n) => {
        // Rotate around X
        const y1 = n.y * cosX - n.z * sinX;
        const z1 = n.y * sinX + n.z * cosX;
        // Rotate around Y
        const x2 = n.x * cosY + z1 * sinY;
        const z2 = -n.x * sinY + z1 * cosY;

        n.x = x2;
        n.y = y1;
        n.z = z2;

        const scale = (z2 + 2.2) / 3.2;
        const px = x2 * radius;
        const py = y1 * radius;
        const alpha = Math.max(0.28, Math.min(1, (z2 + 1.3) / 2.1));

        n.el.style.transform = `translate(-50%, -50%) translate3d(${px}px, ${py}px, 0) scale(${scale.toFixed(3)})`;
        n.el.style.opacity = alpha.toFixed(2);
        n.el.style.zIndex = String(Math.round((z2 + 1) * 100));
      });
    }

    // Initial layout
    rotatePoints(0.25, 0.4);

    function step() {
      if (inView && !dragging && !appState.animationsPaused && !document.hidden) {
        rotatePoints(rotX, rotY);
      }
      appState.sphereRaf = requestAnimationFrame(step);
    }
    appState.sphereRaf = requestAnimationFrame(step);

    sphere.addEventListener("pointerdown", (e) => {
      if (e.target.closest(".sphere-tag")) return;
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
    });

    window.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      rotatePoints(dy * 0.005, dx * 0.005);
    });

    window.addEventListener("pointerup", () => {
      dragging = false;
    });

    sphere.addEventListener("mouseenter", () => {
      rotX = 0.0012;
      rotY = 0.0022;
    });

    sphere.addEventListener("mouseleave", () => {
      rotX = 0.004;
      rotY = 0.007;
    });

    if ("IntersectionObserver" in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            inView = entry.isIntersecting;
          });
        },
        { threshold: 0.05 }
      );
      obs.observe(sphere);
    }
  }

  function jumpToSkillFilter(skillName) {
    // Check if skill exists directly in dropdown; otherwise put in search query
    const select = document.getElementById("skill-filter");
    const search = document.getElementById("project-search");

    appState.activeCategory = "all";
    appState.featuredOnly = false;

    const exactOption = select
      ? Array.from(select.options).find(
          (opt) => opt.value.toLowerCase() === skillName.toLowerCase()
        )
      : null;

    if (exactOption && select) {
      appState.selectedSkill = exactOption.value;
      select.value = exactOption.value;
      appState.searchQuery = "";
      if (search) search.value = "";
    } else {
      appState.selectedSkill = "";
      if (select) select.value = "";
      appState.searchQuery = skillName;
      if (search) search.value = skillName;
    }

    syncCategoryTabs();
    syncFeaturedBtn();
    renderPortfolioProjects();

    const projectsEl = document.getElementById("projects-grid");
    if (projectsEl) {
      projectsEl.scrollIntoView({ behavior: appState.animationsPaused ? "auto" : "smooth", block: "start" });
    }
    showToast(`Filtered projects by "${skillName}"`);
  }

  /* -------------------- Experience Timeline -------------------- */
  function renderExperience() {
    const list = document.getElementById("experience-list");
    if (!list) return;

    list.innerHTML = EXPERIENCE.map((exp, idx) => {
      const isOpen = idx === 0;
      return `
        <div class="experience-item reveal" style="--exp-color: ${exp.accent}">
          <span class="timeline-node" aria-hidden="true"></span>
          <article class="glass-card experience-card">
            <button
              type="button"
              class="accordion-trigger"
              aria-expanded="${isOpen}"
              aria-controls="${exp.id}-panel"
              data-exp-target="${exp.id}-panel"
            >
              <div class="exp-head-main">
                <div class="exp-period-row">
                  <span class="exp-period">${escapeHtml(exp.period)}</span>
                  ${exp.current ? '<span class="current-badge">Current</span>' : ""}
                </div>
                <div class="exp-role">${escapeHtml(exp.role)}</div>
                <div class="exp-company">${escapeHtml(exp.company)} &middot; ${escapeHtml(exp.location)}</div>
              </div>
              <svg class="chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="m6 9 6 6 6-6"></path>
              </svg>
            </button>
            <div id="${exp.id}-panel" class="accordion-panel ${isOpen ? "is-open" : ""}">
              <div class="accordion-inner">
                <p class="exp-summary">${escapeHtml(exp.summary)}</p>
                <ul class="exp-bullets">
                  ${exp.highlights.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}
                </ul>
                <div class="chips-wrap">
                  ${exp.tags.map((t) => `<span class="skill-chip">${escapeHtml(t)}</span>`).join("")}
                </div>
              </div>
            </div>
          </article>
        </div>
      `;
    }).join("");

    list.querySelectorAll("[data-exp-target]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const panel = document.getElementById(btn.dataset.expTarget);
        if (!panel) return;
        const expanded = btn.getAttribute("aria-expanded") === "true";
        btn.setAttribute("aria-expanded", String(!expanded));
        panel.classList.toggle("is-open", !expanded);
      });
    });
  }

  function updateTimelineProgress() {
    const wrap = document.getElementById("experience-timeline-wrap");
    const line = document.getElementById("timeline-line-progress");
    if (!wrap || !line) return;
    const rect = wrap.getBoundingClientRect();
    const viewH = window.innerHeight;
    const total = Math.max(rect.height, 1);
    const progressed = Math.min(Math.max((viewH * 0.72 - rect.top) / total, 0), 1);
    line.style.height = `${(progressed * 100).toFixed(1)}%`;
  }

  /* -------------------- Core Projects (No Illustrative Badge) -------------------- */
  function renderCoreProjects() {
    const grid = document.getElementById("core-projects-grid");
    if (!grid) return;

    grid.innerHTML = CORE_PROJECTS.map(
      (proj) => {
        const cVar = proj.category === "SQL" ? "var(--cat-sql)" : proj.title.includes("Financial") ? "var(--cat-excel)" : "var(--cat-powerbi)";
        return `
      <article class="glass-card core-card" style="--cat-color: ${cVar}">
        <div class="core-card-top">
          <span class="cat-pill">${escapeHtml(proj.category)}</span>
          <span class="core-resume-tag">Core Project</span>
        </div>
        <h4>${escapeHtml(proj.title)}</h4>
        <p>${escapeHtml(proj.summary)}</p>
        <ul class="core-list">
          ${proj.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
        </ul>
        <div class="card-skills-row" style="margin-top:auto">
          ${proj.skills.map((s) => `<span class="card-skill-tag">${escapeHtml(s)}</span>`).join("")}
        </div>
      </article>
    `;
      }
    ).join("");
  }

  /* -------------------- Category Mini Charts (Chart.js) -------------------- */
  function getChartColors() {
    const light = appState.theme === "light";
    return {
      text: light ? "#3F4A73" : "#AAB2D5",
      grid: light ? "rgba(15, 22, 53, 0.1)" : "rgba(255, 255, 255, 0.08)",
      tooltipBg: light ? "#0F1635" : "#141A3D"
    };
  }

  function renderCategoryCharts() {
    const grid = document.getElementById("category-charts-grid");
    if (!grid) return;

    grid.innerHTML = CATEGORY_CHARTS.map(
      (chart) => `
      <button
        type="button"
        class="glass-card mini-chart-card"
        data-chart-cat="${chart.id}"
        style="--cat-color: ${chart.color}"
        aria-label="Filter projects by ${escapeHtml(chart.title)}"
      >
        <p class="mini-chart-title">${escapeHtml(chart.title)}</p>
        <p class="mini-chart-sub">${escapeHtml(chart.subtitle)}</p>
        <div class="mini-chart-canvas-wrap">
          <canvas id="chart-${chart.id}"></canvas>
        </div>
      </button>
    `
    ).join("");

    grid.querySelectorAll("[data-chart-cat]").forEach((card) => {
      card.addEventListener("click", () => {
        const cat = card.dataset.chartCat;
        appState.activeCategory = appState.activeCategory === cat ? "all" : cat;
        appState.featuredOnly = false;
        syncCategoryTabs();
        syncFeaturedBtn();
        renderPortfolioProjects();
        const target = document.getElementById("projects-grid");
        if (target) {
          target.scrollIntoView({ behavior: appState.animationsPaused ? "auto" : "smooth", block: "nearest" });
        }
      });
    });

    if (typeof window.Chart !== "function") {
      // Graceful fallback if Chart.js CDN is blocked
      CATEGORY_CHARTS.forEach((cfg) => {
        const canvas = document.getElementById(`chart-${cfg.id}`);
        if (!canvas || !canvas.parentElement) return;
        canvas.parentElement.innerHTML = `<div class="chart-fallback">${cfg.labels
          .map((l, i) => `<div>${escapeHtml(l.replace(/\n/g, " "))}: <strong>${cfg.values[i].toLocaleString("en-IN")}${cfg.unit === "%" ? "%" : ""}</strong></div>`)
          .join("")}</div>`;
      });
      return;
    }

    const themeColors = getChartColors();
    CATEGORY_CHARTS.forEach((cfg) => {
      const canvas = document.getElementById(`chart-${cfg.id}`);
      if (!canvas) return;
      try {
        const ctx = canvas.getContext("2d");
        const instance = new window.Chart(ctx, {
          type: cfg.type,
          data: {
            labels: cfg.labels.map((l) => l.split("\n")[0]),
            datasets: [
              {
                label: cfg.unit,
                data: cfg.values,
                backgroundColor: `${cfg.color}B8`,
                borderColor: cfg.color,
                borderWidth: 1.5,
                borderRadius: 6,
                maxBarThickness: 30
              }
            ]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            animation: appState.animationsPaused ? false : { duration: 600 },
            plugins: {
              legend: { display: false },
              tooltip: {
                backgroundColor: themeColors.tooltipBg,
                titleColor: "#F5F7FF",
                bodyColor: "#F5F7FF",
                callbacks: {
                  title: (items) => cfg.labels[items[0].dataIndex].replace(/\n/g, " — "),
                  label: (item) => {
                    const v = item.raw;
                    if (cfg.unit === "%") return `${v}% (illustrative)`;
                    if (cfg.unit === "target") return `Target: ${v} / 100`;
                    return `${Number(v).toLocaleString("en-IN")} ${cfg.unit}`;
                  }
                }
              }
            },
            scales: {
              x: {
                ticks: { color: themeColors.text, font: { family: "JetBrains Mono", size: 9 } },
                grid: { display: false }
              },
              y: {
                beginAtZero: true,
                ticks: {
                  color: themeColors.text,
                  font: { family: "JetBrains Mono", size: 9 },
                  maxTicksLimit: 4,
                  callback: (val) => {
                    if (cfg.unit === "%") return `${val}%`;
                    if (val >= 1000) return `${Math.round(val / 1000)}k`;
                    return val;
                  }
                },
                grid: { color: themeColors.grid }
              }
            }
          }
        });
        appState.charts[cfg.id] = instance;
      } catch (e) {
        // Ignore single chart error gracefully
      }
    });
  }

  function updateChartsTheme() {
    const themeColors = getChartColors();
    Object.values(appState.charts).forEach((chart) => {
      if (!chart || !chart.options) return;
      if (chart.options.plugins && chart.options.plugins.tooltip) {
        chart.options.plugins.tooltip.backgroundColor = themeColors.tooltipBg;
      }
      if (chart.options.scales) {
        if (chart.options.scales.x && chart.options.scales.x.ticks) {
          chart.options.scales.x.ticks.color = themeColors.text;
        }
        if (chart.options.scales.y) {
          if (chart.options.scales.y.ticks) chart.options.scales.y.ticks.color = themeColors.text;
          if (chart.options.scales.y.grid) chart.options.scales.y.grid.color = themeColors.grid;
        }
      }
      chart.update("none");
    });
  }

  /* -------------------- Filters, Search, Featured & Portfolio Grid -------------------- */
  function renderCategoryTabs() {
    const tabsEl = document.getElementById("category-tabs");
    if (!tabsEl) return;

    tabsEl.innerHTML = CATEGORIES.map((cat) => {
      const count =
        cat.id === "all"
          ? PORTFOLIO_PROJECTS.length
          : PORTFOLIO_PROJECTS.filter((p) => p.category === cat.id).length;
      const selected = appState.activeCategory === cat.id;
      return `
        <button
          type="button"
          class="filter-tab"
          role="tab"
          data-cat="${cat.id}"
          aria-selected="${selected}"
          style="--tab-color: ${getCategoryColor(cat.id)}"
        >
          <span class="tab-dot" aria-hidden="true"></span>
          <span>${escapeHtml(cat.label)}</span>
          <span style="opacity:.7;font-family:var(--font-mono);font-size:.72rem">${count}</span>
        </button>
      `;
    }).join("");

    tabsEl.querySelectorAll(".filter-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        appState.activeCategory = tab.dataset.cat;
        syncCategoryTabs();
        renderPortfolioProjects();
      });
    });
  }

  function syncCategoryTabs() {
    document.querySelectorAll(".filter-tab").forEach((tab) => {
      tab.setAttribute("aria-selected", String(tab.dataset.cat === appState.activeCategory));
    });
    document.querySelectorAll("[data-chart-cat]").forEach((card) => {
      card.classList.toggle("is-active", card.dataset.chartCat === appState.activeCategory);
    });
  }

  function syncFeaturedBtn() {
    const btn = document.getElementById("featured-toggle-btn");
    if (btn) btn.setAttribute("aria-pressed", String(appState.featuredOnly));
  }

  function populateSkillDropdown() {
    const select = document.getElementById("skill-filter");
    if (!select) return;
    const skillSet = new Set();
    PORTFOLIO_PROJECTS.forEach((p) => p.skills.forEach((s) => skillSet.add(s)));
    const sorted = Array.from(skillSet).sort((a, b) => a.localeCompare(b));
    select.innerHTML =
      `<option value="">All skills (${sorted.length})</option>` +
      sorted.map((s) => `<option value="${escapeHtml(s)}">${escapeHtml(s)}</option>`).join("");
  }

  function getFilteredProjects() {
    const q = appState.searchQuery.trim().toLowerCase();
    return PORTFOLIO_PROJECTS.filter((p) => {
      if (appState.featuredOnly && !FEATURED_IDS.includes(p.id)) return false;
      if (appState.activeCategory !== "all" && p.category !== appState.activeCategory) return false;
      if (appState.selectedSkill && !p.skills.includes(appState.selectedSkill)) return false;
      if (q) {
        const haystack = [
          p.code,
          p.title,
          p.categoryLabel,
          p.overview,
          p.skills.join(" "),
          p.models ? p.models.join(" ") : ""
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }

  function destroyTiltInstances() {
    document.querySelectorAll(".project-card-shell, #hero-portrait-stage").forEach((el) => {
      if (el.vanillaTilt && typeof el.vanillaTilt.destroy === "function") {
        el.vanillaTilt.destroy();
      }
    });
  }

  function initTiltOnCards() {
    if (appState.animationsPaused || !window.VanillaTilt) return;
    if (window.matchMedia && !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const shells = document.querySelectorAll(".project-card-shell");
    try {
      window.VanillaTilt.init(shells, {
        max: 6,
        speed: 450,
        glare: true,
        "max-glare": 0.14,
        scale: 1.01
      });
      const portrait = document.getElementById("hero-portrait-stage");
      if (portrait && !portrait.vanillaTilt) {
        window.VanillaTilt.init(portrait, {
          max: 9,
          speed: 500,
          glare: false,
          scale: 1.02
        });
      }
    } catch (e) {
      // Fail gracefully
    }
  }

  function renderPortfolioProjects() {
    const grid = document.getElementById("projects-grid");
    const emptyState = document.getElementById("empty-projects-state");
    const countEl = document.getElementById("project-count");
    const resetBtn = document.getElementById("clear-filters-btn");
    if (!grid) return;

    destroyTiltInstances();

    const visible = getFilteredProjects();
    const hasFilter =
      appState.activeCategory !== "all" ||
      appState.featuredOnly ||
      Boolean(appState.selectedSkill) ||
      appState.searchQuery.trim().length > 0;

    if (countEl) {
      const prefix = appState.featuredOnly ? "Featured · " : "";
      countEl.textContent = `${prefix}Showing ${visible.length} of ${PORTFOLIO_PROJECTS.length} portfolio projects`;
    }
    if (resetBtn) resetBtn.hidden = !hasFilter;

    if (!visible.length) {
      grid.innerHTML = "";
      if (emptyState) emptyState.hidden = false;
      return;
    }

    if (emptyState) emptyState.hidden = true;

    grid.innerHTML = visible
      .map((p, idx) => {
        const color = getCategoryColor(p.category);
        const isFeatured = FEATURED_IDS.includes(p.id);
        const isExpanded = appState.expandedIds.has(p.id);
        const isFlipped = appState.flippedIds.has(p.id);

        return `
        <div class="project-card-shell" style="--cat-color: ${color}; animation-delay: ${Math.min(idx * 25, 250)}ms">
          <article class="project-card ${isFlipped ? "is-flipped" : ""}" data-project-id="${p.id}">
            <!-- FRONT FACE -->
            <div class="project-face project-front">
              <div class="card-badges">
                <span class="project-code">${escapeHtml(p.code)}</span>
                <span class="badge-illustrative">Illustrative scenario</span>
                ${p.isAppDev ? '<span class="badge-appdev">Application Dev</span>' : ""}
                ${p.isML ? '<span class="badge-ml-target">Target metrics</span>' : ""}
                ${isFeatured ? '<span class="badge-featured">&#9733; Featured</span>' : ""}
              </div>

              <h3 class="project-title">${escapeHtml(p.title)}</h3>

              <div class="project-brief-stats">
                ${p.datasetStats
                  .slice(0, 4)
                  .map(
                    (s) => `
                  <div class="mini-stat">
                    <span>${escapeHtml(s.label)}</span>
                    <strong>${escapeHtml(s.value)}</strong>
                  </div>
                `
                  )
                  .join("")}
              </div>

              <div id="expand-${p.id}" class="project-expand-panel ${isExpanded ? "is-open" : ""}">
                <div class="project-expand-inner">
                  <div class="project-expand-content">
                    <p class="project-overview-text">${escapeHtml(p.overview)}</p>
                    <ul class="project-findings-list">
                      ${p.findings.map((f) => `<li>${escapeHtml(f)}</li>`).join("")}
                    </ul>
                    <div class="card-skills-row">
                      ${p.skills.map((s) => `<span class="card-skill-tag">${escapeHtml(s)}</span>`).join("")}
                    </div>
                  </div>
                </div>
              </div>

              <div class="card-actions">
                <button
                  type="button"
                  class="card-btn js-expand-btn"
                  aria-expanded="${isExpanded}"
                  aria-controls="expand-${p.id}"
                  data-id="${p.id}"
                >
                  ${isExpanded ? "Collapse" : "Expand"}
                </button>
                <button
                  type="button"
                  class="card-btn js-flip-btn"
                  data-id="${p.id}"
                  aria-label="Flip ${escapeHtml(p.title)} to view KPIs"
                >
                  Flip KPIs
                </button>
                <button
                  type="button"
                  class="card-btn card-btn-primary js-details-btn"
                  data-id="${p.id}"
                >
                  View details
                </button>
              </div>
            </div>

            <!-- BACK FACE (KPIs) -->
            <div class="project-face project-back">
              <div>
                <div class="card-badges" style="margin-bottom:.55rem">
                  <span class="project-code">${escapeHtml(p.code)} KPIs</span>
                  <span class="badge-illustrative">Illustrative scenario</span>
                </div>
                <h4 class="back-title">${escapeHtml(p.title)}</h4>
              </div>

              <div class="back-kpi-list">
                ${p.kpis
                  .map(
                    (k) => `
                  <div class="back-kpi-item">
                    <span>${escapeHtml(k.label)}</span>
                    <strong>${escapeHtml(k.value)}</strong>
                  </div>
                `
                  )
                  .join("")}
              </div>

              <p class="back-note">
                ${
                  p.isML
                    ? "Target benchmark metrics only — not measured model results."
                    : p.isAppDev
                      ? "Application development project (not data analysis)."
                      : "Illustrative scenario figures, not real employer metrics."
                }
              </p>

              <div class="card-actions">
                <button type="button" class="card-btn js-flip-btn" data-id="${p.id}">
                  Front
                </button>
                <button type="button" class="card-btn card-btn-primary js-details-btn" data-id="${p.id}">
                  View details
                </button>
              </div>
            </div>
          </article>
        </div>
      `;
      })
      .join("");

    // Bind card buttons
    grid.querySelectorAll(".js-expand-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.id;
        const panel = document.getElementById(`expand-${id}`);
        const expanded = appState.expandedIds.has(id);
        if (expanded) {
          appState.expandedIds.delete(id);
          btn.setAttribute("aria-expanded", "false");
          btn.textContent = "Expand";
          if (panel) panel.classList.remove("is-open");
        } else {
          appState.expandedIds.add(id);
          btn.setAttribute("aria-expanded", "true");
          btn.textContent = "Collapse";
          if (panel) panel.classList.add("is-open");
        }
      });
    });

    grid.querySelectorAll(".js-flip-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.id;
        const card = grid.querySelector(`.project-card[data-project-id="${id}"]`);
        const flipped = appState.flippedIds.has(id);
        if (flipped) {
          appState.flippedIds.delete(id);
          if (card) card.classList.remove("is-flipped");
        } else {
          appState.flippedIds.add(id);
          if (card) card.classList.add("is-flipped");
        }
      });
    });

    grid.querySelectorAll(".js-details-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        openProjectModal(btn.dataset.id, btn);
      });
    });

    initTiltOnCards();
  }

  function resetAllFilters() {
    appState.activeCategory = "all";
    appState.searchQuery = "";
    appState.selectedSkill = "";
    appState.featuredOnly = false;
    const search = document.getElementById("project-search");
    const select = document.getElementById("skill-filter");
    if (search) search.value = "";
    if (select) select.value = "";
    syncCategoryTabs();
    syncFeaturedBtn();
    renderPortfolioProjects();
  }

  function initToolbar() {
    renderCategoryTabs();
    populateSkillDropdown();

    const search = document.getElementById("project-search");
    if (search) {
      search.addEventListener("input", () => {
        appState.searchQuery = search.value;
        renderPortfolioProjects();
      });
    }

    const select = document.getElementById("skill-filter");
    if (select) {
      select.addEventListener("change", () => {
        appState.selectedSkill = select.value;
        renderPortfolioProjects();
      });
    }

    const featuredBtn = document.getElementById("featured-toggle-btn");
    if (featuredBtn) {
      featuredBtn.addEventListener("click", () => {
        appState.featuredOnly = !appState.featuredOnly;
        syncFeaturedBtn();
        renderPortfolioProjects();
      });
    }

    const expandAll = document.getElementById("expand-all-btn");
    if (expandAll) {
      expandAll.addEventListener("click", () => {
        const visible = getFilteredProjects();
        visible.forEach((p) => {
          appState.expandedIds.add(p.id);
          const panel = document.getElementById(`expand-${p.id}`);
          const btn = document.querySelector(`.js-expand-btn[data-id="${p.id}"]`);
          if (panel) panel.classList.add("is-open");
          if (btn) {
            btn.setAttribute("aria-expanded", "true");
            btn.textContent = "Collapse";
          }
        });
      });
    }

    const collapseAll = document.getElementById("collapse-all-btn");
    if (collapseAll) {
      collapseAll.addEventListener("click", () => {
        const visible = getFilteredProjects();
        visible.forEach((p) => {
          appState.expandedIds.delete(p.id);
          const panel = document.getElementById(`expand-${p.id}`);
          const btn = document.querySelector(`.js-expand-btn[data-id="${p.id}"]`);
          if (panel) panel.classList.remove("is-open");
          if (btn) {
            btn.setAttribute("aria-expanded", "false");
            btn.textContent = "Expand";
          }
        });
      });
    }

    const clearBtn = document.getElementById("clear-filters-btn");
    const emptyReset = document.getElementById("empty-reset-btn");
    if (clearBtn) clearBtn.addEventListener("click", resetAllFilters);
    if (emptyReset) emptyReset.addEventListener("click", resetAllFilters);
  }

  /* -------------------- Process & Education -------------------- */
  function renderProcess() {
    const grid = document.getElementById("process-grid");
    if (!grid) return;
    grid.innerHTML = PROCESS_STEPS.map(
      (s) => `
      <article class="glass-card process-card reveal" style="--step-color: ${s.color}">
        <span class="process-step-num">Step ${escapeHtml(s.step)}</span>
        <h3>${escapeHtml(s.title)}</h3>
        <p>${escapeHtml(s.description)}</p>
      </article>
    `
    ).join("");
  }

  function renderEducation() {
    const card = document.getElementById("education-card");
    if (!card) return;
    card.innerHTML = `
      <div class="edu-main">
        <div class="edu-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M22 10v6M2 10l10-5 10 5-10 5z"></path>
            <path d="M6 12v5c3 3 9 3 12 0v-5"></path>
          </svg>
        </div>
        <div>
          <h3 class="edu-degree">${escapeHtml(EDUCATION.degree)}</h3>
          <p class="edu-school">${escapeHtml(EDUCATION.institution)} &middot; ${escapeHtml(EDUCATION.location)}</p>
        </div>
      </div>
      <span class="edu-year">Graduated ${escapeHtml(EDUCATION.year)}</span>
    `;
  }

  /* -------------------- Accessible Modal with Focus Trap -------------------- */
  function getFocusable(container) {
    return Array.from(
      container.querySelectorAll(
        'a[href]:not([hidden]), button:not([disabled]):not([hidden]), input, select, textarea, [tabindex]:not([tabindex="-1"])'
      )
    ).filter((el) => el.offsetParent !== null);
  }

  function openProjectModal(projectId, triggerEl) {
    const project = PORTFOLIO_PROJECTS.find((p) => p.id === projectId);
    const modal = document.getElementById("project-modal");
    const content = document.getElementById("modal-content");
    if (!project || !modal || !content) return;

    appState.lastFocusedElement = triggerEl || document.activeElement;
    const color = getCategoryColor(project.category);
    const hasGithub = typeof GITHUB_URL === "string" && GITHUB_URL.trim().length > 0;

    content.innerHTML = `
      <div>
        <div class="card-badges" style="margin-bottom:.65rem; --cat-color: ${color}">
          <span class="project-code">${escapeHtml(project.code)}</span>
          <span class="badge-illustrative">Illustrative scenario</span>
          ${project.isAppDev ? '<span class="badge-appdev">Application Development (Not Data Analysis)</span>' : ""}
          ${project.isML ? '<span class="badge-ml-target">Target metrics — not measured results</span>' : ""}
        </div>
        <h2 id="modal-title" class="modal-title">${escapeHtml(project.title)}</h2>
      </div>

      <div>
        <p class="modal-section-label">Overview &amp; Business Problem</p>
        <p style="margin:0 0 .5rem;color:var(--text)">${escapeHtml(project.overview)}</p>
        <p style="margin:0;color:var(--muted);font-size:.93rem"><strong>Problem statement:</strong> ${escapeHtml(project.businessProblem)}</p>
      </div>

      <div>
        <p class="modal-section-label">Dataset Statistics (Illustrative)</p>
        <div class="modal-stats-grid">
          ${project.datasetStats
            .map(
              (s) => `
            <div class="modal-stat-box">
              <span>${escapeHtml(s.label)}</span>
              <strong>${escapeHtml(s.value)}</strong>
            </div>
          `
            )
            .join("")}
        </div>
      </div>

      <div>
        <p class="modal-section-label">${project.isML ? "Target KPIs &amp; Benchmarks" : "Key KPIs (Illustrative)"}</p>
        <div class="modal-stats-grid">
          ${project.kpis
            .map(
              (k) => `
            <div class="modal-stat-box" style="border-color:color-mix(in srgb, ${color} 45%, transparent)">
              <span>${escapeHtml(k.label)}</span>
              <strong>${escapeHtml(k.value)}</strong>
            </div>
          `
            )
            .join("")}
        </div>
      </div>

      ${
        project.models
          ? `
        <div>
          <p class="modal-section-label">Candidate Algorithms</p>
          <div class="chips-wrap">
            ${project.models.map((m) => `<span class="skill-chip">${escapeHtml(m)}</span>`).join("")}
          </div>
        </div>
      `
          : ""
      }

      <div>
        <p class="modal-section-label">Key Findings &amp; Outcome</p>
        <ul class="exp-bullets" style="--exp-color: ${color}; margin-bottom:.6rem">
          ${project.findings.map((f) => `<li>${escapeHtml(f)}</li>`).join("")}
        </ul>
        <p style="margin:0;color:var(--muted);font-size:.92rem"><strong>Outcome:</strong> ${escapeHtml(project.outcome)}</p>
      </div>

      <div>
        <p class="modal-section-label">Skills &amp; Techniques</p>
        <div class="chips-wrap">
          ${project.skills.map((s) => `<span class="skill-chip">${escapeHtml(s)}</span>`).join("")}
        </div>
      </div>

      <div class="resume-box">
        <p class="modal-section-label">Resume-Ready Description</p>
        <p id="modal-resume-text">${escapeHtml(project.resumeDescription)}</p>
        <button type="button" id="copy-resume-desc-btn" class="btn btn-small">
          Copy resume description
        </button>
      </div>

      <div class="modal-footer-actions">
        ${
          hasGithub
            ? `<a href="${escapeHtml(GITHUB_URL.trim())}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">View on GitHub</a>`
            : ""
        }
        <button type="button" id="modal-done-btn" class="btn btn-ghost">Close</button>
      </div>
    `;

    modal.hidden = false;
    document.body.style.overflow = "hidden";

    const copyBtn = document.getElementById("copy-resume-desc-btn");
    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        const text = project.resumeDescription;
        const ok = await copyToClipboard(text);
        if (ok) {
          copyBtn.textContent = "Copied!";
          showToast("Resume description copied (labeled illustrative)");
          setTimeout(() => {
            copyBtn.textContent = "Copy resume description";
          }, 1800);
        } else {
          showToast("Please select and copy the description manually");
        }
      });
    }

    const doneBtn = document.getElementById("modal-done-btn");
    if (doneBtn) doneBtn.addEventListener("click", closeProjectModal);

    const closeBtn = document.getElementById("modal-close-btn");
    if (closeBtn) closeBtn.focus();
  }

  function closeProjectModal() {
    const modal = document.getElementById("project-modal");
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (appState.lastFocusedElement && typeof appState.lastFocusedElement.focus === "function") {
      appState.lastFocusedElement.focus();
    }
  }

  function initModalEvents() {
    const modal = document.getElementById("project-modal");
    const closeBtn = document.getElementById("modal-close-btn");
    if (!modal) return;

    if (closeBtn) closeBtn.addEventListener("click", closeProjectModal);

    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeProjectModal();
    });

    document.addEventListener("keydown", (e) => {
      if (modal.hidden) return;
      if (e.key === "Escape") {
        e.preventDefault();
        closeProjectModal();
        return;
      }
      if (e.key === "Tab") {
        const dialog = modal.querySelector(".modal-dialog");
        if (!dialog) return;
        const focusable = getFocusable(dialog);
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });
  }

  /* -------------------- Copy Email + Confetti Burst -------------------- */
  function launchConfetti() {
    if (appState.animationsPaused) return;
    const canvas = document.getElementById("confetti-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = ["#7C5CFF", "#22D3EE", "#FF6B8B", "#FFC857", "#34E5A4", "#E879F9"];
    const pieces = [];
    for (let i = 0; i < 85; i++) {
      pieces.push({
        x: canvas.width / 2 + (Math.random() - 0.5) * 180,
        y: canvas.height * 0.55,
        vx: (Math.random() - 0.5) * 14,
        vy: -Math.random() * 14 - 5,
        size: 6 + Math.random() * 6,
        color: colors[i % colors.length],
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.25,
        alpha: 1
      });
    }

    let frame = 0;
    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      pieces.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.36;
        p.vx *= 0.99;
        p.rot += p.rotSpeed;
        if (frame > 45) p.alpha = Math.max(0, p.alpha - 0.025);

        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
        ctx.restore();
      });
      frame++;
      if (frame < 95) {
        requestAnimationFrame(draw);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }
    requestAnimationFrame(draw);
  }

  function initCopyEmail() {
    const btn = document.getElementById("copy-email-btn");
    if (!btn) return;
    btn.addEventListener("click", async () => {
      const ok = await copyToClipboard(PROFILE.email);
      launchConfetti();
      if (ok) {
        showToast(`Copied ${PROFILE.email} to clipboard!`);
        const span = btn.querySelector("span");
        if (span) {
          span.textContent = "Email copied!";
          setTimeout(() => {
            span.textContent = "Copy email";
          }, 2200);
        }
      } else {
        showToast(`Email: ${PROFILE.email}`);
      }
    });
  }

  /* -------------------- Navbar, Mobile Menu & Active Section -------------------- */
  function initNavbar() {
    const menuBtn = document.getElementById("mobile-menu-btn");
    const navLinks = document.getElementById("nav-links");
    if (menuBtn && navLinks) {
      menuBtn.addEventListener("click", () => {
        const open = navLinks.classList.toggle("is-open");
        menuBtn.setAttribute("aria-expanded", String(open));
        menuBtn.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
      });

      navLinks.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
          navLinks.classList.remove("is-open");
          menuBtn.setAttribute("aria-expanded", "false");
          menuBtn.setAttribute("aria-label", "Open navigation menu");
        });
      });

      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && navLinks.classList.contains("is-open")) {
          navLinks.classList.remove("is-open");
          menuBtn.setAttribute("aria-expanded", "false");
          menuBtn.focus();
        }
      });
    }

    const sections = Array.from(document.querySelectorAll("main section[id]"));
    const links = Array.from(document.querySelectorAll(".nav-link[data-section]"));

    if ("IntersectionObserver" in window && sections.length && links.length) {
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = entry.target.id;
              links.forEach((l) => {
                l.classList.toggle("active", l.dataset.section === id);
              });
            }
          });
        },
        { rootMargin: "-38% 0px -52% 0px" }
      );
      sections.forEach((s) => obs.observe(s));
    }
  }

  /* -------------------- Scroll Progress, Parallax, Cursor Glow & Magnetic -------------------- */
  function initScrollEffects() {
    const bar = document.getElementById("scroll-progress-bar");
    const parallaxEls = Array.from(document.querySelectorAll(".parallax-layer"));

    function onScroll() {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      if (bar) {
        bar.style.width = `${Math.min((scrollTop / docHeight) * 100, 100).toFixed(2)}%`;
      }
      updateTimelineProgress();

      if (!appState.animationsPaused) {
        parallaxEls.forEach((el) => {
          const factor = Number(el.dataset.parallax || 0.05);
          const offset = Math.max(-36, Math.min(36, scrollTop * factor));
          el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
        });
      }
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  function initCursorAndMagnetic() {
    const finePointer =
      window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!finePointer) return;

    const glow = document.getElementById("cursor-glow");
    if (glow) {
      document.addEventListener(
        "mousemove",
        (e) => {
          if (appState.animationsPaused) return;
          glow.style.left = `${e.clientX}px`;
          glow.style.top = `${e.clientY}px`;
          glow.classList.add("active");
        },
        { passive: true }
      );
      document.addEventListener("mouseleave", () => glow.classList.remove("active"));
    }

    document.querySelectorAll(".magnetic").forEach((btn) => {
      btn.addEventListener("mousemove", (e) => {
        if (appState.animationsPaused) return;
        const rect = btn.getBoundingClientRect();
        const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.16;
        const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.2;
        btn.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
      });
      btn.addEventListener("mouseleave", () => {
        btn.style.transform = "";
      });
    });
  }

  /* -------------------- Scroll Reveals (GSAP + IntersectionObserver fallback) -------------------- */
  function initScrollReveals() {
    document.documentElement.classList.add("js-ready");

    const revealEls = Array.from(document.querySelectorAll(".reveal"));
    if (appState.animationsPaused) {
      revealEls.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    if ("IntersectionObserver" in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );
      revealEls.forEach((el) => obs.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add("is-visible"));
    }

    // Optional GSAP ScrollTrigger enhancement for extra crisp section polish
    try {
      if (window.gsap && window.ScrollTrigger) {
        window.gsap.registerPlugin(window.ScrollTrigger);
        window.gsap.from(".hero-content > *", {
          y: 22,
          opacity: 0,
          duration: 0.72,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform,opacity"
        });
      }
    } catch (e) {
      // Graceful fallback — elements remain visible
    }
  }

  /* -------------------- Boot Sequence -------------------- */
  function init() {
    initLoader();
    applyProfileLinks();
    initTheme();
    renderStats();
    renderSkillGroups();
    initSkillSphere();
    renderExperience();
    renderCoreProjects();
    renderCategoryCharts();
    initToolbar();
    renderPortfolioProjects();
    renderProcess();
    renderEducation();
    initModalEvents();
    initCopyEmail();
    initNavbar();
    initScrollEffects();
    initCursorAndMagnetic();
    initPauseToggle();
    initScrollReveals();

    if (window.GalaxyScene && typeof window.GalaxyScene.init === "function") {
      window.GalaxyScene.init();
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
