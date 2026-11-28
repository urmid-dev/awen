# Awen with Hotel

**Version 2 · saved 2026-11-28** · adds the hotel check-in scenario to [Awen New Design](https://github.com/Kelly-YUTONG/awen-v2/tree/awen-new-design) (version 1, on the `awen-new-design` branch).

The Awen v2 front end with both scenarios: fast-food order and hotel check-in. This repository holds the design system (tokens, component styles, illustrations, icons) and the clickable prototype. The prototype runs on mock data; the backend (speech recognition and AI replies) will be added later.

To run it on your computer, clone the repository, then in its folder run:

```bash
python3 -m http.server 8000
```

and open `http://localhost:8000/prototype/` in your browser. That address only works on the computer running the server, so it is not a link here. Opening `prototype/index.html` straight from GitHub shows its code, not the app.

Open `overview.html` to see everything on one page, or `prototype/index.html` to click through the app (use the **DEV · PAGES** button to jump to any screen; the hotel screens are in the last group).

## What changed since version 1

- **Hotel check-in scenario**, same flow as fast food: two intro scenes (dusk street, hotel entrance), a to-do memo, the conversation at the reception desk, wrap-up and feedback.
- **Jordan's second outfit:** a rust blazer over a cream shirt, name badge, hair in a bun, no cap. Raised arms have full sleeves with a cream cuff.
- **Scenarios are data:** sign-up, Home, Feedback history and the review card all work for both. The hotel card is no longer "Coming soon".
- **Traveler walks the way they face:** the intro walk-in now moves right to left (this also changes the fast-food station scene).
- Tokens and component styles are unchanged.

## What's inside

| Path | What |
| --- | --- |
| `tokens/tokens.css` | Every colour, type size, spacing, radius and shadow as CSS variables. The source of truth. |
| `tokens/tokens.json` | The same tokens as data, ready to import into a design-system tool. |
| `components/components.css` | The component styles from the prototype (buttons, cards, memo, dialogue box…). |
| `illustrations/` | 23 vector illustrations (SVG): 14 fast food and shared, 9 hotel. |
| `icons/` | 15 line icons, 24 × 24 (SVG). |
| `prototype/` | The full clickable prototype at this version. |
| `overview.html` | Visual overview of all of the above. |

## Scenarios

| | Fast-food order | Hotel check-in |
| --- | --- | --- |
| Place | Awen Burger, in the station | Awen Hotel, at dusk |
| Intro scenes | City → train station → shop front | Dusk street → hotel entrance |
| Memo title | Order list · 3 items to get | To-do list · 3 things to do |
| Tasks | A beef cheeseburger · A cola · Medium fries | Check in and show your ID · Ask for a quiet room · Ask when breakfast is |
| Jordan | Cap and apron at the counter | Blazer at reception; hands back the passport with the key card |
| Done line | "Jordan got your whole order." | "You're all checked in. Sleep well!" |

Both scenarios share the same three levels (Beginner: hints + transcript, Intermediate: transcript only, Advanced: no support), the two-level hints and the feedback layout.

## Principles

1. **A cozy travel game, not a classroom.** Warm peach and orange, flat vector scenes, a friendly character. Mistakes are coaching, so nothing is red.
2. **Least information per screen.** Each screen does one job; anything repeated is removed. The user should know what the page is for at first glance.
3. **Five type sizes only, nothing under 13 px.** 48 / 36 / 24 / 16 / 13.

## Layout

- Screen 392 × 844 px, side margin 20 px, gutter 16 px, top padding 56 px.
- One primary button per screen, full width, at the bottom.
- Bottom navigation (Home, Feedback) only on the mission page, Home and Feedback. Animations, the conversation and wrap-up stay immersive with no nav.

## Colour

| Token | Hex | Use |
| --- | --- | --- |
| `--orange` | #E8702A | Brand, primary button, wordmark |
| `--orange-deep` | #C9561A | Button lip, text on orange-soft |
| `--orange-soft` | #FDE3CF | Chips, hear buttons |
| `--sun` / `--sun-soft` / `--sun-ink` | #F5C842 / #FFF1C9 / #8A6400 | Hints and "1 hint" result |
| `--sage` / `--sage-soft` / `--sage-deep` | #8A9E78 / #E5EDDD / #4F6B40 | Success, "on your own", the learner's name |
| `--ink` / `--ink-2` / `--muted` | #4A2E1F / #6E4E3B / #85634E | Text: primary, secondary, meta |
| `--bg` / `--paper` / `--card` | #FFF4E6 / #FFFAF2 / #FFFFFF | Background, sheets and nav, cards |
| `--memo` / `--you-bg` | #FFF9E8 / #FFF1E4 | Memo note, learner's lines |
| `--line` / `--line-2` / `--grey` | #EED7BF / #F6E8D8 / #B8AEA4 | Borders, dividers, "full sentence" result |

Result colours on the wrap-up screen: green = on your own, yellow = one hint, grey = full sentence.

The hotel's dusk sky uses two illustration-only colours, #F3B08A and #FFD7B4. They are not UI tokens.

## Type

Nunito (Google Fonts), weights 600–900.

| Class | Size / line-height / weight | Use |
| --- | --- | --- |
| `.t48` | 48 / 1.05 / 900 | Splash wordmark only |
| `.t36` | 36 / 1.12 / 900 | Page titles, "You did great!" |
| `.t24` | 24 / 1.25 / 800 | Section titles, memo title, Home cards |
| `.t16` | 16 / 1.45 / 600–800 | Body, buttons, dialogue lines |
| `.t13` | 13 / 1.4 / 700 | Meta, chips, labels, nav |

## Components

All in `components/components.css`.

| Component | Class | Notes |
| --- | --- | --- |
| Primary button | `.btn .btn-primary` | 56 px pill with a 4 px orange-deep lip; disabled = `--line` |
| Light / text button | `.btn-light`, `.btn-text` | |
| Icon button | `.icon-btn` | 44 px circle, used over scenes |
| Name field | `.field` | Orange border on focus |
| Scenario card | `.scn-card` (`.on`) | Selected = orange border + glow + tick |
| Memo note | `.memo`, `.memo-item`, `.memo-mini` | Tape on top, ruled lines, items cross out when done; title and tag come from the scenario |
| Difficulty card | `.level` (`.on`) | Expands to description, support chips and Start |
| Review sheet | `.sheet-scrim`, `.sheet`, `.expr` | "Before you start" with last time's expressions for that scenario |
| Dialogue box | `.dbox` (`.me`) | Subtitle style, one line at a time; replay button |
| Hint panel | `.hint-pop`, `.phrase` | Level 1 phrases, level 2 full sentence |
| Mic | `.mic` (`.rec`, `.busy`) | 84 px; pulsing rings while recording |
| Result row | `.res-row` + `.pill` (`.green`, `.yellow`, `.grey`) | Coloured stripe on the left |
| Feedback card | `.fb-card`, `.fb-said`, `.fb-better` | What you said (struck), the better line, why |
| Bottom nav | `.nav` | Home, Feedback |
| Toast | `.toast` | Errors such as "Sorry, I didn't catch that" |
| Confetti | `.confetti-rain` | 70 pieces, random fall, sway and tumble, about 8 s |

## Illustrations and icons

Illustrations use only the palette above and flat shapes, no gradients except the sky. Jordan wears an orange cap and apron over a sage T-shirt at Awen Burger, and a rust blazer with a cream shirt and name badge at the Awen Hotel.

Icons are 24 × 24 line icons, 2.2 px stroke, round caps and joins, coloured with `currentColor` in the app (exported here in `--ink`).

## Motion

Splash loader → intro scenes cross-fade with a slow zoom → the traveler walks in → the memo drops in and lists items one by one → doors swing open → Jordan waves → confetti on the results screen. All motion is turned off under `prefers-reduced-motion`.

## Not in this version

- Real speech recognition and AI replies (the prototype uses scripted lines).
- A dark theme.
