import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { fn } from "storybook/test";

import { ProductDialog } from "../components/ProductDialog";
import { getProduct } from "../data/products";

const meta = {
    title: "Kaufablauf/Produktdetails",
    component: ProductDialog,
    parameters: { layout: "fullscreen", docs: { story: { inline: false, height: "700px" } } },
    args: { product: getProduct("ufo"), color: "lime", onColorChange: () => {}, onAdd: fn(), onClose: fn() },
    argTypes: { product: { control: false } },
    render: function Render(args) {
        const [color, setColor] = useState(args.color);
        return <ProductDialog {...args} color={color} onColorChange={setColor} />;
    },
} satisfies Meta<typeof ProductDialog>;
export default meta;
type Story = StoryObj<typeof meta>;

export const SingleProduct: Story = { name: "Einzelprodukt" };
export const Bundle: Story = { name: "Set", args: { product: getProduct("playbox"), color: "bubblegum" } };
