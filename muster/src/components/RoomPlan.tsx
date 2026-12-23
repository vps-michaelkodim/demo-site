/** Schematic top view of the same room for four people, once with an island and once with a bench. 1 unit = 1 cm. */
export function RoomPlan({ variant }: { variant: "teamblock" | "bench" }) {
    const block = variant === "teamblock";
    const y = block ? 158 : 98;
    const label = block
        ? "Grundriss: ein TeamBlock 4 mit vier getrennten Plätzen in der Raummitte"
        : "Grundriss: eine Creative Bench mit einer gemeinsamen Fläche für vier Personen";
    return (
        <svg viewBox="-300 -230 600 460" role="img" aria-label={label} fill="none" stroke="var(--ink)" strokeWidth="2">
            <path d="M-290 -220H290V220H-290V120M-290 40V-220" strokeWidth="7" />
            <path d="M-290 40h80a80 80 0 0 1-80 80" stroke="var(--control)" />
            <path d="M-160 -220H-20M40 -220H180" stroke="var(--white)" strokeWidth="3" />
            {[-1, 1].flatMap((s) => [-1, 1].map((f) => <rect key={`${s}${f}`} x={s * 60 - 22} y={f * y - 22} width="44" height="44" rx="12" fill="var(--white)" stroke="var(--forest)" />))}
            {block ? (
                <>
                    {[-1, 1].flatMap((s) => [-1, 1].map((f) => <rect key={`${s}${f}`} x={s < 0 ? -120 : 0} y={f < 0 ? -120 : 40} width="120" height="80" fill="#cfa873" />))}
                    <rect x="-120" y="-40" width="240" height="80" fill="var(--sage)" />
                    <path d="M-112 0H112M0 -70V70" stroke="var(--forest)" strokeWidth="6" />
                </>
            ) : (
                <>
                    <rect x="-120" y="-60" width="240" height="120" fill="#ddbd85" />
                    <path d="M-96 -34h52v36h-52zM-20 -10h66v44h-66zM64 -44h38v52h-38z" fill="var(--white)" strokeWidth="1.5" />
                </>
            )}
        </svg>
    );
}
