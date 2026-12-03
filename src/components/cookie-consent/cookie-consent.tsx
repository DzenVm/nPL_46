"use client";

import { useEffect, useState } from "react";
import Script from "next/script";
import Link from "next/link";
import styles from "./cookie-consent.module.css";

type Consent = "all" | "necessary";
const STORAGE_KEY = "zgoda-cookies";

const ADS_ID = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID;

export function CookieConsent({ nonce }: { nonce?: string }) {
  const [consent, setConsent] = useState<Consent | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored === "all" || stored === "necessary") {
        // Jednorazowy odczyt zgody z localStorage tuż po zamontowaniu —
        // window nie istnieje podczas SSR, więc wcześniej się nie da.
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setConsent(stored);
      }
    } catch {
      // localStorage bywa niedostępny (tryb prywatny, zablokowane storage) —
      // w takim wypadku po prostu pytamy o zgodę przy każdej wizycie.
    }
    setReady(true);
  }, []);

  function decide(value: Consent) {
    setConsent(value);
    try {
      window.localStorage.setItem(STORAGE_KEY, value);
    } catch {
      // brak trwałego zapisu nie blokuje dalszego korzystania ze strony
    }
  }

  const showBanner = ready && consent === null;
  const analyticsAllowed = consent === "all" && Boolean(ADS_ID);

  return (
    <>
      {analyticsAllowed && ADS_ID ? (
        <>
          <Script
            nonce={nonce}
            src={`https://www.googletagmanager.com/gtag/js?id=${ADS_ID}`}
            strategy="afterInteractive"
          />
          <Script id="gtag-init" nonce={nonce} strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${ADS_ID}');
            `}
          </Script>
        </>
      ) : null}

      {showBanner ? (
        <div className={styles.bar} role="dialog" aria-label="Zgoda na pliki cookie">
          <p className={styles.text}>
            Strona korzysta z niezbędnych plików cookie, a po Twojej zgodzie — również
            z analitycznych. Szczegóły w{" "}
            <Link href="/polityka-cookies">polityce cookies</Link>.
          </p>
          <div className={styles.actions}>
            <button
              type="button"
              className={styles.secondary}
              onClick={() => decide("necessary")}
            >
              Tylko niezbędne
            </button>
            <button
              type="button"
              className={styles.primary}
              onClick={() => decide("all")}
            >
              Akceptuję wszystkie
            </button>
          </div>
        </div>
      ) : null}
    </>
  );
}
