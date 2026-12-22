import type { Meta, StoryObj } from "@storybook/react-vite";

import { Paw, Scribble, Sticker, Wordmark } from "../components/Brand";

const meta = { title: "Grundlagen/Marke", component: Sticker, args: { lines: ["100%", "CAT", "ENERGY"] } } satisfies Meta<typeof Sticker>;
export default meta;
type Story = StoryObj<typeof meta>;

export const StickerLime: Story = { name: "Sticker" };
export const StickerLavender: Story = { name: "Sticker, Lavendel", args: { lines: ["MADE", "FOR", "ZOOMIES"], color: "var(--color-lavender)", rotate: 8 } };
export const Logo: Story = { name: "Wortmarke", render: () => <Wordmark /> };
export const PawIcon: Story = { name: "Pfote", render: () => <Paw size={96} /> };
export const Scribbles: Story = {
    render: () => (
        <div style={{ display: "flex", gap: "3rem", alignItems: "center", color: "var(--color-orange)" }}>
            {(["arrow", "underline", "zoomies"] as const).map((shape) => (
                <div key={shape} style={{ width: "9rem" }}>
                    <Scribble shape={shape} />
                </div>
            ))}
        </div>
    ),
};
