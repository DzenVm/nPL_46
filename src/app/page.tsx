import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getDayPhase } from "@/lib/time-greeting";
import { CommandStyleTest } from "@/components/command-style-test/command-style-test";
import {
  IconGranary,
  IconTechTree,
  IconPact,
  IconFog,
  IconSeasons,
  IconSteadyPace,
} from "@/components/icons/mechanic-icons";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Strona główna",
  description:
    "Turowa gra strategiczna dla jednego gracza, w przeglądarce, bez instalacji. Jedna osada, dekady rozwoju, mapa odsłaniana krok po kroku i żadnego rywala po drugiej stronie ekranu.",
};

const MECHANICS = [
  {
    icon: IconGranary,
    art: "/generated/mechanika-gospodarka.svg",
    title: "Gospodarka i zasoby",
    text: "Drewno, kamień, zboże i ruda — cztery surowce, z których każdy ma ograniczoną pojemność magazynową, więc gromadzenie ponad potrzebę też ma swój koszt. Nadwyżkę można wymienić z sąsiadami albo zamienić w budynki, których nie da się już cofnąć.",
  },
  {
    icon: IconTechTree,
    art: "/generated/mechanika-rozwoj.svg",
    title: "Drzewo rozwoju",
    text: "Cztery gałęzie badań — rolnictwo, budownictwo obronne, dyplomacja i nauka — rozwijają się niezależnie od siebie. Wybór, w którą inwestować najpierw, zawęża opcje na kolejne dekady, więc warto go podejmować świadomie, nie przypadkiem.",
  },
  {
    icon: IconPact,
    art: "/generated/mechanika-dyplomacja.svg",
    title: "Dyplomacja frakcji",
    text: "Frakcje sterowane przez komputer pamiętają, jak się zachowałeś — złamany pakt raz podważa zaufanie na długo. Można negocjować handel, nieagresję albo wymianę informacji o terenie, a każda umowa realnie wpływa na to, co dzieje się dalej.",
  },
  {
    icon: IconFog,
    art: "/generated/mechanika-eksploracja.svg",
    title: "Eksploracja i mgła wojny",
    text: "Poza zasięgiem zwiadowców mapa pozostaje pusta — nie ma podglądu całości od początku gry. Odkrywanie terenu to nie tylko ciekawość: to jedyny sposób, żeby wiedzieć, gdzie warto się rozbudowywać, a gdzie lepiej postawić mur.",
  },
  {
    icon: IconSeasons,
    art: "/generated/mechanika-pory-roku.svg",
    title: "Pory roku i wydarzenia",
    text: "Zima ogranicza plony, wiosna otwiera nowe szlaki handlowe, a wydarzenia losowe — susza, migracja, odkrycie złoża — zmieniają priorytety z sezonu na sezon. To nie dekoracja: każda pora roku inaczej rozkłada dostępne zasoby.",
  },
  {
    icon: IconSteadyPace,
    art: "/generated/mechanika-tempo.svg",
    title: "Tempo bez presji",
    text: "Nie ma limitu czasu na turę i nie ma kar za przerwę w graniu. Gra czeka dokładnie w tym punkcie, w którym ją zostawiłeś — czy to po dwóch minutach, czy po dwóch tygodniach.",
  },
];

const STEPS = [
  {
    title: "Zaczynasz od jednej osady",
    text: "Garstka mieszkańców, kawałek ziemi pod uprawę i mapa, z której widać tylko najbliższe okolice. Żadnego gotowego imperium na start.",
  },
  {
    title: "Rozdzielasz pierwsze zasoby",
    text: "Drewno na budowę czy na wymianę? Zboże do spichlerza czy pod nowe pola? Pierwsze decyzje są proste, ale wyznaczają kierunek na długo.",
  },
  {
    title: "Podejmujesz decyzje strategiczne",
    text: "Badania, dyplomacja, zwiad — każda tura to inny nacisk. Nie da się rozwijać wszystkiego naraz, więc trzeba wybierać świadomie.",
  },
  {
    title: "Wracasz, kiedy masz czas",
    text: "Gra nie ucieka i nie liczy, jak dawno Cię nie było. Gdy wrócisz, osada stoi dokładnie tam, gdzie ją zostawiłeś.",
  },
];

const FAQ_TEASER = [
  {
    q: "Czy muszę coś instalować?",
    a: "Nie — wystarczy przeglądarka. Gra działa bez pobierania osobnego klienta.",
  },
  {
    q: "Czy trzeba płacić, żeby zacząć grać?",
    a: "Nie, rozpoczęcie rozgrywki nie wymaga żadnej płatności ani podawania danych karty.",
  },
  {
    q: "Czy da się grać na telefonie?",
    a: "Interfejs jest responsywny, ale projektowany z myślą o większym ekranie — na telefonie mapa bywa ciasna.",
  },
  {
    q: "Co dzieje się z danymi z formularza kontaktowego?",
    a: "Trafiają wyłącznie do mnie i nie są przekazywane nikomu innemu. Szczegóły w polityce prywatności.",
  },
];

export default function HomePage() {
  const phase = getDayPhase();

  return (
    <>
      <section className={styles.hero}>
        <div className={styles.heroArt} aria-hidden="true">
          <Image
            src="/generated/hero-terytorium.svg"
            alt=""
            fill
            unoptimized
            priority
            style={{ objectFit: "cover" }}
          />
        </div>
        <div className={`shell ${styles.heroInner}`}>
          <span className={styles.eyebrow}>{phase.label}</span>
          <h1>
            Jedna osada. Dekady rozwoju. Żadnego przeciwnika po drugiej stronie
            ekranu.
          </h1>
          <p className={styles.heroLine}>{phase.line}</p>
          <p className={styles.heroText}>
            Przeglądarkowa gra strategiczna dla jednej osoby — bez rankingów,
            bez kont premium i bez presji, że ktoś inny rozwinie się szybciej
            niż Ty. Zarządzasz zasobami, prowadzisz badania, negocjujesz z
            sąsiadami sterowanymi przez komputer i odsłaniasz mapę tam, gdzie
            akurat wyślesz zwiadowców.
          </p>
          <div className={styles.heroActions}>
            <Link href="#test-dowodzenia" className={styles.primaryButton}>
              Sprawdź swój styl dowodzenia
            </Link>
            <Link href="/mechaniki" className={styles.secondaryButton}>
              Zobacz mechaniki gry
            </Link>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className="shell">
          <div className={styles.sectionHeading}>
            <span className={styles.sectionLabel}>Opis gry</span>
            <h2>Czym właściwie jest ta gra</h2>
          </div>
          <div className={styles.prose}>
            <p>
              Zacznijmy od tego, czym ta gra <strong>nie jest</strong>. Nie ma
              tu rankingu graczy, nie ma serwerów, na których ktoś rozbuduje
              się szybciej niż Ty w trzy dni, nie ma też mechanizmu, który
              każe wracać co dwie godziny, żeby nie stracić zasobów. To
              rozgrywka dla jednej osoby, rozłożona na tyle czasu, ile
              faktycznie masz — jedna tura może zająć dwie minuty rano i
              dwadzieścia minut wieczorem, i obie sesje mają sens.
            </p>
            <p>
              Punktem wyjścia jest pojedyncza osada, nie gotowe imperium.
              Zaczynasz z garstką mieszkańców, kawałkiem ziemi nadającej się
              pod uprawę i mapą, z której widać tylko najbliższe okolice.
              Reszta — technologia, sojusze, granice — buduje się przez
              kolejne dekady rozgrywki, nie przez zakup startowego pakietu.
            </p>
            <p>
              Rdzeniem jest gospodarka: drewno, kamień, zboże i ruda, które
              trzeba rozdzielić między budowę, badania i zapasy na gorszy rok.
              Każda decyzja ma koszt alternatywny — nie da się jednocześnie
              zbroić na wypadek konfliktu i finansować ambitny program
              badawczy, przynajmniej nie w pierwszych dekadach.
            </p>
            <p>
              Obok gospodarki działają dwa systemy, które nadają rozgrywce
              kierunek: drzewo rozwoju technologicznego — cztery gałęzie:
              rolnictwo, budownictwo obronne, dyplomacja i nauka — oraz
              relacje z sąsiednimi frakcjami sterowanymi przez komputer.
              Reagują one na Twoje decyzje, ale nie grają nieuczciwie: ich
              zachowanie da się przewidzieć, jeśli obserwuje się je
              dostatecznie długo.
            </p>
            <p>
              Mapa odsłania się stopniowo, w miarę jak wysyłasz zwiadowców —
              to nie jest kosmetyczny dodatek, tylko realny wybór: każdy
              zwiadowca to mniej rąk do pracy w polu. Gra działa w
              przeglądarce, bez instalacji, i nie wymaga karty płatniczej,
              żeby zacząć.
            </p>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className="shell">
          <div className={styles.sectionHeading}>
            <span className={styles.sectionLabel}>Mechaniki</span>
            <h2>Sześć systemów, które napędzają rozgrywkę</h2>
          </div>
          <div className={styles.mechanicsGrid}>
            {MECHANICS.map((mechanic) => {
              const Icon = mechanic.icon;
              return (
                <article key={mechanic.title} className={styles.mechanicCard}>
                  {mechanic.art ? (
                    <div className={styles.mechanicArt}>
                      <Image
                        src={mechanic.art}
                        alt=""
                        fill
                        unoptimized
                        style={{ objectFit: "cover" }}
                      />
                    </div>
                  ) : null}
                  <div className={styles.mechanicBody}>
                    <Icon className={styles.mechanicIcon} />
                    <h3>{mechanic.title}</h3>
                    <p>{mechanic.text}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className="shell">
          <div className={styles.sectionHeading}>
            <span className={styles.sectionLabel}>Pierwsze kroki</span>
            <h2>Jak to wygląda w praktyce</h2>
          </div>
          <div className={styles.steps}>
            {STEPS.map((step, index) => (
              <div key={step.title} className={styles.step}>
                <span className={styles.stepNumber}>
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CommandStyleTest />

      <section className={styles.notesSection}>
        <div className={`shell ${styles.section}`}>
          <div className={styles.sectionHeading}>
            <span className={styles.sectionLabel}>Notatki projektowe</span>
            <h2>Kilka słów o założeniach</h2>
          </div>
          <div className={styles.notesGrid}>
            <p>
              Najczęstsze pytanie, jakie dostaję na tym etapie, brzmi:
              dlaczego bez trybu wieloosobowego? Odpowiedź jest prosta — w
              grach, w które sam najchętniej gram, przewaga zwykle nie
              wynika z lepszej strategii, tylko z tego, kto ma więcej czasu,
              żeby wracać częściej. Wolałem zrobić coś, gdzie jedyną zmienną
              jest to, jak dobrze przemyślisz kolejną turę.
            </p>
            <p>
              Drugie pytanie dotyczy tempa: czemu nie ma zegara, timerów ani
              kar za nieaktywność? Bo strategia, która wymusza pośpiech,
              przestaje moim zdaniem być strategią — zamienia się w test
              refleksu. Tutaj możesz spędzić nad jedną decyzją pięć minut
              albo pół godziny — gra na to poczeka.
            </p>
            <p>
              To projekt rozwijany stopniowo, jedna mechanika na raz,
              testowany głównie na sobie i garstce osób, które zgodziły się
              grać we wczesne wersje robocze. Nie obiecuję, że wszystko
              będzie gotowe od razu — obiecuję, że to, co już działa,
              faktycznie działa.
            </p>
            <p>
              Więcej o tym, skąd wzięły się poszczególne decyzje projektowe —
              i co jeszcze jest w planach — piszę w dziale{" "}
              <Link href="/o-grze" style={{ color: "var(--amber-300)" }}>
                O grze
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className="shell">
          <div className={styles.sectionHeading}>
            <span className={styles.sectionLabel}>Pytania</span>
            <h2>Zanim zapytasz — kilka odpowiedzi</h2>
          </div>
          <div className={styles.faqTeaser}>
            {FAQ_TEASER.map((item) => (
              <div key={item.q} className={styles.faqItem}>
                <h3>{item.q}</h3>
                <p>{item.a}</p>
              </div>
            ))}
          </div>
          <Link href="/faq" className={styles.faqMore}>
            Zobacz pełną listę pytań i odpowiedzi →
          </Link>
        </div>
      </section>

      <section className={styles.ctaBand}>
        <div className={styles.ctaBandArt} aria-hidden="true">
          <Image
            src="/generated/pasmo-cta.svg"
            alt=""
            fill
            unoptimized
            style={{ objectFit: "cover" }}
          />
        </div>
        <div className={`shell ${styles.ctaBandInner}`}>
          <p>
            Pięć pytań, sześć możliwych stylów gry — zero kont, zero
            zapisywanych danych. Zajmuje mniej czasu niż parzenie herbaty.
          </p>
          <Link href="#test-dowodzenia" className={styles.primaryButton}>
            Zrób test
          </Link>
        </div>
      </section>
    </>
  );
}
