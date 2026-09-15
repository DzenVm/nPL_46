import type { Metadata } from "next";
import Image from "next/image";
import styles from "@/styles/inner-page.module.css";

export const metadata: Metadata = {
  title: "Mechaniki gry",
  description:
    "Pełny opis sześciu systemów gry: gospodarka, drzewo rozwoju, dyplomacja frakcji, eksploracja i mgła wojny, pory roku oraz tempo rozgrywki bez presji czasu.",
};

const SECTIONS = [
  {
    id: "gospodarka",
    label: "System 01",
    title: "Gospodarka: cztery surowce, jedna decyzja na turę",
    art: "/generated/mechanika-gospodarka.svg",
    paragraphs: [
      "Podstawą rozgrywki są cztery surowce: drewno, kamień, zboże i ruda. Każdy ma magazyn o ograniczonej pojemności — nadwyżka, która się w nim nie mieści, po prostu przepada, więc gromadzenie na zapas ma sens tylko do pewnego momentu.",
      "Drewno i kamień idą głównie w budowę, zboże utrzymuje populację i buforuje słabsze sezony, a ruda otwiera dostęp do zaawansowanych budynków i części gałęzi technologicznej związanej z obronnością. Wymiana z sąsiednimi frakcjami pozwala zamienić nadwyżkę jednego surowca na brakujący inny, ale kurs zależy od aktualnych relacji dyplomatycznych.",
    ],
    bullets: [
      "Cztery surowce: drewno, kamień, zboże, ruda",
      "Magazyn ma limit — nadwyżka przepada",
      "Kurs wymiany zależy od relacji z sąsiadami",
    ],
  },
  {
    id: "rozwoj",
    label: "System 02",
    title: "Rozwój technologiczny: cztery gałęzie, jeden wybór na start",
    art: null,
    paragraphs: [
      "Drzewo rozwoju dzieli się na cztery gałęzie: rolnictwo, budownictwo obronne, dyplomację i naukę. Każda ma własną ścieżkę węzłów — od prostych usprawnień, jak lepsze narzędzia rolnicze, po technologie, które realnie zmieniają zasady gry, jak długoterminowe traktaty handlowe.",
      "Nie da się rozwijać wszystkich gałęzi jednocześnie w tym samym tempie — każda tura badawcza to wybór, który zawęża opcje na kolejne dekady. Gałąź rolnicza przyspiesza produkcję zboża, obronna zwiększa odporność murów, dyplomatyczna otwiera korzystniejsze warunki traktatów, a naukowa skraca czas kolejnych odkryć.",
    ],
    bullets: [
      "Cztery gałęzie: rolnictwo, obronność, dyplomacja, nauka",
      "Węzły odblokowywane stopniowo, nie od razu",
      "Wybór gałęzi zawęża opcje na kolejne dekady",
    ],
  },
  {
    id: "dyplomacja",
    label: "System 03",
    title: "Dyplomacja: sąsiedzi, którzy pamiętają",
    art: "/generated/mechanika-dyplomacja.svg",
    paragraphs: [
      "Na mapie działają frakcje sterowane przez komputer, z którymi można negocjować pakty o nieagresji, umowy handlowe albo wymianę informacji wywiadowczych o terenie. Każda z nich ma swój charakter — jedne chętniej handlują, inne trudniej się do czegokolwiek zobowiązują.",
      "Złamanie traktatu nie jest karane od razu, ale obniża zaufanie na dłużej — kolejne negocjacje z tą samą frakcją będą trudniejsze, a warunki gorsze. Dyplomacja wymaga tu konsekwencji, nie tylko chwilowej kalkulacji zysków.",
    ],
    bullets: [
      "Trzy typy umów: nieagresja, handel, wymiana informacji",
      "Złamany traktat obniża zaufanie na dłużej",
      "Każda frakcja ma inny styl negocjacji",
    ],
  },
  {
    id: "eksploracja",
    label: "System 04",
    title: "Eksploracja: mapa, która nie pokazuje wszystkiego",
    art: "/generated/mechanika-eksploracja.svg",
    paragraphs: [
      "Na starcie widoczne jest tylko najbliższe otoczenie osady. Reszta mapy pozostaje zakryta mgłą, dopóki nie wyślesz tam zwiadowców — a każdy zwiadowca to jedna para rąk mniej przy pracy w polu, więc eksploracja ma realny koszt gospodarczy.",
      "Odkryty teren może kryć ruiny z krótkimi opisami, złoża rudy warte zabezpieczenia albo naturalne granice, które łatwiej bronić niż otwarte równiny. Decyzja, gdzie skierować zwiadowców, wpływa bezpośrednio na to, gdzie potem warto się rozbudowywać.",
    ],
    bullets: [
      "Mapa odsłania się tylko tam, gdzie byli zwiadowcy",
      "Każdy zwiadowca to koszt — mniej rąk do pracy",
      "Odkryty teren bywa różny: ruiny, złoża, naturalne granice",
    ],
  },
  {
    id: "pory-roku",
    label: "System 05",
    title: "Pory roku: ten sam rok, inne priorytety co sezon",
    art: "/generated/mechanika-pory-roku.svg",
    paragraphs: [
      "Cykl pór roku zmienia dostępność surowców: wiosna sprzyja handlowi i otwiera szlaki, lato przyspiesza wzrost plonów, jesień to czas zbiorów i przygotowań, a zima ogranicza produkcję zboża i utrudnia budowę. Ten sam plan, który sprawdza się latem, bywa zbyt ryzykowny w zimie.",
      "Do tego dochodzą wydarzenia losowe — susza, migracja ludności szukającej schronienia, odkrycie nieznanego wcześniej złoża. Nie da się ich przewidzieć co do tury, ale dobrze zbudowana gospodarka zwykle ma margines, żeby je wchłonąć bez większych strat.",
    ],
    bullets: [
      "Cztery pory roku, każda inaczej rozkłada priorytety",
      "Wydarzenia losowe: susza, migracja, nowe złoża",
      "Dobra gospodarka ma margines na nieprzewidziane sytuacje",
    ],
  },
  {
    id: "tempo",
    label: "System 06",
    title: "Tempo: bez zegara, bez kar za przerwę",
    art: null,
    paragraphs: [
      "Nie ma limitu czasu na podjęcie decyzji w ramach tury i nie ma mechanizmu, który obniżałby Twoją pozycję za to, że nie zalogowałeś się przez kilka dni. Gra czeka dokładnie w takim stanie, w jakim ją zostawiłeś.",
      "To założenie wynika wprost z tego, że gra jest dla jednej osoby — nie trzeba konkurować z czasem innych graczy, więc nie ma powodu, żeby wymuszać pośpiech. Jedyna presja, jaka tu występuje, wynika z samej symulacji — zbliżającej się zimy, malejących zapasów — nie z zewnętrznego zegara.",
    ],
    bullets: [
      "Brak limitu czasu na turę",
      "Brak kar za przerwę w graniu",
      "Presja wynika z symulacji, nie z zewnętrznego zegara",
    ],
  },
];

export default function MechanicsPage() {
  return (
    <>
      <header className={styles.header}>
        <div className="shell">
          <span className={styles.eyebrow}>Mechaniki</span>
          <h1>Sześć systemów, opisanych po kolei</h1>
          <p className={styles.intro}>
            To rozwinięcie skrótowych opisów ze strony głównej — każdy system
            z osobna, z przykładami tego, jak wygląda w praktyce.
          </p>
        </div>
      </header>

      {SECTIONS.map((section) => (
        <section key={section.id} id={section.id} className={styles.section}>
          <div className="shell">
            <span className={styles.sectionLabel}>{section.label}</span>
            <h2 style={{ marginBottom: "var(--space-4)" }}>{section.title}</h2>
            <div className={styles.twoCol}>
              <div className={styles.prose}>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                ))}
                <ul>
                  {section.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>
              {section.art ? (
                <Image
                  src={section.art}
                  alt=""
                  width={760}
                  height={760}
                  unoptimized
                  style={{
                    width: "100%",
                    height: "auto",
                    borderRadius: "var(--radius-lg)",
                    border: "1px solid var(--line-soft)",
                  }}
                />
              ) : null}
            </div>
          </div>
        </section>
      ))}
    </>
  );
}
