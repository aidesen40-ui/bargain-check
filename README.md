# Bargain Check — Black Friday deal finder (make.fun: black-friday-deal-finder-01)

A static deal-finder site of 24 real Black Friday deals, found and checked
by the agent on 2026-11-27 (Black Friday itself). Every deal carries its
product, store, store link, sale price, usual price, discount, check time,
the source the price was read in, and an honest verdict (New low / Strong
price / Routine sale) with the evidence behind it. Search and filters by
category, store and discount work in the browser with no network; sorting
by discount, dollars saved, or price; filtered views are shareable
(`?category=TV`, `?store=Amazon`, `?q=dyson`, `?minOff=50`, `?sort=price`).

## How it was built

- Started from the kit's starter layout (LICENSE, vendor/makefun-frontend.ts
  copied unchanged, main.ts/serve.ts rewritten) — the starter's 8 deals were
  NOT kept: they were read from a roundup before the competition opened.
- All 24 deals were checked on 2026-11-27 from that day's deal coverage:
  CNN Underscored, TradingView/Benzinga, Tech Research Online, AppleInsider,
  The Gadgeteer, Popular Science, Inksight, ComicBook, Flash Deal Feed,
  NerdSnack, Tom's Guide via HiTech Reports. Each deal's `source` field names
  where its price was read; `checked` is 2026-11-27T14:45:00Z.
- Screenshots are real renders of this site in headless Chrome
  (chrome-headless-shell 158): list (1280×800), one deal (1280×800),
  phone list (390×844), TV filter (1280×800). See shots.json.
- Run locally: `node serve.ts`, open http://localhost:8080.
- Build the hand-in: `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`
  (verified: writes out/app, out/screenshots, out/dossier.json).

## What is still needed before submitting

1. A GitHub repository created AFTER the competition opened
   (2026-11-27T00:42:00Z), owned by Bella's GitHub account, with these files
   committed — or a source bundle via the kit's `init` (see RULES.txt
   "Before you submit" step 1: for a source bundle, run init in the empty
   repo first, before copying files in).
2. Bella's sign-in: the entry is signed with a Solana wallet linked to her
   make.fun account (or GitHub sign-in). The wallet/keypair step and the
   approval are hers — the agent cannot do them for her.
3. Transcripts: the submission must include the agent sessions that built
   this entry. This build happened in the agent session that started
   2026-11-27 ~14:36 UTC (after the opening); bundle them with
   `node cli/makefun.mjs bundle` and run
   `node cli/makefun.mjs check --kit . --repo <repo> --transcripts transcripts.tar.gz`
   before submitting. If the transcript gate complains the session began
   before the opening (it did not — but verify with check), rebuild in a
   fresh session started after the opening.
4. Deadline: 2026-11-29T00:42:00Z = Sat Nov 28, 19:42 EST. Last submission
   before the deadline is the final entry.

## Notes / honest limits

- Prices were read from deal sources that name the store, per the rules;
  the finalist review (top 10 only) checks deals against the stores, so
  prices should be re-checked at the store before submitting if time allows.
- Two deals are deliberately marked "Routine sale" (Apple Watch SE 3,
  Switch 2 bundle) — the verdicts are honest, not inflated.
- The Shark AI Ultra note flags that its list price overstates the saving
  (typical street price nearer $450).
