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

## Images

Pictures are in `src/images`, each as `<name>.webp` and, 720 px wide, as `<name>-720.webp`. `src/data/images.ts` lists their sizes and alternative texts. While a file is missing, a labelled placeholder takes its place.

The website works without the wood samples `material-eiche`, `material-buche`, and `material-esche`. Once all three exist, the home page lets visitors switch between them.
