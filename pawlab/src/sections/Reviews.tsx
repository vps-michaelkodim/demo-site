import { type Review, REVIEWS } from "../data/content";
import { imageUrl } from "../data/products";
import styles from "./Reviews.module.css";
import section from "./Section.module.css";

export function ReviewCard({ review }: { review: Review }) {
    return (
        <figure className={styles.card} style={{ background: review.background }}>
            <img
                srcSet={`${imageUrl(`${review.image}-sm`)} 450w, ${imageUrl(review.image)} 900w`}
                sizes="(min-width: 60rem) 30vw, 90vw"
                src={imageUrl(review.image)}
                alt={review.alt}
                width={900}
                height={1000}
                loading="lazy"
            />
            <div className={styles.text}>
                <p role="img" aria-label={`${review.stars} von 5 Sternen`} className={styles.stars}>
                    {"★".repeat(review.stars)}
                    {"☆".repeat(5 - review.stars)}
                </p>
                <blockquote>„{review.quote}“</blockquote>
                <figcaption>
                    <strong>
                        {review.name}, {review.age}
                    </strong>
                    <span>{review.role}</span>
                </figcaption>
            </div>
        </figure>
    );
}

export function Reviews() {
    return (
        <section className={section.section} aria-labelledby="reviews-title" style={{ paddingTop: 0 }}>
            <p className={section.eyebrow}>Aus dem PAWLAB-Testlabor</p>
            <h2 id="reviews-title">Unsere kritischsten Kunden.</h2>
            <div className={styles.grid}>
                {REVIEWS.map((review) => (
                    <ReviewCard key={review.name} review={review} />
                ))}
            </div>
        </section>
    );
}
