import { useState } from "react";

// Shown only when the page is opened inside the Instagram / Facebook app's built-in browser.
// A website can't force those apps to open the real browser, so:
//  - Android: a button that hands the page over to Chrome (works reliably).
//  - iPhone: a short tip on how to open it in Safari (Apple allows no reliable shortcut).

const ua = typeof navigator !== "undefined" ? navigator.userAgent : "";
const inApp = /Instagram|FBAN|FBAV|FB_IAB|FBIOS/i.test(ua);
const isAndroid = /Android/i.test(ua);
const appName = /Instagram/i.test(ua) ? "Instagram" : "Facebook";

export default function InAppBanner() {
  const [hidden, setHidden] = useState(false);
  if (!inApp || hidden) return null;

  const { host, pathname, search } = window.location;
  const chromeIntent = `intent://${host}${pathname}${search}#Intent;scheme=https;package=com.android.chrome;end`;

  return (
    <div className="inapp" role="note">
      <p>
        Du tittar i {appName}s webbläsare.{" "}
        {isAndroid ? (
          "För bäst upplevelse, öppna sidan i Chrome."
        ) : (
          <>
            För bäst upplevelse: tryck på <b>⋯</b> uppe till höger och välj att öppna i webbläsaren (Safari).
          </>
        )}
      </p>
      <div className="inapp-actions">
        {isAndroid && (
          <a className="inapp-btn" href={chromeIntent}>
            Öppna i Chrome
          </a>
        )}
        <button className="inapp-close" onClick={() => setHidden(true)} aria-label="Stäng">
          ×
        </button>
      </div>
    </div>
  );
}
