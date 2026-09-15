import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import styles from "./site-footer.module.css";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className="shell">
        <div className={styles.grid}>
          <div>
            <p className={styles.lead}>
              <strong>{siteConfig.domain}</strong>
              <br />
              Projekt jednej osoby zajmującej się projektowaniem systemów w grach
              strategicznych. Bez wydawcy, bez zespołu marketingu — stąd ten
              surowy, roboczy ton na całej stronie.
            </p>
          </div>

          <nav aria-label="Mapa strony">
            <p className={styles.heading}>Strona</p>
            <ul className={styles.list}>
              <li><Link href="/">Strona główna</Link></li>
              <li><Link href="/o-grze">O grze</Link></li>
              <li><Link href="/mechaniki">Mechaniki</Link></li>
              <li><Link href="/faq">Pytania i odpowiedzi</Link></li>
              <li><Link href="/kontakt">Kontakt</Link></li>
            </ul>
          </nav>

          <nav aria-label="Informacje prawne">
            <p className={styles.heading}>Informacje prawne</p>
            <ul className={styles.list}>
              <li><Link href="/polityka-prywatnosci">Polityka prywatności</Link></li>
              <li><Link href="/regulamin">Regulamin</Link></li>
              <li><Link href="/polityka-cookies">Polityka cookies</Link></li>
              <li>
                <a href={`mailto:${siteConfig.contactEmail}`}>
                  {siteConfig.contactEmail}
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <div className={styles.bottom}>
          <span>© {year} — wszystkie prawa zastrzeżone.</span>
          <span>Domena docelowa: {siteConfig.domain} (zostanie podpięta po rejestracji).</span>
        </div>
      </div>
    </footer>
  );
}
