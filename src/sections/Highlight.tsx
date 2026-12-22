import { Scribble } from "../components/Brand";
import { Button } from "../components/Button";
import { getProduct, imageUrl } from "../data/products";
import { formatPrice } from "../lib/pricing";
import styles from "./Highlight.module.css";

export function Highlight({ onOpen }: { onOpen: () => void }) {
    return (
        <section className={styles.highlight} aria-labelledby="highlight-title">
            <div className={styles.inner}>
                <div className={styles.image}>
                    <img
                        srcSet={`${imageUrl("highlight-sm")} 600w, ${imageUrl("highlight")} 1200w`}
                        sizes="(min-width: 60rem) 50vw, 100vw"
                        src={imageUrl("highlight")}
                        alt="Ein lilafarbener Snack Attack schwebt zwischen fischförmigen Leckerlis"
                        width={1200}
                        height={1200}
                        loading="lazy"
                    />
                    <p className={styles.note}>
                        Hier kommen die Leckerlis raus
                        <Scribble shape="arrow" />
                    </p>
                </div>
                <div className={styles.text}>
                    <p className={styles.eyebrow} lang="en">
                        Meet Snack Attack
                    </p>
                    <h2 id="highlight-title">Spielen. Jagen. Snacken.</h2>
                    <p className={styles.lead}>
                        Deine Katze würde alles für ein Leckerli tun? Perfekt. Einfach befüllen, anstupsen und dabei zusehen, wie der Jagdinstinkt übernimmt.
                    </p>
                    <div className={styles.buy}>
                        <p>{formatPrice(getProduct("snack").priceInCents)}</p>
                        <Button onClick={onOpen} aria-haspopup="dialog">
                            Jetzt entdecken
                        </Button>
                    </div>
                </div>
            </div>
        </section>
    );
}
