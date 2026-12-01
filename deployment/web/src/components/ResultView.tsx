"use client";

import { useState } from "react";

import styles from "./ResultView.module.css";

export default function ResultView({ photoUrl, maskB64 }: { photoUrl: string; maskB64: string }) {
  const [split, setSplit] = useState(50);
  const [broken, setBroken] = useState(false);
  const maskUrl = `data:image/png;base64,${maskB64}`;

  if (broken) {
    return <p className={styles.noPreview}>This browser couldn&apos;t show the photo. The numbers are still correct.</p>;
  }

  return (
    <div className={styles.stage}>
      <img
        className={styles.image}
        src={photoUrl}
        alt="Uploaded aerial photo. Right of the line, detected plastic is shown in red."
        onError={() => setBroken(true)}
      />
      <div
        className={styles.highlight}
        style={{ maskImage: `url(${maskUrl})`, clipPath: `inset(0 0 0 ${split}%)` }}
      />
      <span className={styles.tagLeft}>Original</span>
      <span className={styles.tagRight}>Detected</span>
      <span className={styles.handle} style={{ left: `${split}%` }}>
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="m9 7-5 5 5 5" />
          <path d="m15 7 5 5-5 5" />
        </svg>
      </span>
      <input
        className={styles.slider}
        type="range"
        min={0}
        max={100}
        value={split}
        onChange={(e) => setSplit(Number(e.target.value))}
        aria-label="Compare the original photo with the detected plastic"
      />
    </div>
  );
}
