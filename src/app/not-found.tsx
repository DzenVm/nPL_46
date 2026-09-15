import Link from "next/link";

export default function NotFound() {
  return (
    <div className="shell" style={{ padding: "6rem 0", maxWidth: "34rem" }}>
      <span
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: "0.82rem",
          color: "var(--amber-300)",
          textTransform: "uppercase",
          letterSpacing: "0.1em",
        }}
      >
        Nieodkryty teren
      </span>
      <h1 style={{ marginTop: "1rem" }}>Tej części mapy jeszcze nie ma.</h1>
      <p style={{ marginTop: "1.25rem", color: "var(--text-muted)", lineHeight: 1.7 }}>
        Zwiadowcy nie dotarli jeszcze do tego adresu — albo strona, której
        szukasz, nigdy tu nie stała. Sprawdź adres jeszcze raz albo wróć na
        stronę główną.
      </p>
      <Link
        href="/"
        style={{
          display: "inline-block",
          marginTop: "2rem",
          border: "1px solid var(--amber-500)",
          background: "var(--amber-500)",
          color: "var(--ink-950)",
          fontWeight: 600,
          padding: "0.75rem 1.5rem",
          borderRadius: "var(--radius-sm)",
        }}
      >
        Wróć na stronę główną
      </Link>
    </div>
  );
}
