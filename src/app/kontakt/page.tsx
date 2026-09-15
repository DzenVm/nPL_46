import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form/contact-form";
import { siteConfig } from "@/lib/site-config";
import styles from "@/styles/inner-page.module.css";

export const metadata: Metadata = {
  title: "Kontakt",
  description:
    "Formularz kontaktowy i bezpośredni adres e-mail. Wiadomości czyta i odbiera jedna osoba — bez działu obsługi klienta.",
};

export default function ContactPage() {
  return (
    <>
      <header className={styles.header}>
        <div className="shell">
          <span className={styles.eyebrow}>Kontakt</span>
          <h1>Napisz — czytam to osobiście</h1>
          <p className={styles.intro}>
            Błąd, pytanie, uwaga do balansu gospodarki albo coś, co po prostu
            nie działa tak, jak powinno — każda wiadomość trafia do jednej
            skrzynki, którą sam sprawdzam. Zwykle odpowiadam w ciągu kilku
            dni roboczych.
          </p>
        </div>
      </header>

      <section className={styles.section}>
        <div className="shell">
          <div className={styles.twoCol}>
            <ContactForm />
            <div className={styles.prose}>
              <h3>Wolisz zwykłego maila?</h3>
              <p>
                Bez problemu — napisz bezpośrednio na{" "}
                <a
                  href={`mailto:${siteConfig.contactEmail}`}
                  style={{ color: "var(--amber-300)" }}
                >
                  {siteConfig.contactEmail}
                </a>
                . Formularz obok trafia dokładnie na ten sam adres, więc
                wybór zależy wyłącznie od wygody.
              </p>
              <p>
                Nie ma tu automatycznych odpowiedzi ani gotowych skryptów —
                jeśli coś zgłosisz, odpiszę, kiedy będę miał realną
                odpowiedź, nie wcześniej.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
