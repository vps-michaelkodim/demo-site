const PATHS = {
    plus: "M12 5v14M5 12h14",
    minus: "M5 12h14",
    check: "m5 12.500 4.500 4.500L19 7.500",
    close: "M6 6l12 12M18 6 6 18",
    menu: "M4 8h16M4 16h16",
    bag: "M5 8h14l-1 12H6L5 8Zm4 0V7a3 3 0 0 1 6 0v1",
    trash: "M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13",
    pause: "M9 6v12M15 6v12",
    play: "M8 5.500v13l10.500-6.500L8 5.500Z",
};

export type IconName = keyof typeof PATHS;

export function Icon({ name, size = 24 }: { name: IconName; size?: number }) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d={PATHS[name]} />
        </svg>
    );
}
