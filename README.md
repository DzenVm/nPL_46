# Serwis — strategia turowa (PL, Google Ads)

Next.js 16 (App Router, TypeScript), renderowany po stronie serwera na
każde żądanie — `layout.tsx` ustawia `export const dynamic = "force-dynamic"`,
więc żadna strona treściowa nie jest statycznie prerenderowana na etapie
builda (`npm run build` pokazuje wszystkie trasy jako `ƒ Dynamic`).

## Stos i decyzje projektowe

- **Bez frameworka narzędziowego CSS.** System tokenów w
  `src/app/globals.css` + CSS Modules per komponent. Natywne zagnieżdżanie
  CSS, bez Tailwind/UI-kitu.
- **Trzy rodziny fontów przez `next/font/google`** (Fraunces, Work Sans,
  IBM Plex Mono), z podzbiorem `latin-ext` pod polskie znaki diakrytyczne.
- **Grafika proceduralna, nie zdjęcia.** `scripts/generate-art.ts`
  (uruchamiane ręcznie przez `npm run art:generate`) generuje deterministyczne
  mapy heksagonalne (szum wartości + krzywe tras) do `public/generated/` —
  wynik jest wersjonowany w repo, strona niczego nie generuje w locie.
- **React Server Actions** do realnej logiki po stronie serwera:
  test stylu dowodzenia (`src/app/actions/command-style.ts`) liczy wynik
  bez zapisywania czegokolwiek, formularz kontaktowy
  (`src/app/actions/contact.ts`) wysyła e-mail przez Resend, jeśli
  skonfigurowany klucz API.
- **`next/og`** do dynamicznego obrazka Open Graph i ikony pod iOS
  (`app/opengraph-image.tsx`, `app/apple-icon.tsx`) zamiast statycznych
  plików PNG.
- **Natywne `<details>`/`<summary>`** do menu mobilnego i akordeonu FAQ —
  zero dodatkowego JS/stanu klienta tam, gdzie HTML wystarcza.

## Zmienne środowiskowe

Zobacz `.env.example`. Wszystkie są opcjonalne — bez nich strona działa
w pełni, tylko formularz kontaktowy zwraca komunikat o braku podłączonej
skrzynki, a skrypt Google Ads/gtag w ogóle się nie ładuje.

| Zmienna | Do czego służy |
| --- | --- |
| `RESEND_API_KEY` | Wysyłka wiadomości z formularza kontaktowego przez [Resend](https://resend.com). |
| `CONTACT_EMAIL` | Adres docelowy wiadomości; pokazywany też w stopce. |
| `NEXT_PUBLIC_GOOGLE_ADS_ID` | Identyfikator Google Ads / gtag, ładowany wyłącznie po zgodzie w banerze cookie. |

## Domena

Docelową domeną jest `kalujad.biz`. Cała strona odwołuje się do
jednej stałej — `PLACEHOLDER_DOMAIN` w `src/lib/site-config.ts` — która
zasila metadane, `sitemap.ts`, `robots.ts`, dane strukturalne i stopkę.
Przypisz domenę do projektu hostingowego i skonfiguruj rekordy DNS przed
publikacją.

## Uruchomienie lokalne

```bash
npm install
npm run dev
```

## Build i sprawdzenia

```bash
npm run build
npm run lint
```

## Deploy na Vercel

Projekt jest gotowy do wdrożenia bez dodatkowej konfiguracji — Vercel
automatycznie rozpoznaje Next.js. `vercel.json` przypina funkcje
serwerless do regionu `fra1` (Frankfurt), najbliższego geograficznie
Polsce.

1. Zaimportuj repozytorium w [Vercel](https://vercel.com/new).
2. Ustaw zmienne środowiskowe z `.env.example` (opcjonalnie) w ustawieniach
   projektu.
3. Dodaj `kalujad.biz` w ustawieniach domen projektu hostingowego i skonfiguruj
   wskazane tam rekordy DNS. Następnie wykonaj deploy.
