import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import { CartDrawer } from "../components/CartDrawer";
import type { CartState } from "../lib/cart";

const cart = (state: CartState) => ({ cart: state });

const meta = {
    title: "Kaufablauf/Warenkorb",
    component: CartDrawer,
    parameters: { layout: "fullscreen", docs: { story: { inline: false, height: "700px" } } },
    args: { open: true, onClose: fn(), onCheckout: fn(), onGoToShop: fn() },
} satisfies Meta<typeof CartDrawer>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Empty: Story = { name: "Leer" };
export const BelowFreeShipping: Story = {
    name: "Mit Versandkosten",
    parameters: cart({
        items: [
            { productId: "roller", color: "lavender", quantity: 1 },
            { productId: "roller", color: "ocean", quantity: 2 },
        ],
        coupon: null,
    }),
};
export const WithCoupon: Story = {
    name: "Mit Gutschein",
    parameters: cart({ items: [{ productId: "playbox", color: "tangerine", quantity: 2 }], coupon: "MEOW10" }),
};
export const InvalidCoupon: Story = {
    name: "Ungültiger Gutschein",
    parameters: cart({ items: [{ productId: "bob", color: "bubblegum", quantity: 1 }], coupon: null }),
    play: async ({ canvas, userEvent }) => {
        await userEvent.type(canvas.getByLabelText("Gutscheincode"), "WUFF10");
        await userEvent.click(canvas.getByRole("button", { name: "Einlösen" }));
        await expect(canvas.getByRole("alert")).toHaveTextContent("Den Code „WUFF10“ kennen wir nicht.");
    },
};
