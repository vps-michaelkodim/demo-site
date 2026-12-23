import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";

import { Toast } from "../components/Toast";

const meta = {
    title: "Komponenten/Hinweis",
    component: Toast,
    parameters: { layout: "fullscreen", docs: { story: { inline: false, height: "160px" } } },
    args: { message: { id: 1, text: "UFO in Lime liegt im Warenkorb." }, actionLabel: "Ansehen", onAction: fn(), onDismiss: fn() },
} satisfies Meta<typeof Toast>;
export default meta;

export const Default: StoryObj<typeof meta> = { name: "Standard" };
