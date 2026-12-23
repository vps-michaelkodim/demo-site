import { INFO_PAGES, type InfoPageId } from "../data/content";
import styles from "./Footer.module.css";

export function Footer({ onOpenInfo }: { onOpenInfo: (id: InfoPageId) => void }) {
    return (
        <footer className={styles.footer}>
            <div className={styles.top}>
                <p className={styles.claim} lang="en">
                    Made with love &amp; a little bit of cat hair.
                </p>
                <div>
                    <ul className={styles.links}>
                        {(Object.keys(INFO_PAGES) as InfoPageId[]).map((id) => (
                            <li key={id}>
                                <button type="button" onClick={() => onOpenInfo(id)} aria-haspopup="dialog">
                                    {INFO_PAGES[id].label}
                                </button>
                            </li>
                        ))}
                    </ul>
                    <p className={styles.demo}>PAWLAB ist ein fiktiver Demo-Shop. Es wird nichts verkauft oder verschickt.</p>
                </div>
            </div>
            <svg className={styles.wordmark} viewBox="0 0 1000 226" aria-hidden="true">
                <text x="500" y="222" textAnchor="middle" textLength="990" lengthAdjust="spacingAndGlyphs">
                    PAWLAB
                </text>
            </svg>
        </footer>
    );
}
