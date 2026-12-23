import type { Meta, StoryObj } from "@storybook/react-vite";

import { Button } from "../components/Button";
import { TextField } from "../components/TextField";

const meta = {
    title: "Komponenten/Textfeld",
    component: TextField,
    args: { label: "E-Mail-Adresse" },
    decorators: [
        (Story) => (
            <div style={{ width: "min(26rem, 85vw)" }}>
                <Story />
            </div>
        ),
    ],
} satisfies Meta<typeof TextField>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { name: "Standard" };
export const WithError: Story = { name: "Mit Fehler", args: { defaultValue: "mimi@", error: "Das sieht nicht nach einer E-Mail-Adresse aus. Beispiel: mimi@example.com" } };
export const WithAction: Story = { name: "Mit Button", args: { label: "Gutscheincode", action: <Button variant="secondary">Einlösen</Button> } };
