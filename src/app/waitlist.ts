"use server";

import { appendFile } from "node:fs/promises";

/**
 * The waitlist. Each email is passed on to WAITLIST_WEBHOOK_URL as JSON ({ "email": "…" }), which any form
 * service or spreadsheet hook can take. While the site runs on this computer without that address, emails go
 * to waitlist.txt instead. A live site without it says so: nobody is told they joined when nothing was kept.
 */

export type WaitlistState = { joined: boolean; failure: string | null; email: string };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function joinWaitlist(_previous: WaitlistState, form: FormData): Promise<WaitlistState> {
  const email = String(form.get("email") ?? "").trim();
  const fail = (failure: string): WaitlistState => ({ joined: false, failure, email: email.slice(0, 254) });
  if (email.length > 254 || !EMAIL.test(email)) return fail("That email doesn’t look right. Check it and try again.");

  const hook = process.env.WAITLIST_WEBHOOK_URL;
  try {
    if (hook) {
      const answer = await fetch(hook, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ email }),
        signal: AbortSignal.timeout(8000),
      });
      if (!answer.ok) throw new Error(`The waitlist address answered ${answer.status}`);
    } else if (process.env.NODE_ENV === "development") {
      await appendFile("waitlist.txt", `${email}\n`);
    } else {
      return fail("The waitlist isn’t open yet, so your email was not saved.");
    }
  } catch (error) {
    console.error("Waitlist:", error instanceof Error ? error.message : error);
    return fail("Your email was not saved. Try again in a minute.");
  }
  return { joined: true, failure: null, email: "" };
}
