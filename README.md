# The Signal Observatory

[Explore the 3D portfolio](https://maillesmachiana.pages.dev/) · [Open the quick-read edition](https://maillesmachiana.pages.dev/short)

The Signal Observatory is Mailles Machiana’s interactive portfolio. The 3D gallery takes visitors through project stories set between Maputo and Canada. The `/short` route presents the same work as a 2D portfolio and serves as a fallback when WebGL is unavailable.

The project uses React, TypeScript, Vite, and Three.js. Both routes draw from `src/data/portfolio.ts`. The 3D scene includes cel-shaded lighting, painted murals, and optional audio that starts muted.

## Develop locally

```sh
npm ci
npm run dev
npm run typecheck
npm run build
```

Vite builds to `dist`. The Cloudflare Pages SPA fallback is defined in `public/_redirects`.
