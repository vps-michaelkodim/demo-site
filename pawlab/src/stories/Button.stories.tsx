import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";

import { Button } from "../components/Button";

const meta = { title: "Komponenten/Button", component: Button, args: { children: "In den Warenkorb", onClick: fn() } } satisfies Meta<typeof Button>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = { name: "Primär" };
export const Secondary: Story = { name: "Sekundär", args: { variant: "secondary", children: "Beispieldaten einfüllen" } };
export const Text: Story = { args: { variant: "text", children: "Weiter einkaufen" } };
