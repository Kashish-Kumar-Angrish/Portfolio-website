# Kashish Kumar — Portfolio

A responsive personal portfolio built with **React.js** and **Tailwind CSS**, showcasing
skills, education, and projects for a fresher MERN stack developer role. Includes a
downloadable resume (`public/Kashish_Kumar_Fresher_Resume.pdf`).

## Tech stack
- HTML5, CSS3, JavaScript (ES6+)
- React.js (Vite)
- Tailwind CSS

## Getting started

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`).

## Build for production

```bash
npm run build
npm run preview
```

The production files are output to the `dist/` folder — you can deploy that folder
to Vercel, Netlify, GitHub Pages, or any static host.

## Customize

- **Resume**: replace `public/Kashish_Kumar_Fresher_Resume.pdf` with your own PDF (keep the same filename,
  or update the `href` in `src/components/Navbar.jsx`, `Hero.jsx`, and `Contact.jsx`).
- **Contact details**: edit email, phone, GitHub and LinkedIn links in
  `src/components/Contact.jsx`.
- **Projects**: edit the `projects` array in `src/components/Projects.jsx` with your
  own project titles, descriptions, tech stack, and repo/demo links.
- **Colors / fonts**: edit `tailwind.config.js` (`colors`, `fontFamily`).

## Folder structure

```
portfolio/
├─ public/
│  ├─ favicon.svg
│  └─ Kashish_Kumar_Fresher_Resume.pdf
├─ src/
│  ├─ components/
│  │  ├─ Navbar.jsx
│  │  ├─ Hero.jsx
│  │  ├─ About.jsx
│  │  ├─ Skills.jsx
│  │  ├─ Education.jsx
│  │  ├─ Projects.jsx
│  │  ├─ Contact.jsx
│  │  ├─ Footer.jsx
│  │  └─ Reveal.jsx
│  ├─ App.jsx
│  ├─ main.jsx
│  └─ index.css
├─ index.html
├─ tailwind.config.js
├─ postcss.config.js
├─ vite.config.js
└─ package.json
```
