# Renga Nathan · Freelance portfolio

## Run locally

```sh
npm ci
npm run dev
npm run lint
npm run typecheck
npm run build
npm run preview
```

The build goes to `dist/`. Serve it at the domain root. The included `public/_redirects` covers direct case-study URLs on Netlify. On other static hosts, route unknown file paths to `/index.html` so case-study URLs work on refresh.

## Content and assets

- Edit the home copy, experience link and contact prompts in `src/App.tsx`. Update the recipient and project or service details in `src/projects.ts`. Project slugs make up the shareable URLs under `/work/`.
- The portrait comes from the image used on [Renga’s reference portfolio](https://iam-renga.vercel.app/). The experience section on that site identifies the Vivant360 role and describes the frontend work. The public [GitHub profile](https://github.com/Renganathan21) lists the inquiry address.
- `public/media/` stores optimized browser captures of the [Sipfinity mixer](https://sipfinity.netlify.app/mix-drink) and the [Dentalist landing page](https://dental-appoitment-app.netlify.app/). The cases describe what is visible and which features remain unverified. The FormX preview is a cropped [public browser-test fixture](https://github.com/Renganathan21/formex/tree/main/tools/browser-tests/tests/__screenshots__) with synthetic data. The [FormX repository](https://github.com/Renganathan21/formex) documents the scope, benchmark method and remaining performance targets. The wedding case describes the work without publishing private assets or linking to the original.
- `src/Work.tsx` contains the project gallery and reusable case-study elements. `src/EngineeringCase.tsx` covers product leadership, workflow automation, and AI work at Vivant360. `src/Writing.tsx` features the [official publisher listing](https://store.pothi.com/book/renga-nathan-when-we-meet-again/) and book cover. Styles live in `src/App.css` and `src/index.css`.
- Visitors can enter a project goal, timing and an optional site link in `src/Contact.tsx`. Opening an email draft or copying the brief includes the project that led them there. There is no submission endpoint.
- Set `VITE_SITE_URL` to the final HTTPS origin before building for outreach. This makes the Open Graph image URL absolute. Preview the card on the actual public URL before sharing. Replace `public/social-preview.png` when the hero changes.

## Motion

The homepage uses one viewport-level illustration stage. As section markers enter view, `src/journey.ts` swings the guide into the space reserved for that section. A landed figure scrolls with its heading. The six locally stored WebP poses in `public/avatar/` cover swinging, coding, reading, explaining a workflow, sketching a website, and checking a drink order. The detail routes select an illustration to match their subject. Deep links and large scroll jumps settle directly at their destination.

Animation frames run only during a scroll update, a layout change, or a brief swing. Pausing the animation or choosing reduced motion displays the illustrations in their respective sections.


## Art direction

The typography and chapter structure use Renga’s engineering and published writing as one editorial story. Research included the [Siena Film Foundation case study](https://www.awwwards.com/siena-film-foundation-case-study.html) for a subject-driven visual language, [Lusion’s Oryzo AI](https://www.awwwards.com/sites/oryzo-ai) for a recurring visual motif, and [Guillaume Azadian’s work index](https://guillaumeazadian.com/work) for concise project evidence.

The home page links to expanded local pages at `/product`, `/experience`, and `/writing`. Case studies stay under `/work/:slug`. Optional repository, demo, and publisher links live on the detail pages.
