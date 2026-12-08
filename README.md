# CTOP website

This is the Eleventy migration of the Compiler Technology to Optimize Performance website.

## Develop

```sh
npm install
npm start
```

Build the publishable site with `npm run build`. Eleventy writes the generated site to `docs/`, and preserves the former public page paths such as `/pages/people.html`.

Content lives in `src/pages/`; downloadable papers, tool archives, and images live under `src/assets/` and are copied to the published site unchanged.
