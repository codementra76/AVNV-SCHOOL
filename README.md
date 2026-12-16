# A.V.N (V) M.C.H. School — Digital School Portal

**Official District-Level IT Vocational Student Project Exhibition Entry**  
**Institution:** A.V.N (V) M.C.H. School (`AVNMHS Gujarathipeta`)  
**Location:** 7VWP+FH4, Near Jagannadha Temple, Gujarathipeta, Srikakulam, Andhra Pradesh – 532005, India  
**Motto:** *Educate. Empower. Excel.*

---

## Project Overview

This interactive, bilingual (**English** and **తెలుగు**) web application was designed and developed as an **IT Vocational Student Project** for the **District-Level Student Innovation Exhibition – Srikakulam**.

It combines international educational UI/UX craft with Indian government school cultural identity while adhering strictly to **data honesty and privacy ethics**:

- **Zero fabricated facts:** No invented history, establishment year, student counts, faculty names, phone numbers, exam results, or awards.
- **Transparent placeholders:** Unverified stats display `"To be updated"`, demo notices are labeled clearly, and representative visuals are clearly marked until authentic school photographs are supplied with permission.
- **Centralized configuration:** Students and teachers can update every school detail from a single configuration file without modifying React components.

---

## Technologies Used

- **React 18** + **TypeScript** — Type-safe, modular component architecture
- **Vite** — Fast development server and optimized production bundling
- **Tailwind CSS** — Responsive mobile-first layout, custom Navy (`#0B1F3A`), Gold (`#D4AF37`), and Teal (`#0D9488`) design tokens, and Dark Mode support
- **Framer Motion** — Purposeful page/section reveals, interactive layouts, and automatic `prefers-reduced-motion` support
- **Lucide Icons** — Crisp, consistent educational and technical iconography
- **Google Fonts** — `Poppins`, `Inter`, and `Noto Sans Telugu`
- **WebP Assets** — Lightweight, optimized images in `public/images/`

---

## Project Structure

```text
avnmhs-school-website/
├── index.html                    # SEO metadata, Google Fonts (Poppins, Inter, Noto Sans Telugu)
├── public/
│   ├── favicon.svg               # Temporary crest emblem favicon
│   └── images/                   # Optimized .webp visual assets
├── src/
│   ├── config/
│   │   └── schoolConfig.ts       # CENTRAL CONFIG: school identity, address, timings, stats, headmaster, credits
│   ├── data/
│   │   ├── translations.ts       # Full English & Telugu UI translations
│   │   └── schoolData.ts         # Academics, IT topics/roadmap, projects, faculty, facilities, gallery, tour, notices, slides
│   ├── context/
│   │   └── AppContext.tsx        # Language (localStorage), Theme (localStorage), Presentation Mode state
│   ├── types/
│   │   └── school.ts             # TypeScript interfaces for all school data
│   ├── components/               # Reusable modular UI sections & interactive features
│   └── App.tsx                   # Main application shell
├── package.json
└── tailwind.config.js
```

---

## Installation & Local Development

### Prerequisites
- **Node.js 18+** and **npm**

### Setup Steps
```bash
# 1. Navigate to the project folder
cd avnmhs-school-website

# 2. Install dependencies
npm install

# 3. Start the local development server
npm run dev

# 4. Build for production
npm run build
```

---

## How Students & Teachers Can Update Information

### 1. Update Verified School Information, Headmaster Message, Contact & Stats
Open `src/config/schoolConfig.ts`:
- **Contact details:** Replace `phone: null` and `email: null` with verified office phone/email strings.
- **Statistics:** In `stats`, replace `verifiedValue: null` with verified numbers (e.g., `verifiedValue: 420`). Animated number counters will automatically activate instead of `"To be updated"`.
- **Headmaster:** Update `headmaster.name`, `headmaster.message`, `headmaster.photoUrl` (e.g., `'/images/headmaster.webp'`), and `signaturePlaceholder`.
- **Project Credits:** Add student and mentor teacher names in `credits` only with appropriate permission.

### 2. Update Notices, Academics, Projects, Faculty & Gallery
Open `src/data/schoolData.ts`:
- **`noticesData`**: Add real school circulars, set `isDemo: false`, and update dates.
- **`academicProgramsData`**: Set `verifiedStatus: 'confirmed'` once curriculum and medium of instruction are approved.
- **`facultyPlaceholders`**: Replace placeholder names, qualifications, and bios with verified faculty information with permission.
- **`studentProjectsData`**: Add new student projects with `status: 'Completed'` or `'Proposed / Demonstration'`.

### 3. Replace Representative Visuals with Authentic School Photographs
1. Optimize your authentic school photos to `.webp` format (recommended width `1280px` for hero/tour, `800px` for cards).
2. Place them inside `public/images/` (for example, `public/images/campus-exterior.webp`, `public/images/computer-lab.webp`).
3. Update `isRepresentative: false` / `isRepresentativeImage: false` in `src/data/schoolData.ts`.
4. If authentic 360° equirectangular campus photos become available, update `is360Available: true` in `virtualTourStops`.
5. **Privacy Reminder:** Always obtain student/parent/staff permission before publishing personal photographs or names.

---

## Deployment (Vercel or Netlify)

This project builds into a static `dist/` folder with **zero paid API dependencies**.

### Deploy to Vercel
1. Push the folder to GitHub or import directly in Vercel.
2. Framework Preset: **Vite**
3. Build Command: `npm run build`
4. Output Directory: `dist`

### Deploy to Netlify
1. Connect your repository or drag-and-drop the `dist/` folder after running `npm run build`.
2. Build Command: `npm run build`
3. Publish Directory: `dist`

---

## Credits

- **Designed and Developed as an IT Vocational Student Project.**
- **District-Level Student Innovation Exhibition – Srikakulam.**
- **Institution:** A.V.N (V) M.C.H. School (AVNMHS Gujarathipeta), Srikakulam, Andhra Pradesh.
