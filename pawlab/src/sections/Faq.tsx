import { Icon } from "../components/Icon";
import { FAQ } from "../data/content";
import styles from "./Faq.module.css";
import section from "./Section.module.css";

export function Faq() {
    return (
        <section className={`${section.section} ${styles.layout}`} id="faq" aria-labelledby="faq-title" style={{ paddingTop: 0 }}>
            <div>
                <p className={section.eyebrow} lang="en">
                    Good to know
                </p>
                <h2 id="faq-title">Noch Fragen, Mensch?</h2>
            </div>
            <div>
                {FAQ.map((entry) => (
                    <details key={entry.question} className={styles.entry}>
                        <summary>
                            {entry.question}
                            <Icon name="plus" />
                        </summary>
                        <p>{entry.answer}</p>
                    </details>
                ))}
            </div>
        </section>
    );
}
