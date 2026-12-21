# Chethan HC · Developer portfolio

A single-page React portfolio built with Vite, JavaScript, Tailwind CSS, Motion, Lucide, Three.js, React Three Fiber and Drei. Fonts and visuals are served locally. The 3D ribbon loads separately, pauses offscreen, respects reduced motion, and has an SVG fallback. Native anchor scrolling keeps keyboard and browser navigation intact.

## Local setup

Use Node.js 22.12+ or 24 LTS and npm 10.5.1 or newer. The lockfile is included.

```sh
npm ci
npm run dev
```

Open the local address Vite prints. For a clean build and a local production preview, run the following commands.

```sh
npm run build
npm run preview
```

Publish the contents of `dist/` to a static host at the domain root. The asset paths assume a root deployment. Rebuild after changing data or files in `public/`.

## Personalize the site

Edit [src/data/portfolio.js](src/data/portfolio.js). It exports `portfolioData`. The biography, availability, role, skills, projects, experience, education and contact information all live there. Vite uses the same data for the title, description and social metadata.

| Item | Change |
| --- | --- |
| Portrait | Replace `public/images/profile.webp` with a centered square photo, preferably 800 × 800 or larger. If the filename changes, update `profileImage`. |
| Resume | Add your PDF as `public/resume.pdf`. Keep `resume: '/resume.pdf'` and set `placeholders.resume` to `false`. Both resume actions use this file. |
| Social profiles | Paste absolute HTTPS URLs into `github` and `linkedin`. Set `placeholders.github` and `placeholders.linkedin` to `false` separately. |
| Contact | Set `email` and switch `placeholders.email` to `false` for mail links. Leave `phone` blank to hide it. The copy button copies the displayed address, including the sample until replaced. |
| Project links | In each project object, override the shared defaults **after** `...projectLinks`. Enable each link only when it is ready. |
| Project images | Put screenshots in `public/images/projects/` and set `image` to a root-relative path. A 7:4 image fits the preview. When `image` is null, the project uses the corresponding illustrative interface in `src/components/Mockup.jsx`. |
| Hosting | Set `siteUrl` to your full production URL, including HTTPS, to enable the canonical URL and absolute Open Graph image and URL. |
| Design | Colors and hero styles are in `src/styles/globals.css`. Section styles and preview styles are in the same directory. Replace `public/favicon.svg` if changing the initials. |

Example project fields to place after the spread inside one project, using your own URLs.

```js
source: 'https://github.com/your-account/your-repository',
sourcePlaceholder: false,
demo: 'https://your-deployed-app.example',
demoPlaceholder: false,
image: '/images/projects/nexus.webp',
```

Keep the existing unique project IDs for the built-in illustrations. Categories must match the filter labels. The current grouping is inferred from the supplied project descriptions. The interface examples and sample transaction values are illustrations.

### Contact form

The form validates required fields, email syntax and whitespace locally. It does not transmit or persist input. To enable delivery, connect the submit handler in `src/components/Contact.jsx` to your own server endpoint, validate there as well, and update the status text based on the response. Keep secrets on the server. Editing the contact email alone enables only mail links.

## Checks

Run `npm test` with Google Chrome installed. Playwright starts or reuses the local Vite server and writes screenshots under `test-results/`. For a built site, run `npm run build` first and set the environment variable `PREVIEW=1` for the test command. Tests cover six viewport widths, themes, keyboard and mobile navigation, project filtering, details dialogs, placeholder actions, form validation, WebGL fallback and automated axe checks in both themes. Browser viewport emulation and automated accessibility checks do not replace testing with real devices and assistive technology.

## Temporary portrait

The sample is fictional. It was generated with the built-in ImageGen tool and encoded as an 800 × 800 WebP at `public/images/profile.webp`. Replace it before publishing.

> Square studio photograph, temporary professional profile portrait for a developer portfolio. A fictional 25-year-old South Indian male software engineer, warm medium brown skin, dark brown eyes, neat voluminous wavy black hair, short neatly trimmed dark beard, smiling warmly with a little teeth showing. Wearing a simple black crew neck T-shirt with a black open overshirt. Head and upper chest portrait looking directly at camera, shoulders slightly angled, centered face. Top of hair sits 12 percent below top of frame. Seamless pale cool grey background. Modern editorial photography with a large softbox, beautiful natural skin detail, soft shadows, understated, photorealistic, crisp focus, no text or graphics.
