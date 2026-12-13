# Andreea-Patricia: design system

One mind, many rooms. Every room shares these rules so the site feels like one place, not a template.

## Name
Always **Andreea-Patricia** (two e's, hyphen). No surname anywhere on the site.

## Mood
Dark, cozy, handmade. Maximal but never messy. Every animation has a reason (it reveals something).

## Colour
Neutrals are tinted toward dark red so nothing looks grey-blue or "default".

| Token | Value | Use |
|---|---|---|
| `--ink` | `#120d0e` | page background |
| `--soot` / `--soot-2` | `#1b1315` / `#251a1d` | panels, cards |
| `--ash` | `#9a8d90` | secondary text (contrast 6:1 on ink) |
| `--bone` | `#efe8e5` | main text |
| `--oxblood` | `#7b1e2b` | signature colour, the star |
| `--blood` / `--ember` | `#a8344a` / `#c9566f` | glows, highlights, links |
| `--plum` | `#5a2f5c` | music / vinyl room |
| `--moss` | `#2f4a3a` | bookshelf room only |
| `--walnut` | `#5b3b2b` | sketchbook room |
| `--corn` | `#e8c84a` | **only** Corn the duck. No other yellow, ever |

Rules
- Dark red and dark green never appear in the same room.
- Inside a room, one accent hue only. Shadows are tinted with the room's accent, never plain black.
- Never use colour alone to carry meaning (warnings say what they mean in words too).

## Type
- **Georgia**: headings and body (the anchor).
- **Andreea Hand** (her handwriting): notes, labels, captions, the entry line. Minimum 20px.
- **ui-monospace**: the Code & Robots room only.
- No thin weights on small text. Body is 400 at 17px or larger.
- Quote marks hang outside the text (`.quote`). Highlights stick out past the words (`mark`).

## Motion
- Animate `transform` and `opacity` only. Target 60fps, never below 24fps; the starfield is capped at 30fps.
- Easing: `--ease` (`cubic-bezier(.22,.8,.24,1)`) for entrances, `ease-in-out` for loops.
- Gradients use eased (multi-stop) ramps, never a single linear ramp.
- Groups that overlap fade as one group (fade the wrapper, not each child).
- `prefers-reduced-motion` turns off orbiting, typing and twinkling. The CV page has no motion at all.

## Interaction
- Everything is reachable by keyboard; the focus ring is never removed (2px bone ring, 3px offset).
- Button text never wraps (`white-space: nowrap`).
- Nothing scrolls sideways. Full-height areas use `svh`, not `vh`.
- Stars (not hearts): visitors star things; stars live only in their own browser (localStorage) and form a personal constellation.
- Sound is opt-in, off by default, generated in the browser (no copyrighted audio).

## Privacy
- No surname, school name, town, gym name, photos of the home or contact details.
- Plushie photos are cut out from their backgrounds.
- Contact: none at launch ("Want to talk? Find me in person.").
