"use server";

import { Resend } from "resend";
import { siteConfig } from "@/lib/site-config";
import type { ContactState } from "./contact.types";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function sendContactMessage(
  _prevState: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();

  if (!EMAIL_PATTERN.test(email)) {
    return { status: "error", message: "Podaj poprawny adres e-mail." };
  }
  if (message.length < 10) {
    return {
      status: "error",
      message: "Wiadomość jest za krótka — napisz przynajmniej kilka zdań.",
    };
  }
  if (message.length > 4000) {
    return {
      status: "error",
      message: "Wiadomość jest zbyt długa (limit to 4000 znaków).",
    };
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return {
      status: "config-missing",
      message: `Formularz nie ma jeszcze podłączonej skrzynki wysyłkowej. Napisz bezpośrednio na ${siteConfig.contactEmail} — wiadomość na pewno dotrze.`,
    };
  }

  try {
    const resend = new Resend(apiKey);
    await resend.emails.send({
      from: `Formularz kontaktowy <formularz@${siteConfig.domain}>`,
      to: siteConfig.contactEmail,
      replyTo: email,
      subject: `Wiadomość ze strony od ${name || "odwiedzającego"}`,
      text: `Od: ${name || "brak podanego imienia"} <${email}>\n\n${message}`,
    });
    return {
      status: "success",
      message: "Wiadomość została wysłana. Zwykle odpowiadam w ciągu kilku dni roboczych.",
    };
  } catch (error) {
    console.error("Nie udało się wysłać wiadomości z formularza kontaktowego", error);
    return {
      status: "error",
      message: `Coś poszło nie tak po drodze. Napisz bezpośrednio na ${siteConfig.contactEmail}.`,
    };
  }
}
