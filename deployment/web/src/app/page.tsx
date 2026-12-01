"use client";

import { useEffect, useMemo, useRef, useState } from "react";

import ResultView from "@/components/ResultView";
import { listModels, predict, type ModelInfo, type Prediction } from "@/lib/api/client";
import styles from "./page.module.css";

const ARCH_NAMES: Record<string, string> = {
  segformer: "SegFormer",
  unet: "U-Net",
  deeplab: "DeepLabV3+",
};
const BACKBONE_NAMES: Record<string, string> = {
  mit_b0: "MiT-B0",
  mit_b3: "MiT-B3",
  mit_b5: "MiT-B5",
  resnet34: "ResNet-34",
  resnet50: "ResNet-50",
  resnet101: "ResNet-101",
};
const INIT_NAMES: Record<string, string> = {
  raw: "None (from scratch)",
  imagenet: "ImageNet",
  aerial: "Aerial (tree canopy)",
  ade: "ADE20K",
  drone: "Drone",
};
const LEVEL_NAMES: Record<string, string> = {
  none: "None",
  low: "Low",
  moderate: "Moderate",
  high: "High",
};

const COVERAGE_SCALE = 10;
const CUT_OFFS = [1.1, 4.5];
const ZONES = [
  { level: "low", size: CUT_OFFS[0] },
  { level: "moderate", size: CUT_OFFS[1] - CUT_OFFS[0] },
  { level: "high", size: COVERAGE_SCALE - CUT_OFFS[1] },
];

export default function Dashboard() {
  const [model, setModel] = useState<ModelInfo | null>(null);
  const [photo, setPhoto] = useState<File | null>(null);
  const [result, setResult] = useState<Prediction | null>(null);
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");

  const latestRequest = useRef(0);

  const photoUrl = useMemo(() => (photo ? URL.createObjectURL(photo) : null), [photo]);

  useEffect(() => {
    listModels()
      .then((rows) => setModel(best(rows)))
      .catch(() => setError("Cannot reach the server. It may be waking up, refresh in a minute."));
  }, []);

  async function pickPhoto(file: File | undefined) {
    if (!file || !model) return;

    setPhoto(file);
    setResult(null);
    setStatus("Analysing...");
    setError("");

    const request = ++latestRequest.current;
    try {
      const answer = await predict(file, model.arch, model.backbone, model.init);
      if (request !== latestRequest.current) return;
      setResult(answer);
    } catch (e) {
      if (request !== latestRequest.current) return;
      setError((e as Error).message);
    }
    setStatus("");
  }

  const picker = (
    <input
      type="file"
      accept="image/jpeg,image/png"
      aria-label="Upload an aerial photo"
      disabled={!model}
      onChange={(e) => pickPhoto(e.target.files?.[0])}
    />
  );

  return (
    <>
      <header className={styles.nav}>
        <div className={styles.navInner}>
          <p className={styles.navTitle}>PDIS-Net</p>
          {photo && (
            <label className={styles.navButton}>
              Replace
              {picker}
            </label>
          )}
        </div>
      </header>

      <main className={styles.page}>
        <div className={styles.titleBlock}>
          <h1>Plastic Waste Monitoring Dashboard</h1>
          <p>Segment floating plastic in aerial photos.</p>
        </div>

        <section className={styles.photoCard}>
          {!photoUrl && (
            <label className={styles.empty}>
              <svg
                width="48"
                height="48"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
                <circle cx="9" cy="9" r="2" />
                <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
              </svg>
              <strong>No Photo</strong>
              Drop an aerial photo here, JPG or PNG.
              <span className={styles.button}>{model ? "Choose Photo" : "Connecting..."}</span>
              {picker}
            </label>
          )}

          {photoUrl && !result && (
            <div className={styles.stage}>
              <img src={photoUrl} alt="Uploaded aerial photo" />
              {status && (
                <p className={styles.hud}>
                  <i className={styles.spinner} />
                  {status}
                </p>
              )}
            </div>
          )}

          {photoUrl && result && <ResultView photoUrl={photoUrl} maskB64={result.mask_png_b64} />}
        </section>

        <aside className={styles.side}>
          <section>
            <div className={styles.summary}>
              <div className={styles.summaryHead}>
                <h2>Plastic Coverage</h2>
                {result && (
                  <span className={`${styles.badge} ${styles[result.level]}`}>{LEVEL_NAMES[result.level]}</span>
                )}
              </div>
              <p className={`${styles.value} ${result ? "" : styles.waiting}`}>
                {result ? result.coverage_pct.toFixed(2) : "—"}
                {result && <small>%</small>}
              </p>
              <div className={styles.gauge}>
                {ZONES.map((zone) => (
                  <span
                    key={zone.level}
                    className={`${styles[zone.level]} ${result && result.level !== zone.level ? styles.dim : ""}`}
                    style={{ flex: zone.size }}
                  >
                    {LEVEL_NAMES[zone.level]}
                  </span>
                ))}
                {result && (
                  <i
                    className={styles.thumb}
                    style={{ left: `${Math.min(result.coverage_pct / COVERAGE_SCALE, 1) * 100}%` }}
                  />
                )}
              </div>
            </div>
            <p className={styles.footnote}>
              Low &lt; {CUT_OFFS[0]}% ≤ Moderate &lt; {CUT_OFFS[1]}% ≤ High: the bottom, middle and top third of the
              1,474 FloPWD photos that contain plastic. Not a water-quality rating.
            </p>
          </section>

          {error && (
            <p className={styles.error} role="alert">
              {error}
            </p>
          )}

          {result && (
            <section>
              <h2 className={styles.sectionTitle}>Details</h2>
              <dl className={styles.list}>
                <div>
                  <dt>Photo size</dt>
                  <dd>
                    {result.width} × {result.height}
                  </dd>
                </div>
                <div>
                  <dt>Inference time</dt>
                  <dd>{result.inference_ms} ms</dd>
                </div>
              </dl>
            </section>
          )}

          <section>
            <h2 className={styles.sectionTitle}>Model</h2>
            <dl className={styles.list}>
              <div>
                <dt>Server</dt>
                <dd className={model ? styles.online : ""}>{model ? "Connected" : "Connecting..."}</dd>
              </div>
              {model && (
                <>
                  <div>
                    <dt>Architecture</dt>
                    <dd>
                      {ARCH_NAMES[model.arch] ?? model.arch} {BACKBONE_NAMES[model.backbone] ?? model.backbone}
                    </dd>
                  </div>
                  <div>
                    <dt>Pretrained on</dt>
                    <dd>{INIT_NAMES[model.init] ?? model.init}</dd>
                  </div>
                  <div>
                    <dt>Test mIoU</dt>
                    <dd>{model.miou.toFixed(3)}</dd>
                  </div>
                </>
              )}
            </dl>
          </section>
        </aside>
      </main>
    </>
  );
}

function best(rows: ModelInfo[]) {
  return rows.reduce((top, row) => (row.miou > top.miou ? row : top));
}
