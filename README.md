# Naeem Ahmed — Data Galaxy 3D Portfolio

A colorful, animated, 3D, serverless static portfolio website built for **Naeem Ahmed** (Business Analyst & Data Analyst) using **HTML5, CSS3, and vanilla JavaScript**. Works directly by double-clicking `index.html` or hosting on GitHub Pages, Netlify, or Vercel — no backend, framework, database, login, or build step required.

## File Structure

```text
├── index.html              # Semantic page structure & classic CDN script tags
├── css/
│   ├── styles.css          # Data Galaxy dark/light design system, layout, cards & modal
│   └── animations.css      # NA bar loader, keyframes, transitions, pause & reduced-motion
├── js/
│   ├── data.js             # Single source of truth for profile, skills, experience, 3 core & 28 projects
│   ├── three-scene.js      # Three.js hero galaxy, 3D rotating bar chart & floating data cubes
│   └── main.js             # Filters, search, flip/expand cards, modal focus trap, Chart.js & sphere
├── assets/
│   ├── favicon.svg              # Custom SVG favicon
│   ├── naeem-photo.jpeg         # Hero portrait copied from Images/Photo.jpeg
│   └── Naeem_Ahmed_Resume.pdf   # Resume PDF linked from "Download resume" buttons
└── README.md               # Editing and deployment guide
```

## Features

- **Data Galaxy Theme**: Deep navy dark mode (`#0B0F2A`) with glowing accents and a crisp high-contrast **light theme toggle**.
- **Interactive 3D & Motion**:
  - Short (< 1.5s) loading animation assembling bars into initials **NA**
  - Three.js particle galaxy, rotating 3D bar chart & floating data cubes (lower particles on mobile, pauses off-screen or when tab is hidden)
  - Rotating interactive 3D Skill Sphere (drag to spin, click any tag to filter projects)
  - Scroll-drawn experience timeline, animated counters, scroll progress bar, cursor glow (desktop), magnetic buttons, confetti on **Copy email**
  - Visible **Pause animations** button and automatic `prefers-reduced-motion` support
- **Honest Portfolio Structure**:
  - **Core projects** (3 resume-listed projects) displayed without illustrative badges
  - **28 portfolio projects** across 7 categories with **Illustrative scenario** badges on every card and modal
  - **Python 01–04** clearly labeled as *Application Development* (not data analysis)
  - **Machine Learning 01–04** metrics strictly labeled as *Target* benchmarks
  - **7 Category Mini Charts** powered by Chart.js drawn exclusively from the stated project figures
- **Recruiter-Friendly Controls**:
  - Category tabs, live search by title/code/skill, skill dropdown filter, **Featured (8)** toggle
  - Per-card **Expand / Collapse**, global **Expand all / Collapse all**, and 3D **Flip to KPIs**
  - Accessible **View details** modal (Esc/backdrop close, focus trap, copyable resume description ending with `(illustrative project scenario)`)

## How to Edit Content

All portfolio data lives in **`js/data.js`** as global JavaScript constants (no local JSON `fetch`, so `file://` works cleanly):

1. **Add your GitHub link**:
   Set `GITHUB_URL` at the top of `js/data.js`:
   ```js
   const GITHUB_URL = "https://github.com/your-username";
   ```
   While it is empty (`""`), all GitHub buttons across the navbar, hero, contact section, and modal remain hidden automatically.

2. **Manage your Resume PDF**:
   - Place your latest PDF at `assets/Naeem_Ahmed_Resume.pdf`.
   - Set `hasResumeFile: true` inside `PROFILE` (or `false` if you remove the file so the "Download resume" buttons hide automatically without broken links or 404 console errors).

3. **Update profile, experience, skills, education, or projects**:
   Edit `PROFILE`, `EXPERIENCE`, `SKILL_GROUPS`, `EDUCATION`, `CORE_PROJECTS`, `PORTFOLIO_PROJECTS`, `FEATURED_IDS`, or `CATEGORY_CHARTS` in `js/data.js`. Save and refresh `index.html`.

4. **Change colors or typography**:
   Edit the CSS custom properties (`:root` and `[data-theme="light"]`) at the top of `css/styles.css`.

## How to Deploy to GitHub Pages

1. Create a new public repository on GitHub (e.g., `naeem-ahmed-portfolio`).
2. Upload these files to the root of the repository (keeping `index.html`, `css/`, `js/`, and `assets/` intact):
   ```bash
   git init
   git add index.html css js assets README.md
   git commit -m "Launch Data Galaxy portfolio"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<repo-name>.git
   git push -u origin main
   ```
3. On GitHub, open **Settings → Pages**.
4. Under **Build and deployment**, set **Source** to **Deploy from a branch**, choose **`main`** and **`/ (root)`**, then click **Save**.
5. After 1–2 minutes, your live portfolio will be available at:
   `https://<your-username>.github.io/<repo-name>/`

### Deploying to Netlify or Vercel

- **Netlify**: Drag and drop the folder into Netlify Drop, or connect the GitHub repo with no build command and publish directory `/`.
- **Vercel**: Import the GitHub repo, choose **Other** as framework preset, leave build command blank, and set output directory to `.`.

## CDN Libraries (Pinned Classic Scripts)

- **Three.js** `r128`
- **GSAP + ScrollTrigger** `3.12.5`
- **vanilla-tilt** `1.8.1`
- **Chart.js** `4.4.3`
- **Google Fonts**: Space Grotesk, Inter, JetBrains Mono

All content, layout, expandable cards, filters, modal, and skill sphere remain usable even if a CDN or WebGL is unavailable.
