# Ajay Kumar portfolio

A single-page Next.js App Router portfolio for graphic design and video editing. The checked-in project includes the complete source, local fonts, generated concept artwork and playable sample clips.

Toolkit brand artwork comes from [SVG Logos by Gil Barbara](https://github.com/gilbarbara/logos).

## Run this project

Use Node.js 22 or newer. From this directory, run:

```sh
npm ci
npm run dev
```

Open [the local portfolio](http://localhost:3000). Run `npm run typecheck` and `npm run build` to check the production build. Start that build with `npm start`.

## Equivalent scaffold commands

These commands document the original setup and are useful when starting from an empty destination. Use the supplied source files and `package-lock.json` to reproduce this project.

```sh
npx create-next-app@15 ajay-portfolio --typescript --app --use-npm --no-tailwind --no-src-dir --import-alias "@/*" --yes
cd ajay-portfolio
npm install three@^0.179 @react-three/fiber@^9 @react-three/drei@^10 gsap @gsap/react lenis framer-motion react-hook-form @hookform/resolvers zod @fontsource-variable/syne @fontsource-variable/inter
npm install -D tailwindcss@^3 postcss autoprefixer @types/three@^0.179
```

## Customize

- Set the palette in `app/globals.css` and mirror the values in `tailwind.config.ts` where Tailwind utilities need them.
- Replace the locally hosted Syne and Inter files in `app/fonts/` and adjust the variables in `app/layout.tsx` if the typefaces change.
- Edit `lib/data.ts` and replace the concept artwork and demo clips in `public/media/`. The About portrait uses `public/media/ajay-kumar-black-and-white.webp`. The supplied clips are silent motion studies made from generated stills. Add captions to the showreel for any replacement video containing dialogue or other meaningful audio.
- Fill in verified metrics, replace the sample testimonials with quotes you have permission to publish, and add your actual social profiles in `lib/data.ts`.
- Add your qualifications to `education` and earlier projects to `pastWork` in `lib/data.ts`. Past projects are grouped by category. Selected Work uses the separate `projects` list and its category filters.
- Update the page title, description and Open Graph media in `app/layout.tsx`. Set `NEXT_PUBLIC_SITE_URL` to your canonical domain.
- Copy `.env.example` to `.env.local` and set `CONTACT_FROM`, `CONTACT_TO` and `RESEND_API_KEY`. The sender must be on your verified email domain. The form shows a delivery error until the provider is configured.

## Deploy on Vercel

Import this folder as a Next.js project. Use the default Next.js build and add the same environment variables in the Vercel project. Keep the regular server build enabled so `POST /api/contact` can deliver email. Submit a test brief to your own configured inbox after deployment.
