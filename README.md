# PLINTH — architecture studio (demo site)

A bilingual (EN / AR) site for a fictional architecture and interiors studio. Bold minimal: oversized type, off-white paper and near-black ink, one electric accent.

**Live:** https://plinth-plum-eight.vercel.app

## What's in it

- **Hero** with a full-bleed AI-generated building, a grayscale-to-life image entrance and a three-line masked headline.
- **Works**: six projects in an asymmetric editorial grid; each opens a real **project page** (`project.html?p=slug`) with facts, narrative, gallery and previous/next navigation.
- **Before / after**: a draggable comparison slider (pointer, touch and arrow keys) for an adaptive-reuse project, with a short auto-demo on first view.
- **Process**: four numbered steps.
- **Studio**: portrait, numbers, one paragraph.
- **Awards** list, and a large contact block with a real `mailto:`.
- **Dark mode** toggle and **AR / EN** switch (RTL, El Messiri for Arabic), remembered in `localStorage`.
- No dead links: navigation, project pages, prev/next and anchors all resolve.

## Stack

Static HTML + CSS + vanilla JS, no build step.

```
index.html
project.html
assets/css/style.css
assets/js/data.js      # project content, EN + AR
assets/js/app.js       # index page
assets/js/project.js   # project page
assets/img/*.jpg       # AI-generated imagery
screenshots/*.jpg
```

Run locally:

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

Deploy: any static host. On Vercel, import the repo with the framework preset set to **Other**.

## Screenshots

| Desktop | |
| --- | --- |
| ![Hero](screenshots/hero-desktop.jpg) | ![Works](screenshots/projects-desktop.jpg) |
| ![Before and after](screenshots/ba-desktop.jpg) | ![Studio](screenshots/studio-desktop.jpg) |

| Project page | Dark mode |
| --- | --- |
| ![Project page](screenshots/project-page.jpg) | ![Dark mode](screenshots/hero-dark.jpg) |

| Mobile | |
| --- | --- |
| ![Mobile hero](screenshots/hero-mobile.jpg) | ![Mobile works](screenshots/projects-mobile.jpg) |

## Note

Plinth is a fictional studio created for a design demonstration. The practice, its people, projects, awards and contact details do not exist. All images are AI-generated and all text is illustrative.
