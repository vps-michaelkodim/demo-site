import type { Meta, StoryObj } from "@storybook/react-vite";

import { App } from "../App";

const meta = {
    title: "Seiten/Onepager",
    component: App,
    parameters: { layout: "fullscreen", docs: { story: { inline: false, height: "800px" } } },
} satisfies Meta<typeof App>;
export default meta;

export const Default: StoryObj<typeof meta> = { name: "Demo-Shop" };
