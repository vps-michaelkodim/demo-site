import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { expect, userEvent, within } from "storybook/test";

import { InquiryForm } from "../components/InquiryForm";
import { productById } from "../data/products";
import { defaultConfig } from "../lib/config";
import type { InquiryDraft, submitInquiry, Topic } from "../lib/inquiry";

interface Args {
    start: Topic;
    draft: InquiryDraft | null;
    submit: typeof submitInquiry;
}

function Form({ start, draft, submit }: Args) {
    const [topic, setTopic] = useState(start);
    return <InquiryForm draft={draft} topic={topic} onTopicChange={setTopic} onSuccess={() => {}} submit={submit} />;
}

const desks: InquiryDraft = { topic: "kauf", items: [{ config: { ...defaultConfig(productById("P02")), extras: { led: true } }, quantity: 4 }] };
const islands: InquiryDraft = { topic: "miete", seats: 12, items: [{ config: defaultConfig(productById("P04")), quantity: 3 }] };

const meta: Meta<typeof Form> = {
    title: "Anfrage",
    component: Form,
    parameters: { controls: { disable: true } },
    args: { start: "kauf", draft: null, submit: async () => {} },
};
export default meta;

type Story = StoryObj<typeof meta>;

const fillAndSend = async (canvasElement: HTMLElement) => {
    const canvas = within(canvasElement);
    await userEvent.type(canvas.getByLabelText(/^Name/), "Alex Beispiel");
    await userEvent.type(canvas.getByLabelText(/^E-Mail/), "alex@example.com");
    await userEvent.click(canvas.getByRole("button", { name: "Anfrage senden" }));
    return canvas;
};

export const Kauf: Story = { name: "Möbel kaufen", args: { draft: desks } };
export const Miete: Story = { name: "Möbel mieten", args: { start: "miete", draft: islands } };
export const Planung: Story = { name: "Büro planen", args: { start: "planung" } };
export const Frage: Story = { name: "Allgemeine Frage", args: { start: "frage" } };

export const Fehler: Story = {
    name: "Fehlende Angaben",
    args: { start: "miete" },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await userEvent.click(canvas.getByRole("button", { name: "Anfrage senden" }));
        await expect(canvas.getByLabelText(/^Firma/)).toHaveFocus();
    },
};

export const Senden: Story = {
    name: "Wird gesendet",
    args: { draft: desks, submit: () => new Promise(() => {}) },
    play: async ({ canvasElement }) => {
        const canvas = await fillAndSend(canvasElement);
        await expect(await canvas.findByRole("button", { name: "Wird gesendet …" })).toBeVisible();
    },
};

export const Fehlgeschlagen: Story = {
    name: "Senden fehlgeschlagen",
    args: { draft: desks, submit: () => Promise.reject(new Error("Storage is full")) },
    play: async ({ canvasElement }) => {
        const canvas = await fillAndSend(canvasElement);
        await expect(await canvas.findByRole("button", { name: "Erneut versuchen" })).toBeVisible();
        await expect(canvas.getByLabelText(/^Name/)).toHaveValue("Alex Beispiel");
    },
};
