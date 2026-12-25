# Portfolio of Iqbal Setiawan

The source of my portfolio site: a home page, three case studies, a CV that prints on one page, and a small live chat you can try.

**Live:** https://iqbalsetiawan.vercel.app

## Stack

- [Astro](https://astro.build) with static output and TypeScript in strict mode
- Tailwind CSS v4
- React islands only where there is interaction: the live chat demo, the contact mascot, and the phone menu
- [Motion](https://motion.dev) for animation

## Decisions

- **Little JavaScript.** Pages are static HTML. React runs in three islands: the chat demo loads once the browser is idle, the contact mascot when it scrolls into view, and the menu only on phones.
- **Content apart from markup.** All copy about me and my work lives in typed files in `src/data/`.
- **One mascot, drawn in code.** It is a hand-written SVG, and it plays the agent in the live chat: it watches you type, then types back.
- **Print is a layout too.** Printing the home page or `/cv` gives a one-page A4 CV, built from the same data as the site.
- **Honest chat.** It has no AI and no backend, and says its answers are preset. Both sides run in your browser.
- **Accessibility.** Keyboard operable, visible focus, new messages are announced once, and motion is reduced when the system asks for it.

## Structure

```text
src/
  assets/work/   screenshots, optimised at build time
  components/    Astro components and React islands
  data/          typed content
  layouts/       document head and shared page chrome
  pages/         home, case studies, CV, robots.txt
  styles/        design tokens and global styles
```

## Commands

Requires Node 22 and pnpm.

| Command             | Does                         |
| ------------------- | ---------------------------- |
| `pnpm install`      | Install dependencies         |
| `pnpm dev`          | Start the dev server         |
| `pnpm check`        | Type check                   |
| `pnpm format`       | Format with Prettier         |
| `pnpm format:check` | Check formatting             |
| `pnpm build`        | Type check, build to `dist/` |
| `pnpm preview`      | Serve the build              |

## Deployment

Set `SITE_URL` to the public address when building:

```sh
SITE_URL=https://your-domain.example pnpm build
```

It turns on canonical links, the social share image, and the sitemap. Without it the site still builds and works.

## Rights

The code is here to be read. Product names, logos, and screenshots belong to their owners.
