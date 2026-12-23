/** Connects the website to an agent in the AI Hub. The values come from a widget that was created there. */
export interface ChatbotConfig {
    /** Address of `ai-hub-chat.mjs` on the AI Hub. */
    script: string;
    /** Public key of the widget, limited to the domains of the website. Leave it out with `apiUrl`. */
    apiKey?: string;
    /** Own proxy that adds the key on the server. */
    apiUrl?: string;
    widgetId?: string;
    /** Public address of the website. Links to it open without a page load. */
    siteUrl: string;
}

/** Without a script and a key or proxy, the website has no chatbot. */
export function readChatbotConfig(env: Record<string, unknown>, origin: string): ChatbotConfig | null {
    const read = (key: string) => (typeof env[key] === "string" && env[key]) || undefined;
    const script = read("VITE_AI_HUB_SCRIPT");
    const apiUrl = read("VITE_AI_HUB_API_URL");
    const apiKey = apiUrl ? undefined : read("VITE_AI_HUB_API_KEY");
    if (!script || !(apiKey || apiUrl)) return null;
    return { script, apiKey, apiUrl, widgetId: read("VITE_AI_HUB_WIDGET_ID"), siteUrl: read("VITE_SITE_URL") ?? origin };
}

export const CHATBOT = readChatbotConfig(import.meta.env, globalThis.location?.origin ?? "");

/** The path of a link to the website itself, or null for other websites, e-mail, and phone. */
export function sitePath(href: string, siteUrl: string): string | null {
    if (!URL.canParse(href) || !URL.canParse(siteUrl)) return null;
    const url = new URL(href);
    return url.origin === new URL(siteUrl).origin ? url.pathname + url.search + url.hash : null;
}
