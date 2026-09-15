"use client";

import { useActionState } from "react";
import { scoreCommandStyle } from "@/app/actions/command-style";
import { initialCommandStyleState } from "@/app/actions/command-style.types";
import { ARCHETYPES, QUESTIONS } from "./data";
import styles from "./command-style-test.module.css";

export function CommandStyleTest() {
  const [state, formAction, isPending] = useActionState(
    scoreCommandStyle,
    initialCommandStyleState,
  );

  const result = state.result ? ARCHETYPES.find((a) => a.id === state.result) : null;

  return (
    <section id="test-dowodzenia" className={styles.section}>
      <div className="shell">
        <div className={styles.intro}>
          <span className={styles.eyebrow}>Test stylu dowodzenia</span>
          <h2>Pięć decyzji, jedno podejście do gry</h2>
          <p style={{ color: "var(--text-muted)", marginTop: "0.85rem" }}>
            Zero konta, zero zapisywanych danych — odpowiedzi liczone są od razu
            po stronie serwera i nigdzie się nie zapisują. To nie wróżba, tylko
            prosty licznik punktów: każda odpowiedź dokłada je jednemu z sześciu
            stylów gry opisanych niżej.
          </p>
        </div>

        <div className={styles.layout}>
          <form action={formAction} className={styles.form}>
            {QUESTIONS.map((question, index) => (
              <fieldset key={question.id} className={styles.question}>
                <legend>
                  {index + 1}. {question.prompt}
                </legend>
                <div className={styles.optionsList}>
                  {question.options.map((option) => (
                    <label key={option.id} className={styles.option}>
                      <input
                        type="radio"
                        name={question.id}
                        value={option.id}
                        required
                      />
                      <span>{option.label}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
            ))}

            {state.error ? <p className={styles.error}>{state.error}</p> : null}

            <div className={styles.formActions}>
              <button type="submit" className={styles.submit} disabled={isPending}>
                {isPending ? "Liczę…" : "Wylicz mój styl dowodzenia"}
              </button>
              <button type="reset" className={styles.resetButton}>
                Wyczyść odpowiedzi
              </button>
            </div>
          </form>

          {result ? (
            <div className={styles.result} aria-live="polite">
              <span className={styles.resultEyebrow}>Twój wynik</span>
              <h3 className={styles.resultTitle}>{result.title}</h3>
              <p className={styles.resultDescription}>{result.description}</p>
              <p className={styles.resultTip}>{result.tip}</p>
            </div>
          ) : (
            <div className={styles.placeholder} aria-live="polite">
              Wynik pojawi się tutaj zaraz po wysłaniu formularza — sześć
              możliwych stylów, opartych na tych samych mechanikach, które
              opisane są w sekcji poniżej.
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
