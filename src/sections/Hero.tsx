import { Scribble, Sticker } from "../components/Brand";
import { ButtonLink } from "../components/Button";
import { imageUrl } from "../data/products";
import styles from "./Hero.module.css";

export function Hero() {
    return (
        <section className={styles.hero} id="top">
            <div className={styles.text}>
                <p className={styles.eyebrow}>3D-gedrucktes Katzenspielzeug</p>
                <h1>Für Katzen, die schon alles haben.</h1>
                <p className={styles.punchline}>
                    Außer genug Spielzeug.
                    <Scribble shape="underline" />
                </p>
                <p className={styles.lead}>
                    Entdecke ungewöhnliche Formen, knallige Farben und neue Lieblingsspielzeuge. Mit Liebe entworfen und Schicht für Schicht in Österreich
                    gedruckt.
                </p>
                <ButtonLink href="#shop">Spielzeug entdecken</ButtonLink>
            </div>
            <div className={styles.stage}>
                <img
                    className={styles.cat}
                    srcSet={`${imageUrl("hero-cat-sm")} 750w, ${imageUrl("hero-cat")} 1500w`}
                    sizes="(min-width: 60rem) 56vw, 110vw"
                    src={imageUrl("hero-cat")}
                    alt="Eine orangefarbene Katze greift mit der Pfote nach einem lilafarbenen Roller"
                    width={1500}
                    height={1500}
                    fetchPriority="high"
                />
                <img
                    className={styles.toy}
                    srcSet={`${imageUrl("hero-roller-sm")} 400w, ${imageUrl("hero-roller")} 800w`}
                    sizes="(min-width: 60rem) 20vw, 36vw"
                    src={imageUrl("hero-roller")}
                    alt=""
                    width={800}
                    height={800}
                />
                <Sticker className={styles.sticker} lines={["100%", "CAT", "ENERGY"]} rotate={12} />
            </div>
        </section>
    );
}
