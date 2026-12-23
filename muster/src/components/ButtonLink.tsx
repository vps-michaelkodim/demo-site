import { Button, type ButtonProps } from "@dextinity/ui";
import type { MouseEvent, ReactNode } from "react";
import { Link, type LinkProps, useHref, useLinkClickHandler } from "react-router";

import styles from "./ButtonLink.module.css";

interface Props extends Pick<LinkProps, "to" | "state" | "onClick"> {
    children: ReactNode;
    variant?: ButtonProps["variant"];
    /** For use on the green areas. */
    inverted?: boolean;
    className?: string;
}

/** A library button that navigates inside the website. */
export function ButtonLink({ to, state, onClick, children, variant = "contained", inverted, className }: Props) {
    const href = useHref(to);
    const navigate = useLinkClickHandler<HTMLAnchorElement>(to, { state });
    return (
        <Button
            variant={variant}
            role="link"
            href={href}
            // The library renders a plain link; the router keeps the page from reloading.
            onClick={(event) => {
                const click = event as unknown as MouseEvent<HTMLAnchorElement>;
                onClick?.(click);
                if (!click.defaultPrevented) navigate(click);
            }}
            className={[styles.button, variant === "outlined" && styles.outlined, inverted && styles.inverted, className].filter(Boolean).join(" ")}
        >
            {children}
        </Button>
    );
}

/** A quiet link with an arrow, for the way to further content. */
export function TextLink({ to, state, children, inverted }: Pick<Props, "to" | "state" | "children" | "inverted">) {
    return (
        <Link to={to} state={state} className={inverted ? `${styles.text} ${styles.textInverted}` : styles.text}>
            <span>{children}</span>
            <svg viewBox="0 0 20 12" width="20" height="12" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6">
                <path d="M0 6h18M13 1l5 5-5 5" />
            </svg>
        </Link>
    );
}
