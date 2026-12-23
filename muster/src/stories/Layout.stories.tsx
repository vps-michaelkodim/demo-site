import type { Meta, StoryObj } from "@storybook/react-vite";

import { ChatLauncher } from "../components/Chatbot";
import { Footer } from "../components/Footer";
import { Header } from "../components/Header";
import { productById } from "../data/products";
import { defaultConfig } from "../lib/config";

const meta: Meta = { title: "Rahmen", parameters: { layout: "fullscreen" } };
export default meta;

type Story = StoryObj;

export const Kopf: Story = { name: "Kopfbereich", render: () => <Header /> };
export const KopfMerkliste: Story = {
    name: "Kopfbereich mit Merkliste",
    parameters: { items: [{ config: defaultConfig(productById("P01")), quantity: 2 }] },
    render: () => <Header />,
};
export const Fuss: Story = { name: "Fußbereich", render: () => <Footer /> };
export const ChatKnopf: Story = { name: "Chat öffnen", parameters: { layout: "padded" }, render: () => <ChatLauncher /> };
