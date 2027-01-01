# Rupam Kumar | Portfolio

My portfolio as an engineer moving from rotating machinery to data and machine learning.

**Live:** [rupamkumar.vercel.app](https://rupamkumar.vercel.app)

![Home page with a 3D neural network behind the headline](docs/preview.jpg)

## What is inside

- **3D hero.** 8,000 particles morph from a turbine rotor into a neural network, in one custom GLSL shader.
- **Projects you can touch.** Each project has a small interactive preview. RouteWise, for example, runs Dijkstra in the page.
- **Technology constellation.** Hover or focus a technology to see what I use it with.
- **Contact form.** Inline validation, and a fallback to your email app if sending fails.

## Built to hold up

- Phones and low-core machines get 3,000 particles and a lower pixel ratio.
- `prefers-reduced-motion` turns off smooth scrolling and scroll animation, and keeps the scene still.
- The page still works without WebGL2. The 3D scene is loaded separately, after the page.
- Previews that are illustrations, not live model output, say so on the page.

## Stack

Next.js 16, React 19, TypeScript, Tailwind CSS 4, Three.js with React Three Fiber, GSAP ScrollTrigger, Lenis and Framer Motion.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

| Path | What it holds |
|---|---|
| `src/data/` | Page content: projects, roles, stack, resumes |
| `src/components/stage/` | 3D scene and scroll timeline |
| `src/components/projects/` | Interactive project previews |
| `src/app/` | Page, layout and global styles |
