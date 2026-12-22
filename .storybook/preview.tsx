import "../src/styles/global.css";

import type { Preview } from "@storybook/react-vite";

import { type CartState, CartProvider, EMPTY_CART } from "../src/lib/cart";

const preview: Preview = {
    tags: ["autodocs"],
    parameters: {
        layout: "centered",
        backgrounds: { options: { paper: { name: "Off-White", value: "#F8F6F0" }, white: { name: "Weiß", value: "#FFFFFF" } } },
        options: { storySort: { order: ["Willkommen", "Grundlagen", "Komponenten", "Kaufablauf", "Sektionen", "Seiten"] } },
        a11y: { test: "error" },
    },
    initialGlobals: { backgrounds: { value: "paper" } },
    decorators: [
        (Story, { parameters }) => (
            <CartProvider initialState={(parameters.cart as CartState | undefined) ?? EMPTY_CART}>
                <Story />
            </CartProvider>
        ),
    ],
};

export default preview;
