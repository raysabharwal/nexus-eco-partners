# Nexus Eco Partners

The below approach over complicates what needs to be done......


Run `node build.mjs` with Node 24 to bundle the frontend and Google Forms relay into a single Cloudflare Worker module at `dist/server/index.js`. Deploy the module on the same origin as the site. Static hosting alone cannot process inquiries.

The browser posts to /api/inquiry. The Worker forwards the five inquiry fields to Google Forms and returns HTTP 204 only after receiving Google's confirmation. Errors preserve the visitor's answers. Google Forms manages the linked spreadsheet and notification settings separately.
