import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";
import styles from "@/styles/inner-page.module.css";

export const metadata: Metadata = {
  title: "Polityka prywatności",
  description: "Zasady przetwarzania danych osobowych osób korzystających z serwisu.",
  robots: { index: true, follow: true },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <header className={styles.header}>
        <div className="shell">
          <span className={styles.eyebrow}>Dokument prawny</span>
          <h1>Polityka prywatności</h1>
          <p className={styles.intro}>
            Ostatnia aktualizacja: wrzesień 2026. Poniżej opisane jest, jakie
            dane są przetwarzane w związku z korzystaniem z tego serwisu, w
            jakim celu i na jakiej podstawie.
          </p>
        </div>
      </header>

      <section className={styles.section}>
        <div className="shell">
          <div className={styles.prose}>
            <h2>1. Administrator danych</h2>
            <p>
              Administratorem danych osobowych przetwarzanych w związku z
              korzystaniem z serwisu dostępnego pod adresem{" "}
              <strong>{siteConfig.domain}</strong> jest osoba prowadząca ten
              serwis. Kontakt w sprawach dotyczących danych osobowych:{" "}
              <a href={`mailto:${siteConfig.contactEmail}`}>
                {siteConfig.contactEmail}
              </a>
              .
            </p>

            <h2>2. Jakie dane są przetwarzane</h2>
            <p>Serwis przetwarza dwie kategorie danych:</p>
            <ul>
              <li>
                <strong>Dane podane dobrowolnie</strong> — imię (opcjonalnie),
                adres e-mail i treść wiadomości przesłane przez formularz
                kontaktowy.
              </li>
              <li>
                <strong>Dane techniczne</strong> — standardowe logi serwera
                (adres IP, znacznik czasu, typ przeglądarki), gromadzone
                automatycznie przez infrastrukturę hostingową w celach
                bezpieczeństwa i diagnostyki.
              </li>
            </ul>
            <p>
              Test stylu dowodzenia dostępny na stronie głównej nie zapisuje
              żadnych odpowiedzi — wynik liczony jest doraźnie na serwerze i
              znika razem z odpowiedzią wysłaną do przeglądarki.
            </p>

            <h2>3. Cele i podstawy prawne przetwarzania</h2>
            <p>
              Dane z formularza kontaktowego przetwarzane są w celu udzielenia
              odpowiedzi na przesłane zapytanie — na podstawie art. 6 ust. 1
              lit. b i f Rozporządzenia RODO (podjęcie działań na żądanie
              osoby, której dane dotyczą, oraz prawnie uzasadniony interes
              administratora polegający na prowadzeniu korespondencji). Dane
              techniczne przetwarzane są na podstawie prawnie uzasadnionego
              interesu związanego z bezpieczeństwem i utrzymaniem serwisu.
            </p>

            <h2>4. Pliki cookie</h2>
            <p>
              Serwis wykorzystuje pliki cookie — niezbędne zawsze oraz
              analityczne wyłącznie po wyrażeniu zgody. Szczegółowy opis
              znajduje się w{" "}
              <a href="/polityka-cookies">polityce cookies</a>.
            </p>

            <h2>5. Odbiorcy danych</h2>
            <p>
              Dane mogą być przetwarzane przez podmioty dostarczające
              infrastrukturę techniczną niezbędną do działania serwisu —
              dostawcę hostingu oraz, jeśli wiadomość zostanie wysłana przez
              formularz, dostawcę usługi wysyłki wiadomości e-mail. Za zgodą
              wyrażoną w banerze cookie dane o ruchu na stronie mogą być
              przekazywane do Google w zakresie niezbędnym do działania
              narzędzi analitycznych i reklamowych.
            </p>

            <h2>6. Przekazywanie danych poza Europejski Obszar Gospodarczy</h2>
            <p>
              Część dostawców infrastruktury technicznej wykorzystywanej przez
              serwis może przetwarzać dane na serwerach zlokalizowanych poza
              EOG, w oparciu o standardowe klauzule umowne lub inne mechanizmy
              zgodności przewidziane w RODO.
            </p>

            <h2>7. Okres przechowywania danych</h2>
            <p>
              Wiadomości z formularza kontaktowego przechowywane są przez czas
              niezbędny do udzielenia odpowiedzi oraz przez okres
              przedawnienia ewentualnych roszczeń. Logi techniczne
              przechowywane są zgodnie z domyślnymi ustawieniami dostawcy
              hostingu, standardowo nie dłużej niż kilkanaście miesięcy.
            </p>

            <h2>8. Prawa osoby, której dane dotyczą</h2>
            <p>Każdej osobie przysługuje prawo do:</p>
            <ul>
              <li>dostępu do swoich danych i otrzymania ich kopii,</li>
              <li>sprostowania danych,</li>
              <li>usunięcia danych,</li>
              <li>ograniczenia przetwarzania,</li>
              <li>przenoszenia danych,</li>
              <li>
                wniesienia sprzeciwu wobec przetwarzania opartego na prawnie
                uzasadnionym interesie,
              </li>
              <li>
                wniesienia skargi do Prezesa Urzędu Ochrony Danych Osobowych.
              </li>
            </ul>
            <p>
              W celu skorzystania z powyższych praw wystarczy napisać na
              adres podany w punkcie 1.
            </p>

            <h2>9. Dobrowolność podania danych</h2>
            <p>
              Podanie danych w formularzu kontaktowym jest całkowicie
              dobrowolne, ale niezbędne, aby otrzymać odpowiedź na przesłane
              zapytanie.
            </p>

            <h2>10. Zmiany polityki prywatności</h2>
            <p>
              Treść tej polityki może być aktualizowana wraz z rozwojem
              serwisu — w szczególności po podłączeniu docelowej domeny oraz
              po uruchomieniu pełnej wersji gry. Aktualna wersja jest zawsze
              dostępna pod tym adresem.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
