import type { Metadata } from "next";
import styles from "@/styles/inner-page.module.css";

export const metadata: Metadata = {
  title: "O grze",
  description:
    "Skąd wziął się pomysł na tę grę, czym różni się od innych przeglądarkowych strategii i na jakim etapie jest teraz — bez marketingowego lukru.",
};

const TIMELINE = [
  {
    title: "Gospodarka i zarządzanie zasobami",
    status: "done" as const,
    statusLabel: "Testowane",
    text: "Podstawowy cykl produkcji, magazynowania i wymiany surowców działa i jest na bieżąco balansowany na podstawie rozgrywek testowych.",
  },
  {
    title: "Mapa i mgła wojny",
    status: "done" as const,
    statusLabel: "Testowane",
    text: "Odsłanianie terenu przez zwiadowców działa w wersji roboczej — trwa dopracowywanie tempa, w jakim mapa się otwiera.",
  },
  {
    title: "Dyplomacja frakcji",
    status: "progress" as const,
    statusLabel: "W trakcie",
    text: "Reakcje frakcji na złamane traktaty są dopracowywane, żeby nie były ani zbyt mściwe, ani zbyt pobłażliwe.",
  },
  {
    title: "Drzewo rozwoju technologicznego",
    status: "progress" as const,
    statusLabel: "W trakcie",
    text: "Trzy z czterech gałęzi mają już komplet węzłów, gałąź naukowa wciąż rośnie i zmienia się między wersjami.",
  },
  {
    title: "Wydarzenia sezonowe",
    status: "planned" as const,
    statusLabel: "Planowane",
    text: "Pierwsze szkice fabularnych wydarzeń losowych — na razie na papierze, nie w kodzie.",
  },
];

export default function AboutPage() {
  return (
    <>
      <header className={styles.header}>
        <div className="shell">
          <span className={styles.eyebrow}>O grze</span>
          <h1>Skąd się to wzięło i dokąd zmierza</h1>
          <p className={styles.intro}>
            Nie ma tu działu marketingu, który spisałby ładniejszą wersję
            historii — jest tylko to, co faktycznie doprowadziło do
            powstania tego projektu i to, na jakim etapie realnie się
            znajduje.
          </p>
        </div>
      </header>

      <section className={styles.section}>
        <div className="shell">
          <span className={styles.sectionLabel}>Początek</span>
          <div className={styles.prose}>
            <p>
              Pomysł wziął się z irytacji, nie z inspiracji. Grałem w kilka
              przeglądarkowych strategii, które zaczynały się obiecująco, a
              po tygodniu zamieniały się w obowiązek — trzeba było wracać co
              kilka godzin, żeby nie stracić przewagi zdobytej wcześniej. W
              pewnym momencie przestałem sprawdzać, czy to jeszcze jest
              rozrywka, czy już rutyna przypominająca pracę zmianową.
            </p>
            <p>
              Zacząłem szkicować własne zasady na kartce: jedna osada,
              żadnego wyścigu z innymi graczami, żadnego zegara, który każe
              wracać o określonej porze. Reszta — gospodarka, dyplomacja,
              mapa — dobudowywała się wokół tego jednego założenia przez
              kolejne miesiące prób i poprawek.
            </p>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className="shell">
          <span className={styles.sectionLabel}>Różnica</span>
          <div className={styles.prose}>
            <p>
              Wiele gier przeglądarkowych w tym gatunku stawia na rywalizację
              w czasie rzeczywistym: serwery, na których liczy się to, kto
              loguje się częściej, sojusze wymuszone presją innych graczy,
              ranking widoczny na każdym kroku. To sprawdzone podejście, ale
              nie takie, które sam chciałem robić.
            </p>
            <p>
              Tutaj jedynym punktem odniesienia jesteś Ty sam — Twoje
              wcześniejsze decyzje, nie inni gracze. Frakcje sterowane przez
              komputer reagują konsekwentnie na to, co robisz, ale nie
              rywalizują z Tobą o miejsce w rankingu, bo żadnego rankingu po
              prostu nie ma.
            </p>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className="shell">
          <span className={styles.sectionLabel}>Dla kogo</span>
          <div className={styles.prose}>
            <p>
              Ta gra raczej nie jest dla kogoś, kto szuka szybkiej adrenaliny
              albo rywalizacji z innymi graczami na czas. Sprawdzi się za to,
              jeśli lubisz podejmować decyzje bez presji, wracać do tej samej
              rozgrywki po dłuższej przerwie bez utraty postępów i wolisz
              przemyśleć ruch, niż wykonać go szybko.
            </p>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className="shell">
          <span className={styles.sectionLabel}>Stan prac</span>
          <div className={styles.timeline}>
            {TIMELINE.map((item) => (
              <div key={item.title} className={styles.timelineItem}>
                <span
                  className={`${styles.timelineStatus} ${
                    item.status === "done"
                      ? styles.timelineStatusDone
                      : item.status === "progress"
                        ? styles.timelineStatusProgress
                        : ""
                  }`}
                >
                  {item.statusLabel}
                </span>
                <div className={styles.timelineBody}>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
