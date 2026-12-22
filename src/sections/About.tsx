import { imageUrl } from "../data/products";
import styles from "./About.module.css";
import section from "./Section.module.css";

const FACTS = [
    { title: "Lokal gedruckt", text: "Gefertigt in Österreich." },
    { title: "Auf Bestellung", text: "Wir drucken, was du bestellst." },
    { title: "Mit Liebe entworfen", text: "Von Katzenmenschen für Katzenmenschen." },
];

export function About() {
    return (
        <section className={section.section} id="ueber-uns" aria-labelledby="about-title">
            <div className={styles.layout}>
                <div>
                    <p className={section.eyebrow} lang="en">
                        Behind the print
                    </p>
                    <h2 id="about-title">Schicht für Schicht zum Lieblingsspielzeug.</h2>
                    <div className={styles.story}>
                        <p>
                            Alles begann mit einem 3D-Drucker, einer ziemlich anspruchsvollen Katze und der Frage, warum Katzenspielzeug eigentlich immer
                            gleich aussieht.
                        </p>
                        <p>
                            Heute entwerfen wir in unserem Studio in Österreich neue Formen, drucken die ersten Prototypen und überlassen unserer Katze die
                            wichtigste Entscheidung. Wird gespielt oder bleibt sie liegen?
                        </p>
                    </div>
                </div>
                <figure>
                    <img
                        srcSet={`${imageUrl("printer-sm")} 600w, ${imageUrl("printer")} 1200w`}
                        sizes="(min-width: 60rem) 42vw, 92vw"
                        src={imageUrl("printer")}
                        alt="Eine Druckdüse trägt orangefarbenes Filament in Form eines Katzenkopfs auf"
                        width={1200}
                        height={1200}
                        loading="lazy"
                    />
                    <figcaption>Schicht 12 von 340. Die Katze wartet schon.</figcaption>
                </figure>
            </div>
            <dl className={styles.facts}>
                {FACTS.map((fact) => (
                    <div key={fact.title}>
                        <dt>{fact.title}</dt>
                        <dd>{fact.text}</dd>
                    </div>
                ))}
            </dl>
        </section>
    );
}
