import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";

import { QuantityStepper } from "../components/QuantityStepper";

const meta = {
    title: "Komponenten/Mengenauswahl",
    component: QuantityStepper,
    args: { value: 2, label: "UFO in Lime", onChange: () => {} },
    render: function Render(args) {
        const [value, setValue] = useState(args.value);
        return <QuantityStepper {...args} value={value} onChange={setValue} />;
    },
} satisfies Meta<typeof QuantityStepper>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { name: "Standard" };
export const Minimum: Story = { args: { value: 1 } };
