import { useEffect, useRef, useState } from "react";

import { Wordmark } from "../components/Brand";
import { Icon } from "../components/Icon";
import styles from "./Header.module.css";

const LINKS = [
    { href: "#shop", label: "Shop" },
    { href: "#ueber-uns", label: "Über uns" },
    { href: "#faq", label: "FAQ" },
];

export interface HeaderProps {
    cartCount: number;
    onOpenCart: () => void;
}

export function Header({ cartCount, onOpenCart }: HeaderProps) {
    const [menuOpen, setMenuOpen] = useState(false);
    const toggle = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        if (!menuOpen) return;
        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key !== "Escape") return;
            setMenuOpen(false);
            toggle.current?.focus();
        };
        document.addEventListener("keydown", onKeyDown);
        return () => document.removeEventListener("keydown", onKeyDown);
    }, [menuOpen]);

    return (
        <>
            <aside aria-label="Hinweis" className={styles.notice}>
                Demo-Shop · Kostenloser Versand ab 35 €
            </aside>
            <header className={styles.header}>
                <a href="#top" className={styles.logo} aria-label="PAWLAB, zum Seitenanfang">
                    <Wordmark />
                </a>
                <button
                    ref={toggle}
                    type="button"
                    className={styles.toggle}
                    aria-expanded={menuOpen}
                    aria-controls="main-nav"
                    aria-label="Menü"
                    onClick={() => setMenuOpen(!menuOpen)}
                >
                    <Icon name={menuOpen ? "close" : "menu"} />
                </button>
                <nav id="main-nav" aria-label="Hauptnavigation" className={menuOpen ? styles.open : undefined}>
                    {LINKS.map((link) => (
                        <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>
                            {link.label}
                        </a>
                    ))}
                </nav>
                <button type="button" className={styles.cart} onClick={onOpenCart} aria-haspopup="dialog">
                    <Icon name="bag" size={22} />
                    Warenkorb ({cartCount})
                </button>
            </header>
        </>
    );
}
