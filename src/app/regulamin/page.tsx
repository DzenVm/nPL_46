import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";
import styles from "@/styles/inner-page.module.css";

export const metadata: Metadata = {
  title: "Regulamin",
  description: "Zasady korzystania z serwisu i informacje o odpowiedzialności.",
};

export default function TermsPage() {
  return (
    <>
      <header className={styles.header}>
        <div className="shell">
          <span className={styles.eyebrow}>Dokument prawny</span>
          <h1>Regulamin serwisu</h1>
          <p className={styles.intro}>
            Ostatnia aktualizacja: wrzesień 2026. Krótki i konkretny
            regulamin — bez zbędnych zastrzeżeń, które i tak nikt nie czyta.
          </p>
        </div>
      </header>

      <section className={styles.section}>
        <div className="shell">
          <div className={styles.prose}>
            <h2>1. Postanowienia ogólne</h2>
            <p>
              Niniejszy regulamin określa zasady korzystania z serwisu
              dostępnego pod adresem <strong>{siteConfig.domain}</strong>,
              prezentującego informacje o przeglądarkowej grze strategicznej
              dla jednego gracza. Korzystanie z serwisu oznacza akceptację
              poniższych zasad.
            </p>

            <h2>2. Definicje</h2>
            <p>
              <strong>Serwis</strong> — strona internetowa dostępna pod
              adresem {siteConfig.domain}. <strong>Użytkownik</strong> —
              każda osoba odwiedzająca serwis. <strong>Administrator</strong>{" "}
              — osoba prowadząca serwis, wskazana w polityce prywatności.
            </p>

            <h2>3. Zasady korzystania z serwisu</h2>
            <p>
              Serwis udostępnia informacje o grze, formularz kontaktowy oraz
              interaktywny test stylu dowodzenia. Korzystanie z serwisu jest
              bezpłatne i nie wymaga rejestracji. Użytkownik zobowiązuje się
              do korzystania z serwisu w sposób zgodny z prawem, w
              szczególności do niepodejmowania prób zakłócenia jego
              działania (np. przeciążania formularza kontaktowego masowymi
              zgłoszeniami).
            </p>

            <h2>4. Prawa własności intelektualnej</h2>
            <p>
              Treści tekstowe, grafiki generowane proceduralnie oraz
              rozwiązania techniczne zastosowane w serwisie podlegają ochronie
              prawnoautorskiej. Kopiowanie i rozpowszechnianie treści serwisu
              bez zgody administratora jest niedozwolone, z wyjątkiem
              zakresu dozwolonego użytku wynikającego z obowiązujących
              przepisów.
            </p>

            <h2>5. Charakter usługi i odpowiedzialność</h2>
            <p>
              Serwis znajduje się w aktywnym rozwoju — część opisanych
              mechanik gry może zmieniać się wraz z kolejnymi wersjami.
              Administrator dokłada starań, aby informacje prezentowane w
              serwisie były aktualne i rzetelne, ale nie gwarantuje
              nieprzerwanego i bezbłędnego działania serwisu oraz zastrzega
              sobie prawo do czasowego wyłączenia dostępu w celach
              konserwacyjnych.
            </p>
            <h2>6. Reklamacje</h2>
            <p>
              Uwagi dotyczące działania serwisu można zgłaszać przez formularz
              w zakładce Kontakt lub bezpośrednio na adres{" "}
              <a href={`mailto:${siteConfig.contactEmail}`}>
                {siteConfig.contactEmail}
              </a>
              . Zgłoszenia rozpatrywane są indywidualnie, zwykle w ciągu
              kilku dni roboczych.
            </p>

            <h2>7. Postanowienia końcowe</h2>
            <p>
              Administrator zastrzega sobie prawo do zmiany regulaminu, w
              szczególności w związku z rozwojem serwisu i wprowadzaniem
              nowych funkcji. Aktualna wersja regulaminu jest zawsze dostępna
              pod tym adresem. W sprawach nieuregulowanych niniejszym
              regulaminem zastosowanie mają przepisy prawa polskiego.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
