import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { expect } from "storybook/test";

import { ColorPicker } from "../components/ColorPicker";

const meta = {
    title: "Komponenten/Farbauswahl",
    component: ColorPicker,
    args: { value: "lavender", productName: "The Roller", onChange: () => {} },
    render: function Render(args) {
        const [value, setValue] = useState(args.value);
        return <ColorPicker {...args} value={value} onChange={setValue} />;
    },
} satisfies Meta<typeof ColorPicker>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { name: "Standard" };
export const ChangeColor: Story = {
    name: "Farbe wechseln",
    play: async ({ canvas, userEvent }) => {
        await userEvent.click(canvas.getByRole("radio", { name: "Ocean" }));
        await expect(canvas.getByRole("radio", { name: "Ocean" })).toBeChecked();
        await expect(canvas.getByText("Ocean")).toBeVisible();
    },
};
