# Shuwen Kan’s personal website

This React and Vite project builds Shuwen Kan’s homepage. The page presents a short bio, research areas, selected publications, and experience. The publication cards and research areas stack on narrower screens. The site bundles Roboto Light and its SIL Open Font License.

## Work on the site

Use Node.js 20.19+ on the 20.x line, or Node.js 22.12 or newer.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite.

- Edit the bio, profile links, research topics, publications, and experience in `src/profile.js`.
- Update the page structure in `src/App.jsx` and the layout in `src/site.css`.

## Build and host

```sh
npm run build
npm run preview
```

The production site is in `dist/`. Serve it over HTTP to preview the React app. Relative asset paths support both a user site and a project subfolder.

### Publish with GitHub Pages

1. Keep the React source on `main`.
2. Build the site and push the contents of `dist/`, including `.nojekyll`, to the root of the `gh-pages` branch.
3. Under **Settings → Pages**, select **Deploy from a branch**, then choose **gh-pages** and **/(root)**.

After setup, updates publish when the rebuilt files are pushed to `gh-pages`. [GitHub Pages publishing guide](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

### Google Analytics

The public GA4 Measurement ID is set in `.env.production`. Update `VITE_GA_MEASUREMENT_ID` there if the Web data stream changes, then rebuild and publish. Analytics loads on `shuwenkan.github.io`. View visits in **Reports → Realtime**. [Google Analytics Realtime guide](https://support.google.com/analytics/answer/9271392?hl=en)
