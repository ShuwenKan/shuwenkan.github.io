# Shuwen Kan’s personal website

This React and Vite project builds the One-Screen Overview homepage. About and Research sit side by side above Selected Publications on wide screens. The sections stack on narrower screens. The site bundles Roboto Light and its SIL Open Font License.

## Work on the site

Use Node.js 20.19+ on the 20.x line, or Node.js 22.12 or newer.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite.

- Edit the bio, profile links, research topics, and publications in `src/profile.js`.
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

### Enable Google Analytics

Create a GA4 Web data stream for `https://shuwenkan.github.io/`. Set `VITE_GA_MEASUREMENT_ID` to its `G-…` Measurement ID in the environment that runs `npm run build`, then publish the new build. Analytics loads on the public hostname when it has a valid ID. Use **Reports → Realtime** to verify collection after deployment. [Google Analytics setup guide](https://support.google.com/analytics/answer/14183469?hl=en)
