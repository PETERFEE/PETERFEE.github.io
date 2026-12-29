"use client";

import { useRef, useState, type FormEvent } from "react";
import payload from "@/data/private-content.json";
import { decryptContent } from "@/lib/private-crypto.mjs";
import styles from "./private-page.module.css";

type Content = {
  title: string;
  paragraphs: string[];
  projects?: { title: string; description: string; html: string }[];
};

export function PrivatePage() {
  const [content, setContent] = useState<Content | null>(null);
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const heading = useRef<HTMLHeadingElement>(null);
  const passwordInput = useRef<HTMLInputElement>(null);
  const [fullscreenError, setFullscreenError] = useState("");

  async function unlock(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    setError("");
    if (!globalThis.crypto?.subtle) {
      setError("Please open this page over HTTPS to unlock it.");
      return;
    }
    setBusy(true);
    try {
      const unlocked: Content = JSON.parse(await decryptContent(payload, password));
      setContent(unlocked);
      setPassword("");
      requestAnimationFrame(() => heading.current?.focus());
    } catch {
      setError("Unable to unlock. Check your password and try again.");
      setPassword("");
      requestAnimationFrame(() => passwordInput.current?.focus());
    } finally {
      setBusy(false);
    }
  }

  function lock() {
    setContent(null);
    setPassword("");
    setError("");
    setFullscreenError("");
    requestAnimationFrame(() => passwordInput.current?.focus());
  }

  return (
    <section className={styles.section} aria-labelledby="private-title">
      {content ? (
        <>
          <div className={styles.header}>
            <h1 id="private-title" tabIndex={-1} ref={heading}>{content.title}</h1>
            <button className={styles.button} type="button" onClick={lock}>Lock page</button>
          </div>
          {content.paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
          {content.projects?.map((project, index) => (
            <article className={styles.project} key={index} aria-labelledby={`private-project-${index}`}>
              <div className={styles.projectHeader}>
                <div>
                  <h2 id={`private-project-${index}`}>{project.title}</h2>
                  <p className={styles.description}>{project.description}</p>
                </div>
                <button
                  className={styles.fullscreenButton}
                  type="button"
                  onClick={async (event) => {
                    const frame = event.currentTarget.closest("article")?.querySelector("iframe");
                    try {
                      if (!frame?.requestFullscreen) throw new Error("Fullscreen is unavailable.");
                      await frame.requestFullscreen();
                      setFullscreenError("");
                    } catch {
                      setFullscreenError("Fullscreen is unavailable in this browser. You can still use the animation below.");
                    }
                  }}
                >
                  Fullscreen
                </button>
              </div>
              <iframe
                className={styles.projectFrame}
                srcDoc={project.html}
                title={project.title}
                sandbox="allow-scripts"
                allow="fullscreen"
                allowFullScreen
                referrerPolicy="no-referrer"
              />
            </article>
          ))}
          {fullscreenError && <p role="status">{fullscreenError}</p>}
        </>
      ) : (
        <div className={styles.card}>
          <h1 id="private-title">Private page</h1>
          <p className={styles.intro}>Enter the password to continue.</p>
          <form onSubmit={unlock} className={styles.form} aria-busy={busy}>
            <label htmlFor="private-password">Password</label>
            <input
              id="private-password"
              ref={passwordInput}
              className={styles.input}
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              readOnly={busy}
              aria-invalid={Boolean(error)}
              aria-describedby={error ? "private-error" : undefined}
            />
            {error && <p className={styles.error} id="private-error" role="alert">{error}</p>}
            <button className={styles.button} disabled={busy} type="submit">
              {busy ? "Unlocking…" : "Unlock page"}
            </button>
          </form>
          <noscript><p>Enable JavaScript to unlock this page.</p></noscript>
        </div>
      )}
    </section>
  );
}
