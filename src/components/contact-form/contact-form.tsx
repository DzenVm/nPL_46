"use client";

import { useActionState } from "react";
import { sendContactMessage } from "@/app/actions/contact";
import { initialContactState } from "@/app/actions/contact.types";
import styles from "./contact-form.module.css";

export function ContactForm() {
  const [state, formAction, isPending] = useActionState(
    sendContactMessage,
    initialContactState,
  );

  return (
    <form action={formAction} className={styles.form}>
      <div className={styles.field}>
        <label htmlFor="name">Imię (opcjonalnie)</label>
        <input id="name" name="name" type="text" autoComplete="name" maxLength={120} />
      </div>

      <div className={styles.field}>
        <label htmlFor="email">Adres e-mail</label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          maxLength={200}
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="message">Wiadomość</label>
        <textarea id="message" name="message" required rows={6} maxLength={4000} />
        <span className={styles.hint}>Od 10 do 4000 znaków.</span>
      </div>

      {state.status !== "idle" ? (
        <p
          className={`${styles.feedback} ${
            state.status === "success" ? styles.feedbackSuccess : styles.feedbackError
          }`}
          role="status"
        >
          {state.message}
        </p>
      ) : null}

      <button type="submit" className={styles.submit} disabled={isPending}>
        {isPending ? "Wysyłam…" : "Wyślij wiadomość"}
      </button>
    </form>
  );
}
