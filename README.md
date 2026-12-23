# Wayfinder Notebook 2026

An interactive year in review of AI and media by Ezra Eeman, with 38 Wayfinder editions, 12 analyses and personalised notebook export.

The site is a self-contained static web app. Publish the repository root from the main branch through GitHub Pages. No build step or server-side database is needed.

To preview locally, serve this directory with a static web server. The explorer uses relative asset paths, so it works on the project Pages URL and on a custom domain. Saved items and notes remain in the reader's browser. The PDF export uses the browser's print dialog.

The Wayfinder editorial content, cover artwork and branding belong to their respective rights holders.

## Video essay

The standalone film page is `film.html`. Set `VIDEO_URL` at the top of `film.js` to the full (embeddable) YouTube or Vimeo share URL. Keep the Vimeo privacy hash if present. The external player loads only when a viewer selects Play film. Until a link is configured, the draft page displays a coming-soon message.
