import React from "react";
import { BROCHURES, BrochureKey } from "../content/brochures";

export function BrochureButton({
    k,
    label = "Download brochure (PDF)",
    className = "",
}: {
    k?: BrochureKey;          // omit if no PDF yet
    label?: string;
    className?: string;
}) {
    const entry = k ? BROCHURES[k] : undefined;

    if (!k || !entry || entry.status !== 'available' || !entry.url) {
        return (
            <button
                disabled
                className={
                    "inline-flex items-center justify-center border border-white/15 bg-white/5 px-5 py-3 text-[10px] tracking-[0.18em] uppercase opacity-40 cursor-not-allowed " +
                    className
                }
            >
                Brochure coming soon
            </button>
        );
    }

    return (
        <a
            href={entry.url}
            target="_blank"
            rel="noopener noreferrer"
            className={
                "inline-flex items-center justify-center border border-white/15 bg-white/5 px-5 py-3 text-[12px] tracking-[0.18em] uppercase hover:bg-white/10 transition-all " +
                className
            }
        >
            {label}
        </a>
    );
}
