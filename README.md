# Zhuohan Bao — Personal Academic Website

**A Personal Space for Exploring Intelligent Systems.**

A cinematic, minimalist, editorial-grade personal academic website built with **React**, **TypeScript**, **Vite**, **Tailwind CSS**, and **Framer Motion**. Designed specifically for root deployment on GitHub Pages (`https://username.github.io`).

---

## 1. Project Structure

All personal data, academic manuscripts, projects, and chronology milestones are decoupled from UI components so updating content never requires touching layout code:

```text
personal_website/
├── .github/
│   └── workflows/
│       └── deploy.yml             # Automated GitHub Pages CI/CD workflow
├── public/
│   ├── images/
│   │   ├── portrait-wide.webp     # Optimized desktop Hero portrait (WebP)
│   │   └── portrait-vertical.webp # Optimized mobile/tablet Hero portrait (WebP)
│   ├── documents/
│   │   └── Zhuohan_Bao_CV.pdf     # Replace with your official CV PDF
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Navbar.tsx             # Sticky editorial navigation + active section tracking
│   │   ├── SectionHeader.tsx      # Numbered editorial section headings & hairline dividers
│   │   ├── Reveal.tsx             # Reduced-motion-aware subtle scroll reveal wrapper
│   │   └── BackToTop.tsx          # Floating back-to-top control
│   ├── sections/
│   │   ├── HeroSection.tsx        # Cinematic Portrait + Editorial identity hero
│   │   ├── ResearchSection.tsx    # 01–04 vertical editorial index with line motifs
│   │   ├── PublicationsSection.tsx# Selected Publications list with strict status badges
│   │   ├── ProjectsSection.tsx    # Challenge Cup featured dossier + research engineering
│   │   ├── JourneySection.tsx     # Fine-hairline vertical research chronology
│   │   └── AboutSection.tsx       # Bio, education, academic profiles & colophon
│   ├── data/
│   │   ├── profile.ts             # Name, bio, education, research pillars, social links
│   │   ├── publications.ts        # ICLR / CVPR / future manuscripts & status definitions
│   │   ├── projects.ts            # Challenge Cup & selected engineering projects
│   │   └── journey.ts             # Education, research, submission & competition timeline
│   ├── styles/
│   │   └── globals.css            # Color tokens, film grain texture & editorial link rules
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── vite.config.ts
└── package.json
```

---

## 2. Local Development

Requires **Node.js 20+** and **npm**.

```bash
# Install dependencies
npm install

# Start local dev server with hot reload
npm run dev

# Type-check and build production bundle into dist/
npm run build

# Preview production build locally
npm run preview
```

---

## 3. Updating Your Personal & Academic Data

### A. Personal Profile, Links & CV (`src/data/profile.ts`)
1. Open `src/data/profile.ts`.
2. Update `education` with your university name and enrollment year.
3. Update `links.github`, `links.googleScholar`, and `links.email` with your real URLs/address.
4. Replace `public/documents/Zhuohan_Bao_CV.pdf` with your actual CV PDF (or change `links.cvPath` if you prefer a custom filename).

### B. Adding or Updating Papers (`src/data/publications.ts`)
1. Open `src/data/publications.ts`.
2. Edit existing entries (`ICLR`, `CVPR`) or append a new object to `publicationsData`.
3. Every paper enforces strict publication status typing:
   - `'Submitted'`
   - `'Under Review'`
   - `'Accepted'`
   - `'Published'`
4. Mark yourself with `{ name: 'Zhuohan Bao', isMe: true }` in `authors` (and `equalContribution: true` if co-first author `*`).
5. Fill in `paperUrl`, `codeUrl`, `projectUrl`, or `coverImage` (e.g., `'./images/paper-teaser.webp'`); empty links are hidden gracefully.

### C. Updating Challenge Cup & Projects (`src/data/projects.ts`)
1. Open `src/data/projects.ts`.
2. Update the `challenge-cup` entry (`featured: true`) with your official project title, award tier, year, problem statement, technical solution, personal contributions, and outcomes.
3. To display real architecture figures or competition photos instead of the schematic placeholder plate, place images in `public/images/` and add relative paths to `images: ['./images/challenge-cup-overview.webp']`.

### D. Updating Research Journey (`src/data/journey.ts`)
1. Open `src/data/journey.ts`.
2. Replace `[Year TBD]` and bracketed placeholders with confirmed years, months, labs, and milestones.

---

## 4. Deploying to GitHub Pages (`username.github.io`)

This repository is pre-configured with `.github/workflows/deploy.yml` and relative asset paths (`base: './'` in `vite.config.ts`).

1. Create a public GitHub repository named **`<your-github-username>.github.io`**.
2. Initialize git and push this project to the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Zhuohan Bao personal academic website"
   git branch -M main
   git remote add origin https://github.com/<your-github-username>/<your-github-username>.github.io.git
   git push -u origin main
   ```
3. On GitHub, navigate to **Settings → Pages**:
   - Under **Build and deployment → Source**, select **GitHub Actions**.
4. The workflow `.github/workflows/deploy.yml` will automatically build and publish the site to `https://<your-github-username>.github.io/`. Every future push to `main` triggers an automatic redeployment.
