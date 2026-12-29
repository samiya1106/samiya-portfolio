# Samiya Shaikh – 3D Portfolio

An immersive 3D portfolio built with plain HTML, CSS and JavaScript, using
[Three.js](https://threejs.org/) (3D) and [GSAP](https://gsap.com/) (animation).
There is no build step: open the folder in VS Code and run it.

## Run it

1. Put your files in place (see **Images** below).
2. Start a local server from this folder:
   - Windows: double-click `serve.bat`
   - macOS / Linux: `sh serve.sh`
   - or in VS Code: right-click `index.html` → **Open with Live Server**
3. Open <http://localhost:8000>.

Three.js and GSAP are loaded from a CDN. To work offline, download `three.min.js` (r128)
and `gsap.min.js` (3.12.5) into `libs/` – the pages fall back to them automatically.

## Folder structure

```
samiya-portfolio/
├── index.html            Home
├── about.html            About
├── education.html        Education
├── projects.html         Projects
├── skills.html           Skills
├── internships.html      Internships
├── contact.html          Contact
├── serve.bat / serve.sh  Start a local server
│
├── css/
│   ├── base.css          Colour themes, reset, canvas, loading screen
│   ├── header.css        Header, menu, sliding indicator, theme toggle
│   ├── intro.css         Home opening text
│   ├── panels.css        Info panel, tooltip, full-screen name overlay
│   ├── transitions.css   Page sweep and vignette
│   └── responsive.css    Small-screen and reduced-motion rules
│
├── js/
│   ├── config.js         YOUR DETAILS (email, phone, links) + list of pages
│   ├── boot.js           Loads the right scripts for each page
│   ├── main.js           Entry point (starts everything)
│   ├── data/             YOUR CONTENT: about, education, projects, skills, internships
│   ├── core/             Shared engine: state, renderer, materials, shapes,
│   │                     text textures, scene graph, theme, build manager
│   ├── scenes/           One file per 3D scene (home, about, education, projects,
│   │                     skills, internships, contact) + backdrop + grid-system
│   ├── animation/        camera, render loop, home intro, page arrival
│   └── ui/               navigation, info panel, interactions, scroll input, loader
│
├── assets/
│   ├── photo.jpg                       Your portrait (3:4)
│   ├── projects/project-1.png ...      Project screenshots, same order as js/data/projects.js
│   └── certificates/certificate-1.png  Internship certificates, same order as js/data/internships.js
└── libs/                 Optional local copies of Three.js / GSAP
```

## How it works

- Every page has its own HTML file and loads only `js/boot.js`.
  `boot.js` reads `<body data-section="...">`, then loads the shared engine and
  only the scene and data files that page needs.
- All scripts share one global scope, so load order matters. The order is fixed in
  `boot.js`: `config → core → scenes/data → build manager → camera/ui → render loop → main`.
- Moving between pages plays the same camera pull-back and sweep as before; the next page
  continues the sweep and the menu indicator slides to the new item.
- The Home opening plays once per browser session; later visits use a short arrival.

## Common edits

| I want to change…                 | Edit this                                  |
|-----------------------------------|--------------------------------------------|
| Email, phone, GitHub, LinkedIn    | `js/config.js` (`SITE`)                    |
| Project text / features           | `js/data/projects.js`                      |
| Skill categories                  | `js/data/skills.js`                        |
| Internship details                | `js/data/internships.js`                   |
| Education details                 | `js/data/education.js`                     |
| About circles                     | `js/data/about.js`                         |
| Colours of the light/dark themes  | `css/base.css` (variables) and `js/core/theme.js` |
| Menu / page list                  | `js/config.js` (`SECTIONS`) + the `<nav>` in each HTML page |

## Add a new section

1. Create `js/scenes/my-scene.js` with a function such as `buildMyScene()` that fills
   `sectionGroups[index]` (copy `scenes/education.js` as a starting point).
2. Add an entry to `SECTIONS` in `js/config.js` (and, if needed, one more value to the
   per-section arrays in `js/core/theme.js` and `js/core/state.js`: `BACKGROUND_DARK`,
   `BACKGROUND_LIGHT`, `FOG_RANGES`, `sectionGroups`).
3. Copy an existing `.html` page, change `data-section`, `<title>` and the active menu link,
   and add the link to the `<nav>` of every page.

## Images

Missing images show a clearly labelled placeholder inside the 3D scene.
Add `assets/photo.jpg`, `assets/projects/project-1.png` … `project-5.png` and
`assets/certificates/certificate-1.png` … `certificate-3.png`.
