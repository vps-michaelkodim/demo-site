import type { CSSProperties } from "react";

import { imageSpec, imageUrl } from "../data/images";
import styles from "./Picture.module.css";

interface Props {
    name: string;
    /** Crops the picture to another aspect ratio, for example "4 / 3". */
    ratio?: string;
    /** Loads the picture right away. Only for the first visible picture of a page. */
    priority?: boolean;
    /** For pictures whose content is already named next to them. */
    decorative?: boolean;
    /** Width of the picture on the page, to pick the right file. */
    sizes?: string;
    className?: string;
}

/** A picture with a fixed aspect ratio, or a labelled placeholder in the same format while the file is missing. */
export function Picture({ name, ratio, priority, decorative, sizes = "(min-width: 768px) 60vw, 100vw", className }: Props) {
    const { width, height, alt } = imageSpec(name);
    const url = imageUrl(name);
    const small = imageUrl(`${name}-720`);
    const style = { "--ratio": ratio ?? `${width} / ${height}` } as CSSProperties;
    const root = [styles.root, className].filter(Boolean).join(" ");

    if (!url) {
        return (
            <div className={`${root} ${styles.placeholder}`} style={style} role={decorative ? undefined : "img"} aria-label={decorative ? undefined : `Platzhalter: ${alt}`}>
                <span aria-hidden="true">{name}</span>
            </div>
        );
    }
    return (
        <div className={root} style={style}>
            <img
                src={url}
                srcSet={small && `${small} 720w, ${url} ${width}w`}
                sizes={sizes}
                alt={decorative ? "" : alt}
                width={width}
                height={height}
                loading={priority ? "eager" : "lazy"}
                fetchPriority={priority ? "high" : undefined}
                decoding="async"
            />
        </div>
    );
}
