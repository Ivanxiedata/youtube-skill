# Package: nano-banana-3-layers (workflow step 2)

Made 2026-12-09 with `/yt-package` and `/yt-seo`, before the script. Facts: `research.md`.

## The viewer's moment (lesson L16)
- **Who** (`docs/voice.md`): someone at work who makes a poster, a slide image or a social post with an AI image tool; curious, not a designer or engineer.
- **The pain today (before):** the AI poster comes back with one wrong word in the headline; the picture is flat, so the only fix is to ask again, and the picture starts over (Google's "starting over", row 3; "flat images", row 6).
- **The moment they're paying for:** you ask Nano Banana 3 for layers, and the background, the objects and the text come apart (row 4); in a live text SVG file from the developer API or Google Flow app the headline is live text you retype yourself, without another model call (rows 6, 7, 9), while the beach and the bottle stay as they were (rows 5, 12). Like old cartoons once they drew characters on clear sheets over one background (S2, S3).

## The 10 titles
Thumbnail words (brand card): LEARN, GOOGLE'S, NANO, BANANA, 3, IN, 60, SECONDS; so no "learn", "Google", "60" or "seconds" in the title besides the topic's name ("Nano Banana 3").
Every title carries a digit (L21). `python3 .claude/skills/yt-package/title.py titles.txt` (alone).

| # | Title | Chars | Alone | Issues |
|---|---|---|---|---|
| 1 | **Nano Banana 3 Layers: Edit Text in an AI Image** | 46 | 94 | mobile (subject survives: "Nano Banana 3 Layers: Edit Text in an...") |
| 2 | Nano Banana 3: Fix One Word Without Remaking the Image | 54 | 94 | mobile; no "layers" (search 2) |
| 3 | Nano Banana 3 Layers Explained in 60 Seconds | 44 | 94 | repeats the thumbnail's "60 SECONDS" |
| 4 | Nano Banana 3: Edit Text in an AI Image, Keep the Rest | 54 | 94 | mobile; no "layers" |
| 5 | Nano Banana 3 Splits Your AI Image Into Layers | 46 | 94 | mobile; drops "when you ask" |
| 6 | Fix a Typo in an AI Image: Nano Banana 3 Layers | 47 | 94 | subject not first |
| 7 | Nano Banana 3 SVG: Retype Text in an AI Image | 45 | 98 | "SVG" is jargon for the viewer; drops "in the API or Google Flow" |
| 8 | Nano Banana 3 Layers: Background, Objects, Text | 47 | 94 | no viewer moment |
| 9 | Why Nano Banana 3 Layers Beat One Flat AI Image | 47 | 94 | "beat" is a comparison claim (voice.md) |
| 10 | Nano Banana 3: Edit One Layer of Your AI Image | 46 | 94 | mobile; no "text" (search 3) |

## Top 3 (with the thumbnail, `title.py --title "..." --thumb "LEARN GOOGLE'S NANO BANANA 3 IN 60 SECONDS"`)
| Title | Alone | Pair | Pair issues |
|---|---|---|---|
| **Nano Banana 3 Layers: Edit Text in an AI Image** | 94 | 66 | duplicate "nano, banana, 3" (the topic's name: allowed by the workflow, the brand card carries it); thumb-length (the brand card, owner's rule L7, L8) |
| Nano Banana 3: Fix One Word Without Remaking the Image | 94 | 66 | same pair issues; misses "layers" |
| Nano Banana 3: Edit Text in an AI Image, Keep the Rest | 94 | 66 | same pair issues; misses "layers" |

## Chosen
- **Title:** Nano Banana 3 Layers: Edit Text in an AI Image (46 characters; subject in the first 20; digit "3"). Besides the topic's name it repeats no thumbnail word.
  Condition (L26): "Edit Text" is the SVG's "editable text" (row 7) and the layers' "restyle text" (row 4 list); the description's lines 1-2 carry "when you ask" and "in the API or Google Flow".
- **Thumbnail (brand card):** `film/thumb.json` `{"learn": "LEARN GOOGLE'S", "topic": "Nano Banana 3"}` -> "LEARN GOOGLE'S NANO BANANA 3 IN 60 SECONDS"; picture: our poster coming apart into three stacked, slightly fanned clear sheets (beach, bottle, headline), no words on it (brand: "no words except a stamp-like label"); the mascot in the costume, a cartoonist's amber beret, eyes on the viewer.

## The 3 searches (`/yt-seo`)
| Search | Its words in the title | Its words in description lines 1-2 |
|---|---|---|
| nano banana 3 | "Nano Banana 3" | line 1 "Nano Banana 3" |
| nano banana 3 layers | "Nano Banana 3 Layers" | line 1 "Nano Banana 3 ... layers" |
| edit text in ai image | "Edit Text in an AI Image" | line 2 "edit text in an AI image" |

## Description drafts (lines 1-2; the finish step copies them, L26: each carries its condition)
1. Nano Banana 3, Google's image AI (Dec 8, 2026), splits a finished picture into layers when you ask: the background, the objects and the text.
2. To edit text in an AI image without remaking it, ask for an SVG file in the API or Google Flow: the headline is live text you retype yourself.
