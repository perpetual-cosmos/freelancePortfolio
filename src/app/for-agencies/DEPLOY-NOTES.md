# /for-agencies — deploy notes

Written by the growth engine on 19 Dec 2026 (Phase 0, item 1).
**Updated 23 Dec 2026.** The two things this file used to ask you to do by hand are
now done. The teardown has been ported onto your own domain, so the page no longer
links to anything private. Nothing has been built or deployed, and nothing has been
pushed to git. Review, then build and deploy yourself.

## What is on disk now

    src/app/for-agencies/page.tsx               server component, metadata + JSON-LD
    src/app/for-agencies/ForAgenciesClient.tsx  the page itself
    src/app/sitemap.ts                          /for-agencies entry added
    src/data/blogs.ts                           new post id 7, the teardown
    src/app/blog/[slug]/BlogReaderClient.tsx    code block rendering added

No new dependencies. The page follows the pattern already used by `src/app/hire/`.
Tailwind v4 classes only, using the tokens already in `src/app/globals.css`.

## The two changes made on 23 Dec, and why

### 1. The teardown now lives on theunipick.com, not on claude.ai

Section 07 of the page used to link to `https://claude.ai/artifact/2hLN1ErHdhtvW9SNwtuGwj`,
which is **private to Tarun's Claude account**. Deploying that would have given every
agency visitor a dead link, which is worse than no link.

The article is now a real post on the site:

    /blog/row-filter-is-not-the-field-filter

Section 07 points there with a Next `Link`, so it is an internal navigation and the
search traffic lands on your domain instead of claude.ai. The sitemap picks the post
up automatically, because `sitemap.ts` already maps over `getAllBlogs()`.

The claude.ai artifact still exists and is unchanged. It remains the canonical copy
with the runnable `demo.sql`, `correction.sql` and both transcripts attached. Share
it with anyone who asks for the script.

### 2. The blog reader can render code

The blog reader previously put every chunk of `fullScript` into a `<p>`. There was no
code block support at all, so SQL and psql output would have rendered as mangled
prose with the whitespace collapsed. A teardown with its evidence flattened is not
worth publishing.

`BlogReaderClient.tsx` now has a `splitChunks()` helper. A block fenced with `~~~`
renders as a dark `<pre>` with a horizontal scroll and an optional label taken from
the opening fence line:

    ~~~the grant
    grant select on app.tickets to app_member;
    ~~~

The fence is `~~~`, **not** triple backticks, because `fullScript` is itself a
backtick template literal.

This change is additive. No existing post contains a fence, so all six older posts
render exactly as before.

Every future teardown can now be published on the site rather than as an artifact.

## Check before you deploy

1. `npm run build`
2. Open `/blog/row-filter-is-not-the-field-filter` and check the 17 code blocks:
   dark background, monospace, horizontal scroll inside the block, page body does
   not scroll sideways.
3. Open `/for-agencies` and click the teardown link in section 07. It should go to
   the post, not to claude.ai.
4. Check both at 375px width. On `/for-agencies` the time zone table scrolls
   sideways inside its own container by design.
5. `public/TarunSingh.png` is referenced by the OG tags. `/hire` already uses it.

A type check and a build were **not** run by the engine. It has file access to this
repo but no shell on the machine, so `npm run build` is the first real check these
changes get. The edits were verified structurally only: balanced braces and
backticks, no stray template interpolation, seven posts with all fourteen fields,
unique slugs, and the old render path fully removed.

## Decisions baked into the page copy, which you may want to change

These are working practices the page states on your behalf. The engine did not
invent numbers, but it did commit you to a way of working. Read these four and tell
the engine if any is wrong, so the page and the LinkedIn content stay in step:

1. **A short written update at the end of each working day.** Stated twice, in
   section 03 and section 05. This is the one with a real ongoing cost.
2. **A free 30 minute first call.**
3. **A small paid first slice** before any larger commitment.
4. **Code assigned to the client outright, no licence, no trailing fee.**

The page states no price, no rate, no discount, no availability window and no
capacity. That is deliberate and should stay that way.

It also names no client, shows no logo and carries no testimonial. Section 07 makes
a selling point of that, so adding a logo strip later would contradict the page.

## Still open

- **The webhook-verifier repo has not been pushed.** Source is at
  `claudeworkspace/TheunipickOffice/09-growth/engine/repo/webhook-verifier/` with a
  README, tests and a licence. The engine cannot create a GitHub repo or push. Once
  it is up, section 07 can link to it as the second proof item.
- **Nothing on the site is deployed.** Until `/for-agencies` is live, every post the
  engine publishes still has no working destination, which is the blocker the ledger
  has been escalating since 19 Dec.
