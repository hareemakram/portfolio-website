# Hareem Akram · Portfolio

A 3D personal portfolio built with **Next.js 16**, **React Three Fiber** and custom GLSL shaders.

- A noise-displaced, iridescent "data orb" lives behind the page. It drifts with your cursor, reacts to scroll speed, and changes form and colour for each project in view.
- Projects are curated in `lib/projects.ts`. The **Index** section lists every public repo, fetched live from the GitHub API at build time, so new repos appear on the next deploy.
- Smooth scrolling (Lenis), preloader, custom cursor, film grain, scroll reveals; respects `prefers-reduced-motion`.

## Run locally

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # static export to ./out
```

## Deploy

Import the repo on [Vercel](https://vercel.com/new) (zero config), or host the `out/` folder anywhere static.

## Edit content

- Name, projects, copy, colours per project: `lib/projects.ts`
- About text and sections: `app/page.tsx`
- 3D scene and shaders: `components/Scene.tsx`, `components/shaders.ts`
