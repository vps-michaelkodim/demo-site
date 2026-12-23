import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import { Checkout } from "../components/Checkout";
import type { CartState } from "../lib/cart";

const cart: CartState = {
    items: [
        { productId: "playbox", color: "lime", quantity: 1 },
        { productId: "snack", color: "lavender", quantity: 1 },
    ],
    coupon: "MEOW10",
};

const meta = {
    title: "Kaufablauf/Testbestellung",
    component: Checkout,
    parameters: { layout: "fullscreen", cart, docs: { story: { inline: false, height: "760px" } } },
    args: { open: true, onClose: fn(), onGoToShop: fn() },
} satisfies Meta<typeof Checkout>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Address: Story = { name: "1. Lieferdaten" };
export const Shipping: Story = { name: "2. Versand", args: { initialStep: "shipping" } };
export const Review: Story = { name: "3. Bestellübersicht", args: { initialStep: "review" } };
export const Done: Story = { name: "Abgeschlossen", args: { initialStep: "done" } };
export const MissingInput: Story = {
    name: "Fehlende Angaben",
    play: async ({ canvas, userEvent }) => {
        await userEvent.click(canvas.getByRole("button", { name: "Weiter zum Versand" }));
        await expect(canvas.getByLabelText("Vorname")).toHaveFocus();
        await expect(canvas.getByText("Eine österreichische PLZ hat vier Ziffern.")).toBeVisible();
    },
};
