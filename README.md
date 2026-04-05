# 🚀 Fahry Aditya — Portfolio Website

**Mission Control** — Portfolio sekelas NASA untuk Web & Mobile Developer dari Samarinda, Kalimantan Timur.

---

## 🛠️ Tech Stack

| Layer        | Tech                                    |
|--------------|-----------------------------------------|
| Framework    | Next.js 14 (App Router)                 |
| Styling      | Tailwind CSS + CSS Variables            |
| Fonts        | Orbitron · Syne · JetBrains Mono        |
| Animation    | CSS Keyframes + Intersection Observer   |
| SEO          | Metadata API + JSON-LD + OG Image       |
| Deploy       | Vercel (recommended)                    |

---

## 📁 Struktur Project

```
fahry-portfolio/
├── app/
│   ├── layout.jsx              ← SEO metadata, JSON-LD, fonts
│   ├── page.jsx                ← Main page (assembles all sections)
│   ├── globals.css             ← Design tokens, animations, utilities
│   ├── sitemap.js              ← Dynamic sitemap for Google
│   ├── robots.js               ← robots.txt via Next.js
│   ├── opengraph-image.jsx     ← Dynamic OG image (1200×630)
│   └── components/
│       ├── LaunchScreen.jsx    ← Countdown T-5 intro
│       ├── Starfield.jsx       ← Canvas bintang animasi
│       ├── Cursor.jsx          ← Custom cursor crosshair
│       ├── Navbar.jsx          ← Fixed nav + mobile drawer + MET clock
│       ├── HeroSection.jsx     ← Landing section
│       ├── AboutSection.jsx    ← ID Card astronot + bio
│       ├── SkillsSection.jsx   ← Animated skill bars
│       ├── ProjectsSection.jsx ← 6 mission cards + filter tabs
│       ├── CommunitySection.jsx← Artemis Lunar integration
│       ├── ContactSection.jsx  ← Terminal form + channels
│       └── Footer.jsx          ← Nav links + mission data + clock
├── public/
│   ├── robots.txt              ← Static fallback
│   ├── sitemap.xml             ← Static fallback
│   └── manifest.json           ← PWA manifest
├── next.config.js              ← Security headers + redirects
├── tailwind.config.js
├── postcss.config.js
└── package.json
```

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Run development server
npm run dev

# 3. Open browser
open http://localhost:3000
```

---

## 🔍 SEO Checklist

| Feature                   | Status |
|---------------------------|--------|
| `<title>` + `<meta>`      | ✅     |
| Open Graph (og:image)     | ✅     |
| Twitter Card              | ✅     |
| JSON-LD (Person schema)   | ✅     |
| `sitemap.xml`             | ✅     |
| `robots.txt`              | ✅     |
| Canonical URL             | ✅     |
| Dynamic OG image          | ✅     |
| Security headers          | ✅     |
| www → non-www redirect    | ✅     |
| PWA manifest              | ✅     |
| `lang="id"` attribute     | ✅     |
| Semantic HTML (ARIA)      | ✅     |
| Proper heading hierarchy  | ✅     |
| Next.js font optimization | ✅     |

---

## 🌐 Deploy ke Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

### Yang perlu diganti sebelum deploy:
1. `layout.jsx` → ganti `metadataBase` ke domain kamu
2. `layout.jsx` → ganti `YOUR_GOOGLE_VERIFICATION_CODE`
3. `next.config.js` → ganti `fahryaditya.dev` ke domain kamu
4. `app/sitemap.js` → update baseUrl
5. Tambah foto profil kamu di `/public/photo.jpg`
6. Update link sosmed di `ContactSection.jsx`

---

## ✨ Fitur

- 🚀 **Launch Screen** — countdown T-5 sebelum portfolio tampil
- ⭐ **Starfield Canvas** — 280 bintang bergerak di background
- 🎯 **Custom Cursor** — crosshair oranye + ring cyan trailing
- 🕐 **MET Clock** — jam UTC real-time di navbar & footer
- 📜 **Scroll Reveal** — setiap section fade-in saat discroll
- 📊 **Animated Skill Bars** — animasi saat masuk viewport
- 🎯 **Project Filter** — filter by status (All/Completed/In Progress/Classified)
- 🌙 **Artemis Lunar** — integrasi komunitas lengkap dengan link
- 📡 **Terminal Form** — contact form bergaya command line
- 🔍 **Full SEO** — metadata, OG, JSON-LD, sitemap, robots

---

## 📝 Customization

### Ganti data project
Edit array `PROJECTS` di `app/components/ProjectsSection.jsx`

### Ganti skill
Edit array `SKILLS` di `app/components/SkillsSection.jsx`

### Ganti contact info
Edit array `CHANNELS` di `app/components/ContactSection.jsx`

---

*Built with ❤️ + 🔭 by Fahry Aditya — fahryaditya.dev*
