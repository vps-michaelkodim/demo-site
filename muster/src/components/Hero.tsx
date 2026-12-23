import type { ReactNode } from "react";

import { Crumbs } from "./Crumbs";
import styles from "./Hero.module.css";
import { Picture } from "./Picture";

/** Start of a service page: title, short text, actions, and one large picture. */
export function Hero({ crumb, title, lead, image, children }: { crumb: string; title: string; lead: string; image: string; children: ReactNode }) {
    return (
        <div className="container">
            <div className={styles.crumbs}>
                <Crumbs items={[{ label: crumb }]} />
            </div>
            <div className={`grid ${styles.hero}`}>
                <h1 className={styles.title}>{title}</h1>
                <div className={`stack ${styles.text}`}>
                    <p className="lead">{lead}</p>
                    <div className="actions">{children}</div>
                </div>
                <Picture name={image} priority ratio="16 / 9" sizes="100vw" className={styles.image} />
            </div>
        </div>
    );
}
