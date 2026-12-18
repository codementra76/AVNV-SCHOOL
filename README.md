# A.V.N (V) M.C.H. School — Multi-Page Digital School Portal

**Institution:** A.V.N (V) M.C.H. School (`AVNMHS Gujarathipeta`)  
**DISE Code:** `28111990656`  
**School Type:** Co-educational Government School (`Classes VI to X`)  
**Headmaster:** Sri A.V. Murali Krishna  
**Location:** 7VWP+FH4, Near Jagannadha Temple, Gujarathipeta, Srikakulam, Andhra Pradesh – 532005, India  
**Motto:** *Educate. Empower. Excel.*

---

## Multi-Page Routes

- `/` — Home (Static welcome hero, School at a Glance: 480 students / 31 staff / Classes VI–X / 5 grade levels, quick navigation cards, latest notices preview, short Headmaster introduction)
- `/about` — About Us (School identity, DISE code, Vision & Mission, Headmaster profile, PM SHRI information, facilities, school info table, authentic main school building photograph)
- `/academics` — Academics (Interactive Bar & Doughnut charts for Classes VI–X actual enrollment: VI: 60, VII: 89, VIII: 111, IX: 101, X: 119 = 480 total; enrollment table & expandable subjects)
- `/it-vocational` — IT Vocational Education (`G. Sai Krishna — IT/ITES VT`, Computer, Healthcare, Electronics, Canva Lab, Robotics instructors, 8 learning areas & 9-step skills roadmap)
- `/faculty` — Faculty Directory (All 31 listed staff members with search, 13 department filters, Grid/List view toggle, and authentic WebP portraits for `B. Sharmila`, `M. Mallika`, and `G. Sai Krishna`)
- `/student-projects` & `/student-projects/:projectId` — Student Innovation Hub (`AVN Digital Campus` IT Vocational Student Project)
- `/achievements` — Achievements (Categories & verified empty state until official school records are confirmed)
- `/gallery` — Photo Gallery (19 authentic school photographs across 15 category tabs with responsive masonry layout, lazy loading & keyboard-accessible lightbox)
- `/notices` — Digital Notice Board (Verified announcements, search, category filter, chronological sort & circular preview/download)
- `/contact` — Contact Us (Address, DISE code, Landmark, Google Maps embed, Get Directions, Copy Address & validated demonstration enquiry form)

---

## Installation, Verification & Scripts

### Prerequisites
- **Node.js 20+** and **npm 10+** (`.nvmrc` and `.node-version` are pinned to `20`)

```bash
# 1. Install dependencies cleanly from package-lock.json
npm ci

# 2. Run ESLint
npm run lint

# 3. Run TypeScript strict type checking
npm run typecheck

# 4. Run automated smoke tests (Vitest)
npm test

# 5. Build for production
npm run build

# 6. Preview production build locally
npm run preview
```

---

## Deployment (Vercel, Netlify, Cloudflare Pages & GitHub Pages)

The same GitHub repository deploys directly on **Vercel** and **Netlify** with zero code changes:

| Setting | Vercel (`vercel.json`) | Netlify (`netlify.toml` + `public/_redirects`) |
| :--- | :--- | :--- |
| **Framework** | Vite | Vite |
| **Node.js Version** | `20.x` (`.nvmrc` / `.node-version`) | `20` (`NODE_VERSION = "20"`) |
| **Install Command** | `npm ci` | `npm ci` |
| **Build Command** | `npm run build` | `npm run build` |
| **Publish / Output Directory** | `dist` | `dist` |
| **SPA Routing** | Rewrites non-asset paths to `/index.html` | `/* -> /index.html 200` |
| **Required Env Vars** | None required (`VITE_BASE_PATH=/` optional) | None required (`VITE_BASE_PATH=/` optional) |

- **GitHub Actions CI:** `.github/workflows/ci.yml` runs `npm ci`, `npm run lint`, `npm run typecheck`, `npm test`, and `npm run build` on every push and pull request to `main`.
- **Environment Variables:** See `.env.example`. No API keys or backend secrets are required.

---

## Centralized Editable Data Files (`src/data/`)

- `src/data/school.ts` — School identity, DISE code, Headmaster details, PM SHRI info, address, contact verification state
- `src/data/students.ts` — Class-wise enrollment (`classStrengths`, dynamically calculated `totalStudents` & `totalGradeLevels`) and academic subjects
- `src/data/faculty.ts` — Complete 31-member staff directory (`staffMembers`, dynamically calculated `totalStaffCount`)
- `src/data/projects.ts` — Student projects (`AVN Digital Campus`), vocational areas, and 9-step IT skills roadmap
- `src/data/achievements.ts` — Achievement categories & verified achievement records array
- `src/data/notices.ts` — Verified announcements and downloadable circulars
- `src/data/gallery.ts` — 19 authentic school photographs & 15 gallery categories
- `src/data/translations.ts` — Full English & తెలుగు UI dictionary
