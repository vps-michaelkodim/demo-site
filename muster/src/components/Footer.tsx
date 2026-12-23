import { Link } from "react-router";

import { productPath, PRODUCTS } from "../data/products";
import styles from "./Footer.module.css";
import { Logo } from "./Logo";

const GROUPS = [
    { title: "Schreibtische", links: PRODUCTS.map((p) => ({ to: productPath(p), label: p.name })) },
    {
        title: "Leistungen",
        links: [
            { to: "/bueromoebel-mieten", label: "Büromöbel mieten" },
            { to: "/bueroplanung", label: "Büroplanung" },
        ],
    },
    {
        title: "Muster",
        links: [
            { to: "/ueber-muster", label: "Über Muster" },
            { to: "/anfrage?anliegen=frage", label: "Kontakt" },
        ],
    },
];

export function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={`container ${styles.inner}`}>
                <div className={styles.brand}>
                    <Logo className={styles.logo} />
                    <p>Schreibtische und Büroplanung von Muster.</p>
                </div>
                {GROUPS.map((g) => (
                    <nav key={g.title} aria-label={g.title} className={styles.group}>
                        <h2>{g.title}</h2>
                        <ul className={styles.links}>
                            {g.links.map((l) => (
                                <li key={l.to}>
                                    <Link to={l.to}>{l.label}</Link>
                                </li>
                            ))}
                        </ul>
                    </nav>
                ))}
                <div className={styles.legal}>
                    <span>Muster GmbH · Fiktive Marke, Demo-Website</span>
                    <Link to="/impressum">Impressum</Link>
                    <Link to="/datenschutz">Datenschutz</Link>
                </div>
            </div>
        </footer>
    );
}
