import { Fragment, useState } from "react";

import { Icon } from "../components/Icon";
import styles from "./Marquee.module.css";

const MESSAGES = ["Printed in Austria", "Made for zoomies", "Layer by layer", "Designed for cats"];

function Messages({ hidden }: { hidden?: boolean }) {
    return (
        <p aria-hidden={hidden} lang="en">
            {MESSAGES.map((message) => (
                <Fragment key={message}>
                    <span>{message}</span>
                    <span aria-hidden="true">✳</span>
                </Fragment>
            ))}
        </p>
    );
}

export function Marquee() {
    const [paused, setPaused] = useState(false);
    return (
        <div className={styles.marquee}>
            <div className={styles.track} style={{ animationPlayState: paused ? "paused" : undefined }}>
                <Messages />
                <Messages hidden />
                <Messages hidden />
                <Messages hidden />
            </div>
            <button type="button" onClick={() => setPaused(!paused)} aria-label={paused ? "Laufband abspielen" : "Laufband anhalten"}>
                <Icon name={paused ? "play" : "pause"} />
            </button>
        </div>
    );
}
