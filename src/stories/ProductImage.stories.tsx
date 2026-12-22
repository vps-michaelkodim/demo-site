import type { Meta, StoryObj } from "@storybook/react-vite";

import { ProductImage } from "../components/ProductImage";
import { COLOR_IDS, PRODUCTS } from "../data/products";

const meta = {
    title: "Komponenten/Produktbild",
    component: ProductImage,
    args: { product: PRODUCTS[0], color: "lavender" },
    argTypes: { product: { control: false } },
} satisfies Meta<typeof ProductImage>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Front: Story = { name: "Ansicht" };
export const Detail: Story = { name: "Nahaufnahme", args: { view: "detail" } };
export const AllVariants: Story = {
    name: "Alle Varianten",
    parameters: { layout: "padded" },
    render: () => (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(5, minmax(0, 1fr))", gap: "0.75rem" }}>
            {PRODUCTS.flatMap((product) =>
                COLOR_IDS.map((color) => (
                    <div key={`${product.id}-${color}`} style={{ background: product.tint, borderRadius: "1rem" }}>
                        <ProductImage product={product} color={color} sizes="20vw" />
                    </div>
                )),
            )}
        </div>
    ),
};
