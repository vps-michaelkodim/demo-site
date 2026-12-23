import { Button, Icon } from "@dextinity/ui";
import { type MouseEvent, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useNavigate } from "react-router";

import { type ChatbotConfig, sitePath } from "../lib/chatbot";
import { useStore } from "../lib/store";
import { useMediaQuery } from "../lib/useMediaQuery";
import styles from "./Chatbot.module.css";

const TAG = "ai-hub-chat";
const WIDTH = 400;
const HEIGHT = 690;
/** Room for the distance to the lower edge and for the page above the chat. */
const MARGIN = 48;

/** The script defines the element. It is large, so it loads only when someone opens the chat. */
function loadChat(src: string): Promise<unknown> {
    if (customElements.get(TAG)) return Promise.resolve();
    return new Promise((resolve, reject) => {
        const script = Object.assign(document.createElement("script"), { type: "module", src });
        script.onload = () => resolve(customElements.whenDefined(TAG));
        script.onerror = () => {
            script.remove();
            reject(new Error("The chatbot could not be loaded"));
        };
        document.head.append(script);
    });
}

function useWindowHeight() {
    return useSyncExternalStore(
        (notify) => {
            window.addEventListener("resize", notify);
            return () => window.removeEventListener("resize", notify);
        },
        () => window.innerHeight,
    );
}

interface LauncherProps {
    onClick?: () => void;
    loading?: boolean;
}

export function ChatLauncher({ onClick, loading }: LauncherProps) {
    return (
        <Button className={styles.launcher} startIcon={<Icon name="chatbot" />} loading={loading} onClick={onClick}>
            Fragen?
        </Button>
    );
}

/** The chatbot of the AI Hub, at the lower right of every page. */
export function Chatbot({ config }: { config: ChatbotConfig }) {
    const { compare, notify } = useStore();
    const navigate = useNavigate();
    const small = useMediaQuery("(max-width: 599px)");
    const windowHeight = useWindowHeight();
    const root = useRef<HTMLDivElement>(null);
    // The chat stays in the page once it was open, so that closing it keeps the conversation.
    const [state, setState] = useState<"unused" | "loading" | "open" | "closed">("unused");

    useEffect(() => {
        const close = () => setState("closed");
        document.addEventListener("chat_closed", close);
        return () => document.removeEventListener("chat_closed", close);
    }, []);

    useEffect(() => {
        if (state !== "closed" || small) return;
        // The chat releases the focus after it closed.
        const timer = setTimeout(() => root.current?.querySelector<HTMLElement>("button")?.focus({ preventScroll: true }), 50);
        return () => clearTimeout(timer);
    }, [state, small]);

    const open = async () => {
        if (state === "closed") return setState("open");
        setState("loading");
        try {
            await loadChat(config.script);
            setState("open");
        } catch {
            setState("unused");
            notify("Der Chat ist gerade nicht erreichbar. Schreiben Sie uns über das Anfrageformular.", { label: "Zur Anfrage", onClick: () => navigate("/anfrage?anliegen=frage") });
        }
    };

    const followLink = (event: MouseEvent) => {
        if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        // The links are inside the shadow root of the chat.
        const link = event.nativeEvent.composedPath().find((target) => target instanceof HTMLAnchorElement);
        const path = link && sitePath(link.href, config.siteUrl);
        if (!path) return;
        event.preventDefault();
        navigate(path);
        if (small) setState("closed");
    };

    const isOpen = state === "open";
    return (
        <div ref={root} className={styles.root} data-raised={compare.length > 0 || undefined}>
            {!isOpen && <ChatLauncher onClick={open} loading={state === "loading"} />}
            {(isOpen || state === "closed") && (
                <div className={styles.panel} hidden={!isOpen} onClickCapture={followLink}>
                    <ai-hub-chat
                        api-key={config.apiKey}
                        api-url={config.apiUrl}
                        widget-id={config.widgetId}
                        language="de"
                        integration-location="website"
                        width={small ? window.innerWidth : WIDTH}
                        height={small ? windowHeight : Math.min(HEIGHT, windowHeight - MARGIN)}
                    />
                </div>
            )}
        </div>
    );
}

interface ChatAttributes {
    "api-key"?: string;
    "api-url"?: string;
    "widget-id"?: string;
    language: string;
    "integration-location": string;
    width: number;
    height: number;
}

declare module "react" {
    namespace JSX {
        interface IntrinsicElements {
            "ai-hub-chat": ChatAttributes;
        }
    }
}
