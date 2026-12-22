import type { CSSProperties } from "react";

import styles from "./Brand.module.css";

export function Paw({ size = 32 }: { size?: number }) {
    return (
        <svg width={size} height={size} viewBox="8 8 48 46" fill="currentColor" aria-hidden="true">
            <path d="M32 30c-8 0-15 7-15 14 0 5 4 7 8 6 3-1 5-1 7-1s4 0 7 1c4 1 8-1 8-6 0-7-7-14-15-14Z" />
            <ellipse cx="14.500" cy="28" rx="5" ry="6.500" transform="rotate(-20 14.500 28)" />
            <ellipse cx="25.500" cy="19" rx="5" ry="7" transform="rotate(-6 25.500 19)" />
            <ellipse cx="38.500" cy="19" rx="5" ry="7" transform="rotate(6 38.500 19)" />
            <ellipse cx="49.500" cy="28" rx="5" ry="6.500" transform="rotate(20 49.500 28)" />
        </svg>
    );
}

export function Wordmark() {
    return <span className={styles.wordmark}>PAWLAB</span>;
}

const BURST = Array.from({ length: 97 }, (_, i) => {
    const angle = (i / 96) * Math.PI * 2;
    const radius = 46 + 3.2 * Math.cos(angle * 12);
    return `${(50 + radius * Math.cos(angle)).toFixed(2)},${(50 + radius * Math.sin(angle)).toFixed(2)}`;
}).join(" ");

export interface StickerProps {
    /** Each entry becomes one line. */
    lines: string[];
    color?: string;
    /** Rotation in degrees. */
    rotate?: number;
    className?: string;
}

export function Sticker({ lines, color = "var(--color-lime)", rotate = -10, className = "" }: StickerProps) {
    return (
        <div className={`${styles.sticker} ${className}`} style={{ "--rotate": `${rotate}deg` } as CSSProperties}>
            <svg viewBox="0 0 100 100" aria-hidden="true">
                <polygon points={BURST} fill={color} />
            </svg>
            <p>
                {lines.map((line) => (
                    <span key={line}>{line} </span>
                ))}
            </p>
        </div>
    );
}

const SCRIBBLES = {
    arrow: { viewBox: "0 0 90 70", d: "M6 8c10 34 34 50 74 46M64 38c6 6 11 11 17 16-8 3-14 6-20 11" },
    underline: { viewBox: "0 0 220 24", d: "M4 14C60 4 150 3 214 9 160 9 90 13 52 20c44-5 84-6 122-4" },
    zoomies: { viewBox: "0 0 160 90", d: "M4 70c30 14 62-4 60-30S30 14 30 38s46 40 72 20 14-50-6-44-14 46 14 52 34-10 44-26" },
};

export function Scribble({ shape, className }: { shape: keyof typeof SCRIBBLES; className?: string }) {
    const { viewBox, d } = SCRIBBLES[shape];
    return (
        <svg className={className} viewBox={viewBox} fill="none" stroke="currentColor" strokeWidth="3.500" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d={d} />
        </svg>
    );
}
