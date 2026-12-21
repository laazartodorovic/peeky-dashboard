# Peeky demo

A competitor ad research tool. Peeky finds a brand's rivals, reads the ads they're running and suggests which kinds of ad to make first. This is the demo version, with three brands stored in the repo.

**[Open the live demo](https://peeky-demo.vercel.app/overview)** · [Read the case study](https://www.lazartodorovic.com/peeky)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/dark.webp">
  <img src="docs/light.webp" alt="Peeky's overview: what to do next, and ten rivals by their live ads">
</picture>

I'm Lazar Todorovic, a product designer. I designed Peeky and built it with Claude Code: the design decisions are mine, and most of the code was written by AI under my direction.

## Worth a look

- **An overview that starts with advice**, not charts: `src/screens/overview.tsx`.
- **Fifty kinds of ad, ranked for one brand**: `src/lib/format-rating.ts` ranks them, `src/screens/formats.tsx` shows them.
- **A script you can edit where it stands**, with no edit mode: `src/screens/concept-edit.tsx`.
- **A competitor page in the rival's own color**, tuned so the text stays readable: `src/screens/rival-colour.tsx`.

## Pages

| Address | What it shows |
| --- | --- |
| `/` | Coming soon, the waitlist, and the way into the demo |
| `/overview` | What to do next, the rivals, and what was found about them |
| `/brand` | The brand's overview, editable |
| `/formats`, `/formats/[id]` | Fifty kinds of ad, ranked for the brand |
| `/concepts`, `/concepts/[id]` | Ad ideas with their full scripts, editable |
| `/competitors/[name]` | One rival: its ads, offers, reviews and creators |
| `/settings` | The name on the profile, and the theme |

Edits stay in the browser they were made in. Nothing here signs anyone in, scans a site or calls a model.

## Run it

Needs Node 24.

```bash
npm install
npm run dev
```

It opens on http://localhost:47232.

```bash
npm run lint && npm run typecheck && npm test && npm run build
```

The waitlist sends each email to `WAITLIST_WEBHOOK_URL` (see `.env.example`). Without it, emails go to a local `waitlist.txt` in development, and a live site says the waitlist isn't open.

## Where things are

- `src/app`: the routes, and the waitlist action
- `src/components`: fills each screen from the stored brand
- `src/screens`: how everything looks
- `src/models`: what each screen needs to know
- `src/content`: the brands, their rivals and the scripts
- `src/lib`: ratings, links and text helpers
- `tests`: ratings, review scores and concept edits
