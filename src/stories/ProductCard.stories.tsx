import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { expect, fn } from "storybook/test";

import { ProductCard } from "../components/ProductCard";
import { getProduct } from "../data/products";

const meta = {
    title: "Komponenten/Produktkarte",
    component: ProductCard,
    args: { product: getProduct("roller"), color: "lavender", onColorChange: () => {}, onOpen: fn(), onAdd: fn() },
    argTypes: { product: { control: false } },
    render: function Render(args) {
        const [color, setColor] = useState(args.color);
        return <ProductCard {...args} color={color} onColorChange={setColor} />;
    },
    decorators: [
        (Story) => (
            <div style={{ width: "min(24rem, 90vw)" }}>
                <Story />
            </div>
        ),
    ],
} satisfies Meta<typeof ProductCard>;
export default meta;
type Story = StoryObj<typeof meta>;

export const WithBadge: Story = { name: "Mit Badge" };
export const WithoutBadge: Story = { name: "Ohne Badge", args: { product: getProduct("bob"), color: "bubblegum" } };
export const Bundle: Story = { name: "Set", args: { product: getProduct("playbox"), color: "ocean" } };
export const AddToCart: Story = {
    name: "In den Warenkorb legen",
    play: async ({ args, canvas, userEvent }) => {
        await userEvent.click(canvas.getByRole("button", { name: "The Roller in den Warenkorb" }));
        await expect(args.onAdd).toHaveBeenCalledOnce();
        await expect(args.onOpen).not.toHaveBeenCalled();
    },
};
