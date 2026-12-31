# RankHive homepage

This is the editable React, TypeScript, and Vite project for the latest RankHive homepage. It includes the high-resolution hero slides, restored hover effects, and unlinked CTA buttons. The Services and Free Tools dropdowns link to sections on the same homepage.

## Open in Antigravity

Extract the ZIP and open the `RankHive-Homepage-Source` folder as a project. Use Node.js 22.12 or later. In the project terminal, run:

```sh
npm ci
npm run dev
```

Open the local URL Vite prints in the terminal.

## Where to edit

- `src/App.tsx` contains the homepage sections, copy, dropdowns, carousel, and sample audit.
- `src/index.css` contains styles, hover effects, and animations.
- `public/rankhive/` contains the photos, logo, and platform icons.
- `public/licenses/` contains the bundled font licenses.
- `dist/` contains the static build. Run `npm run build` to regenerate it after changes. Serve it at the root of a static host so image paths resolve.

The audit uses sample data. The restored CTA buttons are intentionally unlinked. Local development needs no service credentials or environment variables.
