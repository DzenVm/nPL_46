export type ArchetypeId =
  | "siege"
  | "scout"
  | "diplomat"
  | "steward"
  | "scholar"
  | "watcher";

export interface Archetype {
  id: ArchetypeId;
  title: string;
  description: string;
  tip: string;
}

// Kolejność ma znaczenie: przy remisie punktowym wygrywa archetyp, który
// pojawia się tu wcześniej. To jedyny element "losowości" w całym teście —
// i w istocie nie jest losowy, tylko z góry ustalony.
export const ARCHETYPES: Archetype[] = [
  {
    id: "siege",
    title: "Strateg Oblężniczy",
    description:
      "Najpierw granice, potem wszystko inne. Nie budujesz muru, bo się boisz — budujesz go, bo wiesz, że jedna zła dekada z otwartą granicą kosztuje więcej niż dziesięć lat spokojnego rozwoju. Twoja osada rośnie wolniej niż u sąsiadów, ale rzadko traci to, co już zdobyła.",
    tip: "Pierwsza decyzja: inwestuj w mury, zanim ktokolwiek zapyta, czy są potrzebne.",
  },
  {
    id: "scout",
    title: "Zwiadowca Kartograf",
    description:
      "Mgła na mapie drażni Cię bardziej niż puste spichlerze. Zanim inni zdążą policzyć zapasy, Ty już wiesz, co jest za najbliższym wzgórzem — i to ta wiedza, nie same zapasy, jest Twoim prawdziwym zasobem. Ryzykujesz więcej niż ostrożni gracze, ale rzadko dajesz się zaskoczyć.",
    tip: "Pierwsza decyzja: wyślij zwiadowców, zanim osada zdąży się rozrosnąć.",
  },
  {
    id: "diplomat",
    title: "Mistrz Traktatów",
    description:
      "Wojna kosztuje więcej niż jakikolwiek traktat, nawet niekorzystny. Wolisz spędzić dekadę na negocjacjach niż tydzień na obronie granicy, którą łatwiej było zabezpieczyć umową. Twoja siła nie leży w liczbie żołnierzy, lecz w liczbie sojuszników gotowych stanąć po Twojej stronie.",
    tip: "Pierwsza decyzja: zacznij rozmowy z sąsiadami, zanim staną się konieczne.",
  },
  {
    id: "steward",
    title: "Zarządca Spichlerzy",
    description:
      "Rozwój bez zapasów to tylko odwlekany kryzys. Zanim pomyślisz o nowej technologii czy sojuszu, sprawdzasz, ile zboża starczy na złą zimę. To niezbyt efektowne podejście, ale osady prowadzone w ten sposób rzadko znikają z mapy, nawet jeśli rosną wolniej niż ambitniejsi sąsiedzi.",
    tip: "Pierwsza decyzja: zanim cokolwiek zbudujesz, policz zapasy na trzy lata do przodu.",
  },
  {
    id: "scholar",
    title: "Uczony Strategiczny",
    description:
      "Każdą decyzję poprzedzasz pytaniem, czego jeszcze nie wiesz. Badania idą u Ciebie przed ekspansją, bo lepsza metoda uprawy albo nowy sposób budowy muru wart jest więcej niż pole zdobyte siłą. Pierwsze dekady bywają skromne, ale kolejne nadrabiają z nawiązką.",
    tip: "Pierwsza decyzja: skieruj pierwsze nadwyżki w badania, nie w ekspansję.",
  },
  {
    id: "watcher",
    title: "Cichy Obserwator Granic",
    description:
      "Nie pierwszy rzucasz się do działania — najpierw patrzysz, jak reagują inni. Trzymasz się sprawdzonych procedur, unikasz ryzykownych ruchów i rzadko żałujesz decyzji, bo podejmujesz je dopiero, gdy masz komplet informacji. To styl, który nagradza cierpliwość bardziej niż tempo.",
    tip: "Pierwsza decyzja: ustal procedury obronne, zanim zajmiesz się czymkolwiek innym.",
  },
];

export interface QuestionOption {
  id: "a" | "b" | "c" | "d";
  label: string;
  points: Partial<Record<ArchetypeId, number>>;
}

export interface Question {
  id: "q1" | "q2" | "q3" | "q4" | "q5";
  prompt: string;
  options: QuestionOption[];
}

export const QUESTIONS: Question[] = [
  {
    id: "q1",
    prompt: "Osada ma nadwyżkę drewna po pierwszej dekadzie. Co robisz?",
    options: [
      { id: "a", label: "Buduję mur obronny na granicy", points: { siege: 2, watcher: 1 } },
      { id: "b", label: "Wysyłam zwiadowców na zachodnie wzgórza", points: { scout: 2, scholar: 1 } },
      { id: "c", label: "Wymieniam je z sąsiednią osadą za zboże", points: { diplomat: 2, steward: 1 } },
      { id: "d", label: "Odkładam do spichlerza na trudniejsze lata", points: { steward: 2, watcher: 1 } },
    ],
  },
  {
    id: "q2",
    prompt: "Sąsiednia frakcja proponuje pakt o nieagresji na dziesięć lat. Twoja reakcja?",
    options: [
      { id: "a", label: "Podpisuję od razu — spokój buduje gospodarkę", points: { diplomat: 2, steward: 1 } },
      { id: "b", label: "Podpisuję, ale wysyłam zwiadowców sprawdzić ich granice", points: { scout: 2, siege: 1 } },
      { id: "c", label: "Odmawiam — wolę własne mury niż cudze słowo", points: { siege: 2, watcher: 1 } },
      { id: "d", label: "Zwlekam, aż poznam ich osiągnięcia naukowe", points: { scholar: 2, diplomat: 1 } },
    ],
  },
  {
    id: "q3",
    prompt: "Doradcy informują o nieznanych ruinach dwa dni marszu od osady. Co robisz?",
    options: [
      { id: "a", label: "Organizuję ekspedycję jeszcze w tym tygodniu", points: { scout: 2 } },
      { id: "b", label: "Najpierw wzmacniam obronę osady — ruiny poczekają", points: { watcher: 2, siege: 1 } },
      { id: "c", label: "Wysyłam uczonych, nie żołnierzy", points: { scholar: 2, scout: 1 } },
      { id: "d", label: "Zostawiam to na później, liczy się tegoroczne zboże", points: { steward: 2 } },
    ],
  },
  {
    id: "q4",
    prompt: "Zima zapowiada się sroga. Jak przygotowujesz osadę?",
    options: [
      { id: "a", label: "Zwiększam zapasy zboża kosztem badań", points: { steward: 2 } },
      { id: "b", label: "Zacieśniam sojusz z sąsiadami na wypadek niedoboru", points: { diplomat: 2 } },
      { id: "c", label: "Wzmacniam mury, by ograniczyć straty przy nieurodzaju", points: { siege: 2, watcher: 1 } },
      { id: "d", label: "Przyspieszam badania nad nowymi metodami uprawy", points: { scholar: 2 } },
    ],
  },
  {
    id: "q5",
    prompt: "Po latach rozwoju osada trafia na pierwszy poważny kryzys. Jak podejmujesz decyzję?",
    options: [
      { id: "a", label: "Zwołuję radę i rozpisuję każdy wariant osobno", points: { scholar: 2, diplomat: 1 } },
      { id: "b", label: "Działam szybko, na podstawie map i wcześniejszych raportów", points: { scout: 2, siege: 1 } },
      { id: "c", label: "Trzymam się ustalonych procedur obronnych", points: { watcher: 2, siege: 1 } },
      { id: "d", label: "Pytam sojuszników o wsparcie", points: { diplomat: 2 } },
    ],
  },
];
