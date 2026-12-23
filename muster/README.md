# Muster demo website

A website for the fictional brand Muster, which builds, rents out, and plans office desks. Visitors choose and configure a desk, save and compare models, and send an inquiry. The interface is in German (Austria).

The brand, the products, and the prices are invented. Inquiries and saved desks stay in the visitor's browser: nothing is sent. The legal pages are marked placeholders and have to be completed before the website is used publicly.

## Development

Requires Node.js 22 or later. Run all commands in this folder.

```sh
npm install
npm run dev          # website
npm run storybook    # components, on port 6007
npm test
npm run build
```

To serve the website from a subfolder, set `MUSTER_BASE` for the build, for example `MUSTER_BASE=/muster/ npm run build`. The server has to answer unknown paths with `index.html`.

## Structure

- `src/data/products.ts` holds all products, sizes, woods, extras, and prices. Data that is still open is shown as "Auf Anfrage".
- `src/lib` holds the logic for configuration, filters, seats, and inquiries.
- `src/styles/theme.css` themes `@dextinity/ui`, which provides the form fields, buttons, and messages. The library is a beta, so its version is pinned.

## Chatbot

The website can show an agent of the AI Hub as a chatbot. Without the following variables in `.env.local`, it has none.

| Variable                | Value                                                                                                  |
| ----------------------- | ------------------------------------------------------------------------------------------------------ |
| `VITE_AI_HUB_SCRIPT`    | Address of `ai-hub-chat.mjs` on the AI Hub                                                             |
| `VITE_AI_HUB_API_KEY`   | Public key of the widget. It ends up in the browser, so limit it to the domains of the website         |
| `VITE_AI_HUB_API_URL`   | Instead of the key: your own proxy that adds a secret key                                              |
| `VITE_AI_HUB_WIDGET_ID` | Optional: the widget with colors, texts, and functions of the chat                                     |
| `VITE_SITE_URL`         | Optional: public address of the website, if it differs from the current one. Links to it stay in the tab |

The script loads when a visitor opens the chat.

## Images

Pictures are in `src/images`, each as `<name>.webp` and, 720 px wide, as `<name>-720.webp`. `src/data/images.ts` lists their sizes and alternative texts. While a file is missing, a labelled placeholder takes its place.

The website works without the wood samples `material-eiche`, `material-buche`, and `material-esche`. Once all three exist, the home page lets visitors switch between them.
