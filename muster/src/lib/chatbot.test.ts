import { describe, expect, it } from "vitest";

import { readChatbotConfig, sitePath } from "./chatbot";

const script = "https://hub.example/ai-hub-chat.mjs";

describe("readChatbotConfig", () => {
    it("leaves the chatbot out without a script or without access", () => {
        expect(readChatbotConfig({}, "")).toBeNull();
        expect(readChatbotConfig({ VITE_AI_HUB_SCRIPT: script }, "")).toBeNull();
        expect(readChatbotConfig({ VITE_AI_HUB_SCRIPT: "", VITE_AI_HUB_API_KEY: "key" }, "")).toBeNull();
    });

    it("uses the key of the widget", () => {
        expect(readChatbotConfig({ VITE_AI_HUB_SCRIPT: script, VITE_AI_HUB_API_KEY: "key" }, "https://muster.example")).toMatchObject({
            script,
            apiKey: "key",
            siteUrl: "https://muster.example",
        });
    });

    it("prefers the proxy, because the chat accepts only one of the two", () => {
        const config = readChatbotConfig({ VITE_AI_HUB_SCRIPT: script, VITE_AI_HUB_API_KEY: "key", VITE_AI_HUB_API_URL: "/chat" }, "");
        expect(config).toMatchObject({ apiUrl: "/chat", apiKey: undefined });
    });
});

describe("sitePath", () => {
    it("keeps path and search of links to the website", () => {
        expect(sitePath("https://muster.example/schreibtische?breite=120", "https://muster.example")).toBe("/schreibtische?breite=120");
    });

    it("ignores other targets", () => {
        expect(sitePath("https://andere.example/schreibtische", "https://muster.example")).toBeNull();
        expect(sitePath("mailto:hallo@muster.example", "https://muster.example")).toBeNull();
        expect(sitePath("https://muster.example/", "null")).toBeNull();
    });
});
