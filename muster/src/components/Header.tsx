import { Drawer, Icon, IconButton } from "@dextinity/ui";
import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router";

import { productPath, PRODUCTS } from "../data/products";
import { useStore } from "../lib/store";
import { ButtonLink } from "./ButtonLink";
import styles from "./Header.module.css";
import { Logo } from "./Logo";

export const MAIN_NAV = [
    { to: "/schreibtische", label: "Schreibtische" },
    { to: "/bueromoebel-mieten", label: "Büromöbel mieten" },
    { to: "/bueroplanung", label: "Büroplanung" },
    { to: "/ueber-muster", label: "Über Muster" },
];

/** Hides the header while scrolling down and brings it back while scrolling up. */
function useHidden() {
    const [hidden, setHidden] = useState(false);
    useEffect(() => {
        let last = window.scrollY;
        const onScroll = () => {
            const y = window.scrollY;
            if (Math.abs(y - last) < 8) return;
            setHidden(y > last && y > 160);
            last = y;
        };
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);
    return hidden;
}

function SavedLink() {
    const { count } = useStore();
    return (
        <Link to="/merkliste" className={styles.saved} aria-label={`Merkliste, ${count} ${count === 1 ? "Tisch" : "Tische"}`}>
            <Icon name="star-add" />
            <span className={styles.savedLabel}>Merkliste</span>
            <span className={styles.count}>{count}</span>
        </Link>
    );
}

export function Header() {
    const hidden = useHidden();
    const [open, setOpen] = useState(false);
    const [models, setModels] = useState(false);
    const { pathname } = useLocation();
    const menuButton = useRef<HTMLButtonElement>(null);

    useEffect(() => setOpen(false), [pathname]);

    return (
        <header className={hidden && !open ? `${styles.header} ${styles.hidden}` : styles.header}>
            <div className={`container ${styles.bar}`}>
                <Link to="/" className={styles.logo} aria-label="Muster, zur Startseite">
                    <Logo />
                </Link>
                <nav className={styles.nav} aria-label="Hauptnavigation">
                    {MAIN_NAV.map((n) => (
                        <NavLink key={n.to} to={n.to} className={styles.navLink}>
                            {n.label}
                        </NavLink>
                    ))}
                </nav>
                <div className={styles.tools}>
                    <SavedLink />
                    <ButtonLink to="/anfrage" className={styles.inquiry}>
                        Anfrage starten
                    </ButtonLink>
                    <IconButton
                        ref={menuButton}
                        className={styles.menuButton}
                        variant="text"
                        color="secondary"
                        aria-label="Menü öffnen"
                        aria-expanded={open}
                        onClick={() => setOpen(true)}
                    >
                        <Icon name="menu" />
                    </IconButton>
                </div>
            </div>
            <Drawer
                open={open}
                onOpenChange={(next) => {
                    setOpen(next);
                    if (!next) menuButton.current?.focus();
                }}
                title="Menü"
                labels={{ close: "Menü schließen" }}
                className={styles.drawer}
            >
                <nav aria-label="Mobile Navigation" className={styles.mobileNav}>
                    <div className={styles.split}>
                        <NavLink to="/schreibtische" end className={styles.mobileLink}>
                            Schreibtische
                        </NavLink>
                        <IconButton
                            variant="text"
                            color="secondary"
                            aria-label={models ? "Modelle ausblenden" : "Modelle anzeigen"}
                            aria-expanded={models}
                            aria-controls="mobile-models"
                            onClick={() => setModels(!models)}
                        >
                            <Icon name={models ? "chevron-up" : "chevron-down"} />
                        </IconButton>
                    </div>
                    <ul id="mobile-models" hidden={!models} className={styles.models}>
                        {PRODUCTS.map((p) => (
                            <li key={p.id}>
                                <NavLink to={productPath(p)}>{p.name}</NavLink>
                            </li>
                        ))}
                    </ul>
                    {MAIN_NAV.slice(1).map((n) => (
                        <NavLink key={n.to} to={n.to} className={styles.mobileLink}>
                            {n.label}
                        </NavLink>
                    ))}
                    <ButtonLink to="/anfrage" className={styles.mobileInquiry}>
                        Anfrage starten
                    </ButtonLink>
                </nav>
            </Drawer>
        </header>
    );
}
