# Course Creator's Playbook: main page

A finished page in React and TypeScript. Everything it needs is in `src/main-page`. It uses no libraries besides React.

Run it: `npm install`, then `npm run dev`.

## Copying this page into another project

1. Copy the whole `src/main-page` folder, byte for byte, including `assets`. `manifest.json` lists all 40 files with their sizes and SHA-256 fingerprints, so the copy can be checked.
2. Show the default export of `src/main-page/MainPage.tsx` at `/`, with no layout, header, footer, container or padding around it.
3. Set the title and description from `index.html`.

Compare the result with `reference/desktop.png` (1440 wide) and `reference/phone.png` (390 wide). They show the page with animations finished.

## What may change

- `send-lead.ts`: connects the form. Until then the form says that nothing was sent.
- `links.ts`: where the form goes after a signup is saved.

Leave the rest as it is. The words are approved copy. Styles live in `styles`, which `campaign.css` loads in order, and apply to this page only; Tailwind classes may have no effect here. `behavior.ts` runs the animations.

## Still missing

- Text message consent wording. A yellow note shows in its place when someone types a phone number.
- Lesson titles. Lessons are called "Lesson 1" to "Lesson 10" until then.
