// Renderowane po stronie serwera przy każdym żądaniu (stąd realny SSR, nie
// statyczny eksport) — nagłówek w sekcji hero zależy od aktualnej pory dnia
// w Warszawie, niezależnie od strefy czasowej maszyny, na której stoi serwer.
export interface DayPhase {
  label: string;
  line: string;
}

function warsawHour(date: Date): number {
  const formatted = new Intl.DateTimeFormat("pl-PL", {
    timeZone: "Europe/Warsaw",
    hour: "2-digit",
    hourCycle: "h23",
  }).format(date);
  return Number.parseInt(formatted, 10);
}

export function getDayPhase(date: Date = new Date()): DayPhase {
  const hour = warsawHour(date);

  if (hour >= 5 && hour < 9) {
    return {
      label: "Poranny raport",
      line: "Osada budzi się pierwsza — zanim zdecydujesz cokolwiek innego, ktoś musi policzyć zapasy zboża.",
    };
  }
  if (hour >= 9 && hour < 13) {
    return {
      label: "Środek tury",
      line: "Najlepsza pora na decyzje, które wymagają spokojnej głowy, nie pośpiechu.",
    };
  }
  if (hour >= 13 && hour < 18) {
    return {
      label: "Popołudniowe raporty",
      line: "Zwiadowcy wracają z pierwszymi mapami. Reszta dnia to już tylko wnioski z tego, co przynieśli.",
    };
  }
  if (hour >= 18 && hour < 22) {
    return {
      label: "Wieczorne podsumowanie",
      line: "Dzień kończy się bilansem: co urosło, co ubyło, co warto przemyśleć jeszcze raz jutro.",
    };
  }
  return {
    label: "Nocna warta",
    line: "O tej porze mapa milczy. Dobry moment, żeby przejrzeć plany, zanim ruszy kolejna tura.",
  };
}
