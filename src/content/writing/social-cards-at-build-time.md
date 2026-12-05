---
title: "Every page gets its own social card"
metaTitle: "Social cards at build time"
description: "How this site renders a 1200×630 card for every page during the build — the layout bug that taught me how satori measures boxes, the font tradeoff, and what a generated card still cannot prove."
date: "2026-12-04"
readingTime: "6 min"
---

Most people will never open this page. They will see a rectangle in a chat window or a feed: a title, a name, maybe one number. That rectangle decides whether the page gets opened at all. For a site whose whole argument is "measure before claiming", using one generic image for every URL was a bad first sentence.

So the site now draws a card for every page. Not at request time — there is no request time on GitHub Pages — but during `astro build`. This post is about how that works, the bug that cost me an evening, and the parts that remain unproven.

## A static site needs static images

The obvious options were all wrong. Rendering cards on demand needs a server. Running a headless browser over fifteen pages is possible, but it drags a ~300 MB dependency into CI to draw text on a rectangle. Hand-drawing each card means fifteen files that drift the moment a project changes.

The option that fit: render each card from the same data that builds the page. [Satori](https://github.com/vercel/satori) takes a subset of CSS laid out as objects and returns SVG; [resvg](https://github.com/thx/resvg-js) rasterises that SVG to PNG. Both run in Node, so the build produces the images the same way it produces the HTML.

The card is described by one small interface:

```ts
export interface OgCardProps {
  eyebrow: string;            // "LLM systems · Case study"
  title: string;              // the page's own title
  stat?: { value: string; label: string } | null;
  footerLeft?: string;        // "Case study" / "8 min read"
  index?: string;             // "03"
}
```

Five fields. Every card is generated from data that already exists for the page, which is the point: no second copy of the title, no separate design file to forget.

## The fonts are part of the contract

The browser version of this site ships three families as WOFF2: Instrument Serif for display, Inter for text, JetBrains Mono for metadata. The renderer wants font buffers it can outline itself, so the card pipeline carries its own TTFs — about 1.1 MB committed under `src/assets/fonts`, used at build time and never sent to a visitor.

Variable font files worked without special handling; I registered one weight per family and let the layout use size and colour for hierarchy instead of weight. That is a design decision as much as a technical one. A card with four competing weights looks like a slide. Serif title, mono caption, one accent colour, and a hairline rule does more with less.

## What a card has to say

At 1200×630 there is room for four facts: who, what kind of page, what it is called, and one number worth trusting. The hierarchy is fixed:

- The name, top left, in small mono capitals.
- The category, top right, in the accent colour — "LLM systems · Case study", "Writing · 30 Nov 2026".
- The title, set in 52–82 px serif depending on length.
- A single statistic in accent, with a mono label underneath it.
- The URL and a two-digit index along the bottom, above a hairline.

The statistic comes from the case study's own evidence: `coverStat` when a project defines one, otherwise the first item in its evidence array. The card cannot claim a number the page does not already make.

## The missing footer

The first build produced fifteen PNGs at exactly 1200×630, and every one of them was missing its footer. Not clipped by a few pixels — the whole bottom strip with the URL and index was gone.

The bug was a box-model assumption. I declared a 1200×630 frame with 64 px of padding:

```tsx
row({
  width: '1200px',
  height: '630px',
  padding: '64px',
  // ...
});
```

Satori measured that width and height as the content box, the way CSS does by default. Padding therefore grew outward: the real layout was 1328×758, while the SVG viewport stayed clipped at 1200×630. Everything below y = 630 — the footer — fell outside the frame. The fix is one line:

```tsx
boxSizing: 'border-box',
```

I only found it because the failure was measurable. Rendering a card is deterministic, so I could crop the bottom 70 pixels, threshold them, and ask how much light text was present:

```bash
magick card.png -crop 1200x70+0+525 +repage -threshold 40% \
  -format "%[fx:mean]" info:
```

Zero. Not "faint" — zero, in every card. That ruled out colour and contrast and pointed at geometry. A second probe with OCR on the same band confirmed the footer text existed in the layout but not in the image.

A drawing deserves a unit test too. Cropping a band and asserting "there must be ink here" is crude, but it catches the class of bug that a type checker cannot: content that is laid out and then thrown away.

## Type that fits without measuring

Titles range from "IntelliReview: hybrid code review with deterministic analysis plus LLM agents" to a ninety-six character essay title. Rather than measure text at build time, the renderer picks from four size buckets by character count — 82 px up to 30 characters, 70 up to 55, 60 up to 80, 52 beyond that — and clamps at three lines.

That is a constraint on the writer as much as the code: if a title does not fit at 52 px over three lines, the title is too long. Predictability beats cleverness here. Every card is generated fresh on every build, so a change to a project's tagline or a post's title flows into its card automatically; there is no cache to invalidate and no stale image to notice six weeks later.

## One endpoint, fifteen files

The whole pipeline is a single Astro endpoint that enumerates every page:

```ts
export async function getStaticPaths() {
  const posts = await getPosts();
  return [
    ...staticCards,  // home, work, writing, about, experience, contact
    ...projectCards, // one per case study
    ...postCards,    // one per writing entry
  ];
}

export const GET: APIRoute = async ({ props }) => {
  const png = await renderOgCard(props.card);
  return new Response(new Uint8Array(png), {
    headers: {
      'Content-Type': 'image/png',
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  });
};
```

Because the site is fully prerendered, each route becomes a real file under `dist/og/`, and each page points its `og:image` at its own card. A crawler fetches the image once and caches it; a visitor never downloads it, because it only exists in metadata.

The writing cards read from the content collection, so a new post produces a card the moment it produces a page. This one included.

> **Update, December 2026:** the accessibility page has since received its own card (`/og/accessibility.png`) — sixteen cards in total — and the legacy shared `og-card.png` has been retired, so no page on the site falls back to a generic image any more.

## What the cards do not prove

A generated card is not a designed card. The renderer can guarantee that the title, the category and the statistic are present and inside the frame. It cannot tell you whether the result is any good. I verified presence with pixel probes and OCR; I have not built visual regression tests, and "the footer has ink" is a long way from "the footer looks right".

Three more honest limits:

- I have only tested Latin text. Right-to-left scripts and CJK shaping go through the same renderer, and I have not checked what they do at these sizes.
- Social platforms cache aggressively. If the card design changes, old shares keep the old image — sometimes for months. The immutable cache header is correct for the file and irrelevant to the feed.
- There is no experimentation. I have no data on whether these cards earn more clicks than the generic one did, because this site does not track clicks.

The cards make a claim about the site, not about their own performance. That distinction matters on a portfolio that argues for measured claims; a nicer share image is not evidence of anything except attention to detail.

## The takeaway

Metadata is interface. The card is the first page most readers see, and generating it from the same data as the page is the only way to keep the two from drifting apart. The bug that almost shipped — a footer outside the viewport — is the kind of thing that survives code review and dies to a pixel probe. Drawings deserve assertions too.

If you paste this page into a chat, the rectangle you see was measured, rendered and clipped in a build that also wrote the HTML you are reading. That is a small thing to get right. It is also the first thing most people will judge.
