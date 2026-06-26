# Yahia Azab - Premium Professional Developer Portfolio

A bespoke, dark luxury developer portfolio website custom-engineered for **Yahia Azab**, Full-Stack Developer and PHP Backend Specialist. Designed with glassmorphism, responsive layouts, cyber animations, an interactive CLI developer terminal, PWA offline support, and **native local file execution (no server required for testing)**.

---

## 🚀 Key Features

*   **Custom Dark Luxury Theme:** Handcrafted visual system with glowing neon borders, backdrop blurs, and floating spatial animations.
*   **Local File Compatibility:** Engineered to load and run **instantly when double-clicked locally** (`file://` protocol) in any browser by utilizing sequential scripting. No server configuration required for local testing.
*   **Active Interactive Controls:** All buttons, filters, modal popups, testimonials, custom cursor tracks, and terminal commands are fully functional.
*   **Interactive Cyber Terminal:** Fully functional CLI terminal allows recruiters and clients to query skills, bio details, and security policies.
*   **Dynamic Showcase Grid:** Lazyloaded portfolio items with instantaneous tag filters, keyword search, and animated detail modals.
*   **Certificate Lightbox:** Custom preview lightbox gallery showing verified credentials without stretching images.
*   **Formspree Contact Form:** Form validation layer with active loading states and fallback notification banners.
*   **Installable PWA:** Full Service Worker caching capabilities making the site installable and viewable offline when hosted on a server.
*   **Lighthouse Optimized:** Clean semantic HTML structure, proper ARIA tags, and optimized WebP assets ensuring rapid loading.

---

## 📁 Directory Structure

```text
d:\My_Protofolio\
│
├── index.html                  # Main layout container & SEO metadata
├── robots.txt                  # Crawl rules
├── sitemap.xml                 # Search engine site index map
├── manifest.json               # PWA configuration parameters
├── sw.js                       # PWA Service Worker caching engine
│
├── css/
│   ├── style.css               # Core styling tokens & custom layouts
│   ├── animations.css          # Transition keyframes & reveals
│   └── responsive.css          # Viewport scaling adjustments
│
├── js/
│   ├── data.js                 # Dynamic database: projects, certificates, testimonials
│   ├── ui.js                   # Custom cursor, preloader, and terminal commands
│   ├── animations.js           # Scroll triggers, count-ups, and hero parallax
│   ├── contact.js              # Form validation & Formspree controller
│   └── main.js                 # Central orchestrator module
│
└── assets/
    ├── images/                 # Brand profile and logo webp resources
    ├── projects/               # Project screenshots
    ├── certificates/           # Certification images
    └── cv/                     # Downloadable CV PDF
```

---

## 🛠️ How to Customize Information

### 1. Updating Personal Bio & Educations
Most text modifications can be performed directly inside [index.html](file:///D:/My_Protofolio/index.html). To alter headings, education courses, or location data:
*   Open `index.html`.
*   Search for the section ID (e.g., `#about`, `#experience`, `#why-hire-me`).
*   Modify text descriptions as needed.

### 2. Customizing Projects, Certificates & Testimonials
All dynamic cards are loaded from [js/data.js](file:///D:/My_Protofolio/js/data.js).
*   **To add/edit a Project:** Add a new JSON object inside `PROJECTS_DATA` with the required parameters (`title`, `category`, `image`, `description`, `problem`, `solution`, `technologies`, `features`, `github`, `demo`).
*   **To add a Certificate:** Add an object inside `CERTIFICATES_DATA` with details (`title`, `issuer`, `date`, `category`, `image`, `credentialLink`). Store the certificate image under `assets/certificates/`.
*   **To edit Client Reviews:** Modify reviews inside `TESTIMONIALS_DATA`.

### 3. Setting Up the Contact Formspree Email API
*   Go to [Formspree](https://formspree.io/) and create a free account.
*   Create a new form and copy the Form ID (looks like `mqazpney` or similar).
*   Open [js/contact.js](file:///D:/My_Protofolio/js/contact.js) and update the `FORMSPREE_ENDPOINT` variable:
    ```javascript
    const FORMSPREE_ENDPOINT = "https://formspree.io/f/YOUR_FORM_ID_HERE";
    ```

---

## 💻 Local Testing & Testing PWA Features

### Double-Click Loading (Simplest)
Simply double-click the `index.html` file in your explorer. The site will open with all styles, data, animations, and buttons running immediately.

### Serving with Local Server (Required for offline PWA registration)
If you wish to test service worker installation and PWA app installation prompts:
*   Run the Python HTTP Server:
    ```bash
    python -m http.server 8000
    ```
*   Or run the PHP Built-in Server:
    ```bash
    php -S localhost:8000
    ```
Then visit: `http://localhost:8000` in your web browser.

---

## 🚢 Production Deployment

Since the portfolio is a static frontend project, it can be deployed on free services:

### 1. GitHub Pages
1. Create a new repository on GitHub named `YahiaAzab111.github.io` or your preferred name.
2. Commit and push the project files to the `main` branch.
3. In GitHub, navigate to **Settings > Pages**.
4. Set the source branch to `main` and directory to `/ (root)`. Save.
5. Your website will be live at `https://YahiaAzab111.github.io/`.

### 2. Netlify
1. Log in to [Netlify](https://www.netlify.com/).
2. Drag and drop the `My_Protofolio` folder into the Netlify dashboard upload area.
3. Once deployed, configure a custom subdomain or link a domain.

### 3. Vercel
1. Install Vercel CLI locally (`npm install -g vercel`) or sign up at [Vercel](https://vercel.com/).
2. Open terminal in the directory and run the `vercel` command:
   ```bash
   vercel
   ```
3. Follow the CLI configuration prompts (non-interactive defaults).
