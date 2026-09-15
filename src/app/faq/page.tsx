import type { Metadata } from "next";
import innerStyles from "@/styles/inner-page.module.css";
import styles from "./faq.module.css";

export const metadata: Metadata = {
  title: "Pytania i odpowiedzi",
  description:
    "Odpowiedzi na pytania o rozgrywkę, wymagania techniczne, dane i prywatność oraz stan prac nad grą.",
};

const GROUPS = [
  {
    title: "Rozgrywka",
    items: [
      {
        q: "Czy to gra dla wielu graczy?",
        a: "Nie — wyłącznie dla jednego gracza. Nie ma trybu rywalizacji z innymi ani wspólnych serwerów.",
      },
      {
        q: "Ile trwa jedna rozgrywka?",
        a: "Nie ma jednego, z góry określonego końca. To rozgrywka rozłożona na wiele sesji — trwa tak długo, jak chcesz jej poświęcać czas.",
      },
      {
        q: "Czy mogę przegrać?",
        a: "Tak — zaniedbana gospodarka albo seria nietrafionych decyzji dyplomatycznych może doprowadzić osadę do kryzysu, z którego trudno się podnieść. Gra sygnalizuje to z wyprzedzeniem, zanim stanie się nieodwracalne.",
      },
      {
        q: "Czy jest tu fabuła?",
        a: "Częściowa. Wydarzenia sezonowe i opisy ruin odkrywanych przez zwiadowców budują kontekst, ale to gra systemowa, nie liniowa opowieść z wyraźnym zakończeniem.",
      },
      {
        q: "Czy trzeba znać podobne gry strategiczne, żeby zacząć?",
        a: "Nie. Mechaniki wprowadzane są stopniowo — nie wszystkie naraz w pierwszej turze.",
      },
    ],
  },
  {
    title: "Dostęp i wymagania techniczne",
    items: [
      {
        q: "Czy muszę coś instalować?",
        a: "Nie — gra działa w przeglądarce, bez osobnego klienta do pobrania.",
      },
      {
        q: "Jakiej przeglądarki potrzebuję?",
        a: "Dowolnej aktualnej przeglądarki — Chrome, Firefox, Safari czy Edge w wersji z ostatnich dwóch lat.",
      },
      {
        q: "Czy trzeba płacić, żeby zacząć grać?",
        a: "Nie. Rozpoczęcie rozgrywki nie wymaga żadnej płatności ani podawania danych karty.",
      },
      {
        q: "Czy działa offline?",
        a: "Nie, do gry potrzebne jest połączenie z internetem.",
      },
      {
        q: "Czy jest wersja na telefon lub tablet?",
        a: "Interfejs jest responsywny, ale projekt powstaje z myślą o ekranie komputera — na mniejszych ekranach część widoku mapy bywa ciasna.",
      },
    ],
  },
  {
    title: "Dane i prywatność",
    items: [
      {
        q: "Czy zbierane są moje dane?",
        a: "Tylko te, które sam podasz w formularzu kontaktowym. Pełne informacje znajdziesz w polityce prywatności.",
      },
      {
        q: "Czy strona używa plików cookie?",
        a: "Tak — niezbędne są aktywne zawsze, a analityczne wyłącznie po Twojej zgodzie. Szczegóły opisuje polityka cookies.",
      },
      {
        q: "Co dzieje się z moim adresem e-mail po wysłaniu wiadomości?",
        a: "Trafia wyłącznie do mnie i nie jest udostępniany ani sprzedawany osobom trzecim.",
      },
    ],
  },
  {
    title: "Rozwój projektu",
    items: [
      {
        q: "Kto tworzy tę grę?",
        a: "Pojedyncza osoba projektująca mechaniki i piszącą kod — bez zespołu marketingu czy wydawcy.",
      },
      {
        q: "Czy mogę zgłosić uwagi albo błąd?",
        a: "Tak, przez formularz w zakładce Kontakt. Czytam każdą wiadomość osobiście.",
      },
      {
        q: "Czy pojawi się osobna aplikacja mobilna?",
        a: "Nie ma takich planów — gra pozostaje przeglądarkowa.",
      },
    ],
  },
];

export default function FaqPage() {
  return (
    <>
      <header className={innerStyles.header}>
        <div className="shell">
          <span className={innerStyles.eyebrow}>FAQ</span>
          <h1>Pytania i odpowiedzi</h1>
          <p className={innerStyles.intro}>
            Zebrane pytania, które najczęściej pojawiają się przy pierwszym
            kontakcie z grą — pogrupowane tematycznie.
          </p>
        </div>
      </header>

      <section className={innerStyles.section}>
        <div className="shell">
          {GROUPS.map((group) => (
            <div key={group.title} className={styles.group}>
              <h2 className={styles.groupTitle}>{group.title}</h2>
              {group.items.map((item) => (
                <details key={item.q} className={styles.item}>
                  <summary>{item.q}</summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
