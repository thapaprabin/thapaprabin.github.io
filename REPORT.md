# Hamal Gym & Fitness — Mini Web Application
**Author:** PRABIN BAHADUR THAPA  
**Date:** 31 August 2025

---

## 1. Overview
This project modernizes the “Hamal Gym & Fitness” landing page into a modular, maintainable mini web application. It uses **semantic HTML**, **Flexbox/Grid layouts**, an **icon-enhanced navigation bar**, and **separation of concerns** (HTML = content, CSS = presentation, JS = behavior). The hero section features a video background with an overlay and animated border. Supporting sections cover About, Services, and Contact. A responsive mobile navigation and an accessible video modal are included.

Project structure:
```
hamal-gym-site/
├─ index.html
└─ assets/
   ├─ styles.css
   └─ script.js
```

Replace media placeholders with your own files where needed (`2.MOV`, `gymphoto.png`, `prabin.png`).

---

## 2. Design Decisions

### 2.1 Layout
- **Header & Navigation:** A sticky header provides persistent access to primary sections. On desktop, the nav renders inline; on mobile, a **hamburger toggle** reveals a vertical menu (Flexbox).
- **Hero:** Centers key calls-to-action with a **video background**, fallback image, glass overlay, and animated gradient border. Elements are arranged using CSS Grid utilities.
- **About & Services:** 
  - **About** uses a two-column **CSS Grid** (`about-grid`), pairing justified text with quick facts.
  - **Services** uses a responsive **grid of cards** (`cards-grid`) that collapses from 4 → 2 → 1 columns at narrower widths.
- **Contact:** Two-column **Grid** (`contact-grid`) with contact info and a simple, accessible form. Fields are grouped using CSS Grid; labels are explicitly associated with inputs.
- **Footer:** Minimal, with copyright and social links, using Flexbox.

### 2.2 Styling
- **Design tokens:** CSS custom properties (`--brand-1`, `--brand-2`, `--brand-3`, etc.) centralize theming and simplify re-theming.
- **Glassmorphism touches:** Subtle translucent panels (`--glass`) provide depth while preserving readability over the video background.
- **Animated Border:** An animated gradient border (`.animated-border`) adds energy, echoing the gym’s brand colors.
- **Justified Text:** Long-form copy in About/Services uses `.justified { text-align: justify; }` to satisfy alignment requirements where appropriate.
- **Responsiveness:** Clamp-based font sizing and breakpoint-based Grid changes ensure comfortable reading from phones to desktops.

### 2.3 Navigation & Icons
- Icons from **Font Awesome** visually distinguish navigation items (Home, About, Services, Contact) and improve scannability. Icons are also used in facts lists, social links, and CTAs.

### 2.4 Accessibility
- **Semantic tags** (`header`, `nav`, `main`, `section`, `footer`, `h1–h3`) improve structure for screen readers.
- **Accessible dialog:** The video modal uses `<dialog>` for better focus management; open/close is scripted, `allowfullscreen` is enabled, and keyboard users can dismiss via Esc (native).
- **ARIA attributes**: `aria-label`, `aria-haspopup`, and `aria-expanded` communicate component states/roles.
- **Color contrast:** Bright brand colors are contrasted with a dark background; interactive states provide visible focus/hover feedback.

### 2.5 Performance
- **Deferred scripts**, **system font fallbacks**, and **lazy-loading** of the iframe reduce initial blocking.
- The background video is optional; a **static fallback image** appears if the video fails to load.

---

## 3. Separation of Concerns & Reusability
- **index.html** contains only content and references external assets.
- **assets/styles.css** centralizes theme variables, layout utilities, and component styles. Tokens enable quick theme changes.
- **assets/script.js** encapsulates behavior (mobile nav, smooth scrolling, modal controls), avoiding inline JS/CSS for maintainability.
- Components (cards, facts list, CTA buttons) can be copied and reused across pages with minimal modification.

---

## 4. Deployment Process (Selected Host: GitHub Pages)
We deploy the static site (HTML/CSS/JS only) using **GitHub Pages**—a reliable, free host for static assets with custom domain support.

### 4.1 Why GitHub Pages?
- **Free & reliable** for static sites.
- **Simple** publishing from the default branch.
- **Versioning & collaboration** via Git.
- **Custom domain & HTTPS** support.

### 4.2 Prerequisites
- GitHub account (free).
- Git installed locally.

### 4.3 Steps
1. **Create a repository**
   - Name suggestion: `hamal-gym`.
2. **Add project files**
   - Put `index.html` at the repo root, and `assets/` folder alongside.
3. **Commit & push**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Hamal Gym site"
   git branch -M main
   git remote add origin https://github.com/<your-username>/hamal-gym.git
   git push -u origin main
   ```
4. **Enable GitHub Pages**
   - Go to **Settings → Pages**.
   - **Source**: `Deploy from a branch`.
   - **Branch**: `main` and folder `/ (root)`.
   - Save. Wait a minute for provisioning.
5. **Your live URL**
   - Format: `https://<your-username>.github.io/hamal-gym/`

> Tip: If you use a **custom domain**, add a `CNAME` file at repo root with your domain (e.g., `gym.example.com`) and point DNS to GitHub Pages per docs.

### 4.4 Alternatives
- **Vercel**: Great DX, drag & drop or Git integration, automatic HTTPS, preview deployments.
- **Netlify**: Similar benefits, easy forms and redirects.
- **Cloudflare Pages**: Free, fast global CDN, good for static sites.

---

## 5. Hosting Service Justification
For a static landing page with no server-side components, **GitHub Pages** provides:
- Zero cost for the expected traffic.
- Tight integration with GitHub (history, issues, pull requests).
- Suitable performance delivered via GitHub’s CDN.
If/when you need forms, serverless functions, or edge logic, consider Netlify/Vercel for built-in features while keeping the same codebase.

---

## 6. Live URL (to be provided by you)
After completing step 4.3 and 4.4, your site will be live at:
```
https://<your-username>.github.io/hamal-gym/
```
Please replace `<your-username>` with your GitHub username and share the final URL.

---

## 7. How to Run Locally
Open `index.html` in any modern browser. No build tools required.

---

## 8. Future Enhancements
- Add pricing/membership plans as cards.
- Photo gallery section with lightbox.
- Class schedule (calendar) and trainer bios.
- Form handling via Netlify Forms or a serverless function.
- SEO metadata (Open Graph, Twitter Cards).

---

## 9. Credits
- Icons: Font Awesome (CDN).  
- Fonts: Google Fonts (Montserrat).
