"use client";

import { useEffect, useRef } from "react";

import styles from "./Tutorial.module.css";

const SEEN_KEY = "pdis-tutorial-seen";

export default function Tutorial() {
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    try {
      if (localStorage.getItem(SEEN_KEY)) return;
    } catch {
      // storage blocked by the browser: just show the tutorial
    }
    dialog.current?.showModal();
  }, []);

  function remember() {
    try {
      localStorage.setItem(SEEN_KEY, "1");
    } catch {
      // storage blocked: it will show again next visit, that's fine
    }
  }

  return (
    <>
      <button type="button" className={styles.help} onClick={() => dialog.current?.showModal()}>
        Help
      </button>

      <dialog
        ref={dialog}
        className={styles.dialog}
        aria-labelledby="tutorial-title"
        onClose={remember}
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
      >
        <div className={styles.body}>
          <h2 id="tutorial-title">How to Use</h2>
          <ol className={styles.steps}>
            <li>
              <strong>Choose a photo.</strong> Tap Choose Photo, or drop an aerial photo of water on the box. JPG or
              PNG, up to 10 MB.
            </li>
            <li>
              <strong>Wait a few seconds.</strong> Our server looks for the plastic. On the first visit it can take up
              to a minute to wake up.
            </li>
            <li>
              <strong>Compare.</strong> Drag the white line on the photo. Left is your photo, right shows the detected
              plastic in red.
            </li>
            <li>
              <strong>Read the result.</strong> Plastic Coverage is how much of the photo is plastic. Low, Moderate or
              High compares it with 1,474 FloPWD photos that contain plastic.
            </li>
            <li>
              <strong>Try another.</strong> Tap Replace at the top right.
            </li>
          </ol>

          <h3 className={styles.aboutTitle}>About</h3>
          <div className={styles.about}>
            <p>© 2026 PDIS-Net team. Undergraduate thesis project, BINUS University. Research demo, results can be wrong.</p>
            <p>
              Model: SegFormer (Xie et al., 2021) with a MiT-B3 encoder pretrained on ImageNet, trained on the FloPWD
              2025 dataset (Dal Lake Floating Plastic Waste Detection). Dataset photos belong to their original authors.
            </p>
            <p>Your photo is only used for this analysis and is not stored.</p>
            <p>Icons: Lucide (ISC License). Font: Inter (SIL Open Font License 1.1).</p>
          </div>
        </div>

        <form method="dialog" className={styles.footer}>
          <button className={styles.done}>Got It</button>
        </form>
      </dialog>
    </>
  );
}
