import type { Meta, StoryObj } from "@storybook/react-vite";

import { PriceSummary } from "../components/PriceSummary";
import { calculateTotals } from "../lib/pricing";

const meta = {
    title: "Komponenten/Kostenübersicht",
    component: PriceSummary,
    args: { totals: calculateTotals([{ productId: "ufo", color: "lime", quantity: 1 }], null) },
    decorators: [
        (Story) => (
            <div style={{ width: "22rem" }}>
                <Story />
            </div>
        ),
    ],
} satisfies Meta<typeof PriceSummary>;
export default meta;
type Story = StoryObj<typeof meta>;

export const WithShipping: Story = { name: "Mit Versandkosten" };
export const DiscountAndFreeShipping: Story = {
    name: "Rechenbeispiel: zwei Playboxen mit MEOW10",
    args: { totals: calculateTotals([{ productId: "playbox", color: "lime", quantity: 2 }], "MEOW10") },
};
export const DiscountWithShipping: Story = {
    name: "Rechenbeispiel: eine Playbox mit MEOW10",
    args: { totals: calculateTotals([{ productId: "playbox", color: "lime", quantity: 1 }], "MEOW10") },
};
