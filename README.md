# 🚀 Bhupendra Singh — MERN Stack Developer Portfolio

> **Premium, Recruiter-Focused Developer Portfolio for Bhupendra Singh**  
> Computer Science Engineering Student & Aspiring Software Engineer / MERN Stack Developer.

---

## 🎯 Professional Objective

This portfolio is built to help technical recruiters, engineering managers, and startup founders quickly evaluate:
- **Core Identity & Target Roles:** Software Engineer / SDE — Fresher, MERN Stack Developer, Full Stack Developer, React.js / Frontend Developer.
- **Genuine Engineering Work:** Production-grade full-stack projects featuring AI-powered resume parsing, banking transaction ledgers, task management dashboards, and audio streaming APIs.
- **Academic Foundation & Problem-Solving:** B.Tech in CSE at Ajay Kumar Garg Engineering College (AKGEC, Ghaziabad), 250+ DSA problems solved on LeetCode (100 Days Badge), CodeChef 2★, and 3x SSB Recommendation.
- **Direct Accessibility:** Verified links to GitHub, LinkedIn, LeetCode, direct resume download, and a functional contact section.

---

## 🛠️ Technology Stack

- **Frontend Core:** React.js 19, Vite, Modern JavaScript (ES6+)
- **Styling & Design System:** Tailwind CSS v4, Custom CSS Design Tokens, Radial Gradients, Glassmorphism
- **Iconography:** Lucide React, Custom Brand SVGs (GitHub, LinkedIn, LeetCode)
- **Tooling & Standards:** Semantic HTML5, Mobile-First Breakpoints, Reduced-Motion Media Queries, Keyboard Navigation (WCAG)

---

## 📁 Project Structure

```text
Portfolio/
├── public/
│   ├── BhupendraResume_All(2).pdf  # Downloadable resume PDF
│   ├── resume.pdf                  # Resume alias for direct linking
│   ├── favicon.svg                 # BS Monogram SVG Favicon
│   └── images/
│       ├── bhupendra-profile.png   # Headshot / profile photo placeholder
│       └── profile-placeholder.svg # High-contrast vector fallback card
├── src/
│   ├── components/
│   │   ├── Navbar.jsx              # Sticky navigation with active spy & mobile drawer
│   │   ├── Hero.jsx                # Two-column hero with role cycler & portrait card
│   │   ├── About.jsx               # Authentic academic background & target roles
│   │   ├── Skills.jsx              # Categorized technical competencies without fake percentages
│   │   ├── Projects.jsx            # Project grid with CSS UI previews, filters & search
│   │   ├── ProjectModal.jsx        # Architecture, challenges & key learnings modal
│   │   ├── Experience.jsx          # Professional internship & society timeline
│   │   ├── Education.jsx           # AKGEC B.Tech & KV Jhansi Class XII records
│   │   ├── Achievements.jsx        # LeetCode 250+, CodeChef, SSB & hackathons
│   │   ├── Certifications.jsx      # Infosys, 1Stop.AI, CodeQuadz & IBM Cognitive Class
│   │   ├── Contact.jsx             # Form validation, direct email/phone & copy interaction
│   │   ├── Footer.jsx              # Monogram, quick links & back-to-top trigger
│   │   └── BrandIcons.jsx          # Pixel-perfect SVG brand marks
│   ├── data/
│   │   ├── personalInfo.js         # Verified contact, social links & profile metadata
│   │   ├── skills.js               # Categorized skill badges
│   │   ├── projects.js             # Detailed architecture, features & repo URLs
│   │   ├── experience.js           # Roles, descriptions & achievements
│   │   ├── education.js            # Degree, CGPA & coursework
│   │   ├── achievements.js         # DSA milestones & athletic awards
│   │   └── certifications.js       # Verified technical credentials
│   ├── App.jsx                     # Root application container
│   ├── App.css                     # Custom keyframe utilities
│   ├── index.css                   # Tailwind v4 import & dark theme tokens
│   └── main.jsx                    # React 19 entry point
├── .env.example                    # Environment variable template
├── index.html                      # Semantic metadata & SEO tags
├── package.json
└── vite.config.js                  # Vite configuration with Tailwind CSS plugin
```

---

## 💻 Quick Start & Local Setup

### Prerequisites
- **Node.js**: v18.0.0 or higher (Tested with Node v24)
- **npm**: v9.0.0 or higher

### Installation & Run

1. Clone or navigate into the portfolio directory:
   ```bash
   cd Portfolio
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the local development server:
   ```bash
   npm run dev
   ```
   Open [http://localhost:5173](http://localhost:5173) in your browser.

4. Build for production:
   ```bash
   npm run build
   ```

5. Preview production build locally:
   ```bash
   npm run preview
   ```

---

## 📄 Managing Assets

### 1. Resume PDF
The resume PDF is located in:
```text
public/BhupendraResume_All(2).pdf
public/resume.pdf
```
- The "Resume" buttons in the navigation bar and hero section automatically download this file.
- When you update your resume in the future, simply overwrite `public/BhupendraResume_All(2).pdf` and `public/resume.pdf` with your new file.

### 2. Profile Headshot
The headshot file is located in:
```text
public/images/bhupendra-profile.png
```
- **How to add your actual photo:** Save your professional headshot image as `bhupendra-profile.png` directly into the `public/images/` folder.
- **Smart Fallback:** The portfolio has automatic detection. If no photo is added or if the image is missing, it seamlessly displays a sleek vector portrait card with your initials (`BS`) and college credentials.

---

## 📬 Contact Form Configuration

By default, the contact form includes client-side validation, error handling, and a smooth simulated submission state with a direct `mailto:` fallback.

To connect the form to an external email service:
1. Create a `.env` file in the root folder (copy from `.env.example`):
   ```bash
   cp .env.example .env
   ```
2. Set your endpoint URL (e.g. from [Web3Forms](https://web3forms.com/) or [Formspree](https://formspree.io/)):
   ```env
   VITE_CONTACT_ENDPOINT=https://api.web3forms.com/submit
   ```
3. Restart the dev server (`npm run dev`).

---

## 🌐 Deployment Instructions

### Deploy on Vercel
1. Push your repository to GitHub (`https://github.com/bhupendrar1/portfolio`).
2. Log in to [Vercel](https://vercel.com) and click **"Add New Project"**.
3. Select your GitHub repository.
4. Framework Preset will auto-detect as **Vite**.
5. Build Command: `npm run build`
6. Output Directory: `dist`
7. Click **Deploy**.

### Deploy on Netlify
1. Log in to [Netlify](https://netlify.com) and select **"Add new site"** &rarr; **"Import an existing project"**.
2. Connect your GitHub repository.
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Click **Deploy Site**.

---

## 🛡️ Recruiter Credibility Guarantee

- **No Fabricated Stats:** No fake ranking claims, artificial proficiency percentages, or unverified numbers.
- **Real Repositories:** All projects link directly to verified repositories under [github.com/bhupendrar1](https://github.com/bhupendrar1).
- **Accurate Academic & Timeline Info:** B.Tech in CSE at AKGEC, Class XII at KV Jhansi, and accurate distinction between professional internship and college society roles.

---

## 👤 Contact & Connect

- **Name:** Bhupendra Singh
- **Email:** [hire.me.bhupendra16@gmail.com](mailto:hire.me.bhupendra16@gmail.com)
- **Phone:** +91 8887798256
- **GitHub:** [github.com/bhupendrar1](https://github.com/bhupendrar1)
- **LinkedIn:** [linkedin.com/in/bhupendra-singh-033595379](https://www.linkedin.com/in/bhupendra-singh-033595379/)
- **LeetCode:** [leetcode.com/u/ygVazV7twe](https://leetcode.com/u/ygVazV7twe/)
