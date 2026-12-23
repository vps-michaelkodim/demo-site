# PAWLAB demo shop

![The PAWLAB shop on a laptop and two phones, surrounded by 3D-printed cat toys and an orange cat](docs/title.jpg)

A one-page demo shop for fictional 3D-printed cat toys, with a Storybook for all components. The interface is in German (Austria). Nothing is sold, sent, or stored on a server.

The repository also contains a second, independent demo: the desk website in [`muster`](muster/README.md).

## Development

Requires Node.js 22 or later.

```sh
npm install
npm run dev          # shop on http://localhost:5173
npm run storybook    # Storybook on http://localhost:6006
```

| Command                   | Purpose                                         |
| ------------------------- | ----------------------------------------------- |
| `npm run build`           | Type check and build the shop to `dist`         |
| `npm run build-storybook` | Build Storybook to `storybook-static`           |
| `npm test`                | Run the unit tests for prices and cart          |
| `npm run typecheck`       | Type check only                                 |

Both builds use relative URLs, so they also run from a subfolder on a static host.

## Structure

- `src/data` holds products, colors, reviews, and FAQ. Cards, dialogs, cart, and stories read from it.
- `src/lib` holds the cart state, the price rules, and the form validation. Prices are in cents.
- `src/components` holds the reusable components and the purchase flow.
- `src/sections` holds the sections of the page.
- `src/stories` holds the Storybook stories.

The cart stores only variants, quantities, and the coupon code in the local storage, under `pawlab-cart`. The demo coupon is `MEOW10`.

## Images

All images are renderings of 3D models that are defined in code, in `tools/render`. To render them again, for example after adding a color, use Python 3.13:

```sh
pip install -r tools/render/requirements.txt
python tools/render/render.py public/images --only ufo-lime ufo-lime-detail
```

Without `--only`, the script renders every image, which takes several minutes. New colors also need an entry in `COLORS` in `src/data/products.ts`.
