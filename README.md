# Tayab Shaikh — Developer Portfolio

A professional personal portfolio for **Tayab Shaikh**, a Software Engineering student at the University of Sindh, Jamshoro, working toward a career in Artificial Intelligence and Machine Learning.

The site is built as a real, long-term portfolio, not a static assignment mockup. All personal claims, skills, projects, and experience are based on the information supplied for the build. Anything unconfirmed is omitted or clearly marked instead of invented.

## Live site and source

- **Live URL:** <https://tayab-shaikh-portfolio.vercel.app/>
- **Vercel project:** <https://vercel.com/tayab-shaikh/portfolio>
- **GitHub repository:** <https://github.com/tayabshaikh143-gif/portfolio>
- **Local development:** `http://localhost:5173`

## What is included

- One-page responsive portfolio with a considered visual system called “Field Index”
- Required sections: home, about, career objective, education, technical skills, projects, project case study, experience and training, achievements and awards, résumé, social profiles, contact, and navigation/footer
- A featured UPMS case study covering context, role, scope, design decisions, open questions, and next steps, with a link to the live repository
- Three project cards: UPMS, this portfolio, and freelance video editing, including a real screenshot of the current portfolio build
- A four-image UPMS build gallery in the case study showing the admin dashboard, passenger booking, staff boarding console, and e-ticket receipt
- A real black-and-white portrait in the About section, alongside the `TS` monogram focus map
- A generated one-page CV with both a PDF download and a browser preview
- Connected GitHub and Instagram profiles, with an honest empty state for awards until verifiable milestones are available
- Functional contact form that prepares a pre-filled email without a backend or data collection
- Inline, accessible form validation with field-level errors and focus management
- Copy-email action with accessible status feedback
- Accessible full-screen mobile menu with focus trapping, inert background content, and Escape-to-close
- Scroll-spy navigation, reading progress, reduced-motion support, visible focus states, and semantic landmarks
- Press feedback, hover-motion gating for touch devices, and safe-area-aware mobile layout
- A real 1200×630 social preview image and a clean component-driven project screenshot
- A documented design system in [`DESIGN.md`](DESIGN.md)

## Technology

- React 19
- Vite 8
- Motion 14 for React (open-source animation library, MIT)
- Hand-written CSS with design tokens
- Self-hosted variable fonts via Fontsource
- React Icons
- Plain JavaScript data files for content management

## Motion system

The site uses a small, reusable animation layer built on the free `motion` library. It is kept in [`src/motion`](src/motion) so it can be copied into future React projects.

It includes:

- `Entrance` for first-viewport content
- `Reveal` for calm scroll-triggered entrances
- `Stagger` and `StaggerItem` for cards and lists
- `MaskedLine` for the hero headline
- Shared easing, duration, and distance tokens
- Reduced-motion handling on both the Motion and CSS layers

Full reuse instructions and a copy checklist live in [`src/motion/README.md`](src/motion/README.md).

The animation settings can be tuned globally in `src/motion/presets.js`. Keep scroll reveals near 0.9 seconds and the hero under about 1.4 seconds; longer than that starts to delay reading.

No database, API keys, or private services are required.

## Run it locally

Requirements: Node.js 20.19+ or 22.12+ and npm.

```bash
npm install
npm run dev
```

Open `http://localhost:5173`.

To create a production build:

```bash
npm run build
npm run preview
```

The production output is written to `dist/`.

## Where to update content

The page is deliberately data-driven. Most content changes should only require editing files in `src/data/`.

### Personal details and links

Edit `src/data/profile.js`:

```js
photo: "", // leave empty to show the TS monogram in the focus map
photoPortrait: "/images/profile/tayab-shaikh-portrait.webp",
socials: {
  github: "https://github.com/tayabshaikh143-gif",
  instagram: "https://www.instagram.com/ttxplays/",
},
site: {
  url: "https://your-domain.example",
},
```

- The About portrait lives at `public/images/profile/tayab-shaikh-portrait.webp` and is set through `profile.photoPortrait`. Replace it with a high-quality portrait and update `photoPortraitAlt` too.
- The focus map deliberately uses the `TS` monogram while `profile.photo` is empty. Set `profile.photo` to a small square avatar and update `photoAlt` if you want a photo inside the focus map instead.
- GitHub and Instagram are connected. Update their URLs in `profile.socials` if either profile changes. LinkedIn is intentionally not shown.
- Update the email, university, department, degree, expected graduation, availability statement, CV path, or CV update date in the same file.

### About, objective, education, skills, experience, and achievements

Edit `src/data/content.js`. The file is grouped by section and uses plain objects and arrays. Update the existing copy without inventing details.

Skill rules currently reflected in the design:

- JavaScript, HTML, CSS, and React.js are under **Programming & frontend**.
- MySQL is under **Database**.
- Node.js, Express.js, and Python are under **Currently learning**.
- There are no percentage scores, fake progress bars, or claimed proficiency levels.
- Prisma is intentionally absent.

### Projects and case study

Edit `src/data/projects.js`.

- The UPMS case-study gallery uses real screenshots from the working app, stored in `public/images/upms/`. The project cover remains an original system-overview graphic. To replace the gallery, copy fresh screenshots from `D:\Tayab Shaikh\UPMS\docs\screenshots`, export them as WebP at 1440px wide, and update the image dimensions and captions in `src/data/projects.js`.
- The portfolio project card uses `public/images/portfolio-preview.webp` as a real screenshot of the current build. To replace it, capture a fresh screenshot at 1440×930, export it as WebP, save it there, and update `coverImageWidth` / `coverImageHeight` in `src/data/projects.js`.
- Add real public links to a project's `links` array only when they are live. Internal links use `internal: true`.
- UPMS is now linked to its public repository and marked as in development. Keep its status, stack, features, and case study details current as implementation continues.
- The third project card represents the supplied freelance video editing experience. It is labelled as creative practice, not presented as a software application.
- The social preview image is `public/og-image.png`. Replace it if the visual identity changes; keep the 1200×630 dimensions referenced in `index.html`.

### Navigation

`primaryNav` and `indexNav` in `src/data/profile.js` control the header and footer navigation. The current navigation covers every required section.

### CV

The browser-readable CV lives at `public/resume.html`. The downloadable file is `public/Tayab-Shaikh-CV.pdf`.

The current PDF was generated from `resume.html` using the information supplied for this build. To replace it:

1. Update `public/resume.html` with the latest verified information.
2. Open the page in a browser and use **Print → Save as PDF** with **A4**, **Background graphics**, and default margins disabled.
3. Save the result as `public/Tayab-Shaikh-CV.pdf`.
4. Update `profile.resumeUpdated` in `src/data/profile.js`.

## Information still to add

These are intentionally not invented in the current build:

- [x] A profile photograph
- [x] Real UPMS screenshots for the case study
- [ ] Any completed awards or recognitions
- [ ] A production live URL
- [ ] Verified dates for the freelance video editing work, if they should be shown

GitHub, Instagram, the UPMS repository, and the portfolio repository are already connected. The certifications section was removed because there are no completed certificates to list.

When a fact is not available, keep the honest placeholder. A portfolio is stronger with a clearly marked gap than a fabricated credential.

## Accessibility notes

- Semantic heading order and landmarks are used throughout.
- The mobile menu traps focus, closes on Escape, and restores focus to the trigger. Background content is made inert while it is open.
- Every interactive element has a visible `:focus-visible` state.
- Motion is disabled or reduced under `prefers-reduced-motion`.
- The page uses responsive layouts and `overflow-x: clip`; it has been checked at 320 px, 390 px, tablet, and 1440 px, and at 200% text zoom.
- Form fields have persistent labels, 16px input text, inline error messages, and an accessible live status region.
- Screenshot and project-cover graphics include descriptive alternative text.
- Touch hover artifacts are neutralized under `(hover: none)`; press feedback comes from `:active` states instead.
- Colour contrast targets WCAG 2.1 AA; axe found no violations at desktop and mobile after the final interactions were added.
- The mobile layout uses safe-area insets and avoids disabling browser zoom.

## Deploy with Vercel

The portfolio is live on Vercel at <https://tayab-shaikh-portfolio.vercel.app/> under the project <https://vercel.com/tayab-shaikh/portfolio>.

Vercel's Git integration is not connected yet. Until it is, deploy updates from this folder with:

```bash
npx vercel --prod
```

After connecting the GitHub account in Vercel, run `npx vercel git connect` to enable automatic deployments on every push to `main`.

1. Use the existing public repository: <https://github.com/tayabshaikh143-gif/portfolio>.
2. Sign in to Vercel and choose **Add New → Project**.
3. Import the GitHub repository.
4. Vercel should detect **Vite**. If it does not, set:
   - **Framework preset:** Vite
   - **Build command:** `npm run build`
   - **Output directory:** `dist`
5. Deploy.
6. Add the live URL to this README and to `profile.site.url` in `src/data/profile.js` if you add canonical metadata later.
7. Open the live URL in a private/incognito window and test every section, the CV download, and the contact action.

## Deploy with Netlify

1. The repository is already published on GitHub.
2. In Netlify, choose **Add new site → Import an existing project**.
3. Select the repository.
4. Use:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
5. Deploy and test in a private/incognito window.

## Update the repository

The repository is already published at <https://github.com/tayabshaikh143-gif/portfolio>. To push future changes:

```bash
git add .
git commit -m "Describe the change"
git push origin main
```

Do not commit passwords, API keys, tokens, or private information. This project has no secrets.

## Assignment checklist

- [x] Professional, responsive hero with full name, headline, introduction, avatar, and navigation
- [x] About me with biography, motivation, interests, strengths, learning approach, and career direction
- [x] Career objective focused on AI/ML, software engineering, and practical application
- [x] Education with institution, department, degree, and expected graduation
- [x] Technical skills grouped honestly, with current learning separated
- [x] Three project cards with problem, approach, scope, stack where applicable, and links where available
- [x] Featured UPMS case study with role, process, decisions, challenges/open questions, and honest outcome
- [x] Experience and training, including freelance video editing and academic experience
- [x] Achievements and awards section with honest current status
- [x] Downloadable PDF CV and browser preview
- [x] GitHub and Instagram profiles connected, with no fabricated links
- [x] Contact section with direct email and mailto-based form
- [x] Header, mobile menu, footer, working section links, and copyright
- [x] GitHub repository published
- [x] Vercel deployment live at <https://tayab-shaikh-portfolio.vercel.app/>

## Design notes

The visual direction is **Field Index**: a working index for an engineer in formation. It uses warm stone paper, deep forest ink, signal orange, display typography from Bricolage Grotesque, body typography from Schibsted Grotesk, numbered rails, and schematic project covers. The design intentionally avoids dashboard-style skill bars, fake metrics, sponsored claims, and generic card walls.

The UPMS cover, video project cover, focus map, and monogram are original HTML/CSS/SVG work. The About portrait is a real black-and-white photograph of Tayab, and the UPMS case-study gallery and portfolio project cover are real screenshots of the working builds.

## Credits

- Typefaces: [Bricolage Grotesque](https://fonts.google.com/specimen/Bricolage+Grotesque) and [Schibsted Grotesk](https://fonts.google.com/specimen/Schibsted+Grotesk), both licensed under the SIL Open Font License and self-hosted through Fontsource.
- Technology icons: Simple Icons via `react-icons`.
- Animation library: [Motion](https://motion.dev/), MIT licensed.
- The local review also referenced the excellent [Skiper UI](https://skiper-ui.com) and [Vengeance UI](https://www.vengenceui.com) component libraries; no paid or third-party component code is bundled as a runtime dependency in this portfolio.
- All personal content, design, layout, and original graphics: Tayab Shaikh’s portfolio project.

---

Built by Tayab Shaikh. Maintained as a living professional record rather than a one-time submission.
