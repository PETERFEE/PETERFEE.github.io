"use client";

import { useRef, useState, type CSSProperties, type FormEvent } from "react";
import { decryptPrivateContent } from "@/lib/private-access.mjs";
import { withBasePath } from "@/lib/paths";
import styles from "./private-page.module.css";

type Content = {
  title: string;
  paragraphs: string[];
  projects?: { title: string; description: string; html: string }[];
};

const matrixAlphabet = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const matrixRows = Array.from({ length: 32 }, (_, row) =>
  Array.from({ length: 96 }, (_, column) => {
    const value = ((row + 7) * 7919 + (column + 11) * 104729 + row * column * 31) % 101;
    return value % 4 === 0 ? " " : matrixAlphabet[(value + column * 7) % matrixAlphabet.length];
  }).join(" "),
);

export function PrivatePage() {
  const [content, setContent] = useState<Content | null>(null);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const heading = useRef<HTMLHeadingElement>(null);
  const passwordInput = useRef<HTMLInputElement>(null);
  const usernameInput = useRef<HTMLInputElement>(null);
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
      const response = await fetch(withBasePath("/private/content.json"), { cache: "no-store" });
      if (!response.ok) {
        setError("Unable to load private content. Please try again.");
        return;
      }
      const payload = await response.json();
      const unlocked: Content = JSON.parse(await decryptPrivateContent(payload, username, password));
      setContent(unlocked);
      setUsername("");
      setPassword("");
      requestAnimationFrame(() => heading.current?.focus());
    } catch {
      setError("Access denied. Check your username and password.");
      setPassword("");
      requestAnimationFrame(() => passwordInput.current?.focus());
    } finally {
      setBusy(false);
    }
  }

  function lock() {
    setContent(null);
    setUsername("");
    setPassword("");
    setError("");
    setFullscreenError("");
    requestAnimationFrame(() => usernameInput.current?.focus());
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
        <div className={styles.loginScreen}>
          <div className={styles.matrix} aria-hidden="true">
            {matrixRows.map((row, index) => (
              <span key={index} style={{ "--row": index } as CSSProperties}>{row}</span>
            ))}
          </div>
          <h1 id="private-title" className={styles.screenReaderOnly}>Private page sign in</h1>
          <form onSubmit={unlock} className={styles.form} aria-busy={busy} autoComplete="off">
            <div className={styles.field}>
              <label htmlFor="private-username">Username:</label>
              <input
                id="private-username"
                ref={usernameInput}
                className={styles.input}
                type="text"
                name="private-user"
                autoComplete="off"
                autoCapitalize="none"
                spellCheck={false}
                required
                value={username}
                onChange={(event) => setUsername(event.target.value)}
                readOnly={busy}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? "private-error" : undefined}
              />
            </div>
            <div className={styles.field}>
              <label htmlFor="private-password">Password:</label>
            <input
              id="private-password"
              ref={passwordInput}
              className={styles.input}
              type="password"
              name="private-secret"
              autoComplete="off"
              required
              minLength={6}
              maxLength={6}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              readOnly={busy}
              aria-invalid={Boolean(error)}
              aria-describedby={`private-password-hint${error ? " private-error" : ""}`}
            />
              <p className={styles.hint} id="private-password-hint">Password length: 6</p>
            </div>
            {error && <p className={styles.error} id="private-error" role="alert">{error}</p>}
            <button className={styles.loginButton} disabled={busy} type="submit">
              {busy ? "Unlocking…" : "Enter"}
            </button>
            <noscript><p className={styles.hint}>Enable JavaScript to unlock this page.</p></noscript>
          </form>
        </div>
      )}
    </section>
  );
}
