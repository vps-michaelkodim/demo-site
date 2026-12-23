import type { Meta, StoryObj } from "@storybook/react-vite";

import { ShippingProgress } from "../components/ShippingProgress";

const meta = {
    title: "Komponenten/Versandfortschritt",
    component: ShippingProgress,
    args: { missingInCents: 820 },
    decorators: [
        (Story) => (
            <div style={{ width: "min(26rem, 85vw)" }}>
                <Story />
            </div>
        ),
    ],
} satisfies Meta<typeof ShippingProgress>;
export default meta;
type Story = StoryObj<typeof meta>;

export const BelowLimit: Story = { name: "Unter der Grenze" };
export const FreeShipping: Story = { name: "Kostenloser Versand", args: { missingInCents: 0 } };
