import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";
import styles from "@/styles/inner-page.module.css";

export const metadata: Metadata = {
  title: "Polityka cookies",
  description: "Jakich plików cookie używa serwis i jak zarządzać zgodą na ich użycie.",
};

export default function CookiePolicyPage() {
  return (
    <>
      <header className={styles.header}>
        <div className="shell">
          <span className={styles.eyebrow}>Dokument prawny</span>
          <h1>Polityka cookies</h1>
          <p className={styles.intro}>
            Krótkie wyjaśnienie, jakie pliki cookie zapisuje ten serwis i po
            co, bez zbędnego owijania w bawełnę.
          </p>
        </div>
      </header>

      <section className={styles.section}>
        <div className="shell">
          <div className={styles.prose}>
            <h2>1. Czym są pliki cookie</h2>
            <p>
              To niewielkie pliki tekstowe zapisywane przez przeglądarkę na
              urządzeniu Użytkownika, pozwalające stronie zapamiętać pewne
              informacje pomiędzy odwiedzinami.
            </p>

            <h2>2. Jakich cookie używa ten serwis</h2>
            <p>
              <strong>Niezbędne</strong> — zapamiętują decyzję podjętą w
              banerze zgody na cookie (klucz{" "}
              <code>zgoda-cookies</code> w pamięci lokalnej przeglądarki).
              Bez nich baner pojawiałby się przy każdej wizycie. Ta kategoria
              jest zawsze aktywna i nie wymaga zgody.
            </p>
            <p>
              <strong>Analityczne i reklamowe</strong> — ładowane wyłącznie
              po wyrażeniu zgody w banerze cookie. Jeśli serwis ma
              skonfigurowany identyfikator Google Ads / Google tag, po
              Twojej zgodzie ładowany jest skrypt <code>gtag.js</code>,
              pozwalający mierzyć skuteczność kampanii reklamowych i ruch na
              stronie. Bez zgody ten skrypt w ogóle się nie wczytuje.
            </p>

            <h2>3. Zarządzanie zgodą</h2>
            <p>
              Decyzję można w każdej chwili zmienić, czyszcząc dane strony w
              ustawieniach przeglądarki (pamięć lokalną dla domeny{" "}
              {siteConfig.domain}) — baner zgody pojawi się ponownie przy
              kolejnej wizycie. Większość przeglądarek pozwala też
              zablokować pliki cookie na poziomie ustawień ogólnych,
              niezależnie od decyzji podjętej na stronie.
            </p>

            <h2>4. Okres przechowywania</h2>
            <p>
              Informacja o decyzji dotyczącej cookie przechowywana jest w
              pamięci lokalnej przeglądarki bezterminowo, do momentu ręcznego
              wyczyszczenia danych strony przez Użytkownika. Ewentualne
              pliki cookie ustawiane przez Google (po wyrażeniu zgody) mają
              okresy ważności określone w politykach prywatności tych usług.
            </p>

            <h2>5. Cookies podmiotów trzecich</h2>
            <p>
              Jedynym podmiotem trzecim, który może ustawiać własne pliki
              cookie na tej stronie — i wyłącznie po wyrażeniu zgody — jest
              Google, w związku z ewentualnym pomiarem skuteczności kampanii
              reklamowych. Serwis nie korzysta z żadnych innych narzędzi
              śledzących ani z cookie reklamowych podmiotów trzecich poza
              wymienionym.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
