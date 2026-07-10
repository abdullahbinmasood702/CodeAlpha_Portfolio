# CodeAlpha_Portfolio

A responsive personal portfolio site built with vanilla **HTML, CSS, and JavaScript** — created for the CodeAlpha Frontend Development Internship (Task 3).

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)

## 🔗 Live Preview

[*(Add your GitHub Pages / Netlify link here after deploying — see "Deploying" below)*](https://abdullahbinmasood702.github.io/CodeAlpha_Portfolio/)

## ✨ Features

- **Sections:** Hero, About, Skills, Projects, Contact — everything a recruiter looks for
- Signature **self-typing terminal window** in the hero (pure JS, no libraries) showing an "about-me" object being typed out
- Smooth scroll navigation with a sticky, blurred navbar and animated underline links
- Scroll-triggered reveal animations (`IntersectionObserver`) — sections fade/slide in as you scroll
- Hover effects throughout: lifting project cards, color-revealing project images, glowing skill cards
- Responsive layout with a mobile hamburger menu
- Front-end contact form with inline validation and a status message (ready to wire up to a backend or a service like Formspree)
- Respects `prefers-reduced-motion` for accessibility

## 🗂 Project Structure

```
CodeAlpha_Portfolio/
├── index.html      # Markup / structure
├── style.css       # Design tokens, layout, animations
├── script.js       # Typing effect, scroll reveal, nav, form
└── README.md       # This file
```

## ✏️ Before You Submit — Personalize It

This version ships with placeholder "Alex Rivera" content so it's ready to preview immediately. Swap in your own details before publishing:

- `index.html` → your name, tagline, About text, real skills, and real project links
- `about-me.js` terminal lines → edit the `linesToType` array in `script.js`
- Résumé button → point `href` at your actual résumé PDF
- Project images → replace the `picsum.photos` placeholder URLs with real screenshots
- Social links in the footer → your GitHub / LinkedIn / email

## ▶️ Running Locally

No build step or dependencies required.

1. Download / clone this folder.
2. Open `index.html` directly in any modern browser.

Or serve it locally:

```bash
npx serve .
```

## 🚀 Deploying (Bonus Task)

**GitHub Pages**
1. Push this repo to GitHub as `CodeAlpha_Portfolio`.
2. Go to **Settings → Pages**.
3. Under "Source," select the `main` branch and `/ (root)` folder → **Save**.
4. Your live link will appear at `https://<your-username>.github.io/CodeAlpha_Portfolio/`.

**Netlify**
1. Drag and drop this folder onto [app.netlify.com/drop](https://app.netlify.com/drop).
2. Copy the generated live URL.

## 📤 Submission Checklist (CodeAlpha)

- [ ] Personalize content (see checklist above)
- [ ] Push source code to a GitHub repo named `CodeAlpha_Portfolio`
- [ ] Record a short video walkthrough and post it on LinkedIn, tagging `@CodeAlpha`
- [ ] Share internship status post on LinkedIn, tagging `@CodeAlpha`
- [ ] Include the GitHub repo link in the LinkedIn video post
- [ ] Submit the task via the official submission form shared in the WhatsApp group

## 📄 About This Internship

Built for the **CodeAlpha Frontend Development Internship** — Task 3: Build Your Own Portfolio Site.

- Website: [www.codealpha.tech](https://www.codealpha.tech)
- Task requirement: personal portfolio with About/Projects/Contact sections, responsive layout, smooth scroll and hover effects, with bonus deployment on GitHub Pages or Netlify.

## 📜 License

Free to use for learning and internship submission purposes.
