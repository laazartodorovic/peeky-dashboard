"use client";

import Link from "next/link";
import { useActionState } from "react";
import { joinWaitlist, type WaitlistState } from "@/app/waitlist";
import { keepBrand } from "@/lib/brands";
import { CheckDiscIcon } from "./glyphs";
import { LoaderCircle } from "./filled-icons";
import { PeekyWordmark } from "./logo";
import "./landing.css";

/*
  The landing page: one screen. On the left what Peeky does, that it is coming soon, the waitlist and
  the way into the demo; on the right the demo's own home screen, which opens it too.
*/

/** The brand whose home screen is in the picture, so the demo opens on what was shown. */
const SHOWN_BRAND = "grammarly.com";

/*
  The pictures in public/landing, one per theme; a phone gets the phone's home screen. A mockup takes their
  place under the same names, with its size in pixels here.
*/
const HOME = { wide: { width: 2080, height: 1480 }, phone: { width: 780, height: 1440 } };

export function Landing() {
  const [waitlist, join, joining] = useActionState(joinWaitlist, { joined: false, failure: null, email: "" });
  return (
    <main className="el-ld">
      <header className="el-ld-bar">
        <PeekyWordmark />
      </header>
      <section className="el-ld-hero">
        <p className="el-ld-soon">Coming soon</p>
        <h1 className="el-ld-title">
          <span>See your competitors’ live ads.</span> <span>Then know what to shoot first.</span>
        </h1>
        <p className="el-ld-sub">{waitlist.joined ? "We’ll write to you when Peeky opens." : "Leave your email and we’ll write when Peeky opens."} The demo is open already.</p>
        <div className="el-ld-actions">
          <Waitlist state={waitlist} join={join} joining={joining} />
          <Link href="/overview" className="el-ld-demo">
            View a demo
          </Link>
        </div>
      </section>
      <HomePreview />
    </main>
  );
}

function Waitlist({ state: { joined, failure, email }, join, joining }: { state: WaitlistState; join: (form: FormData) => void; joining: boolean }) {
  if (joined) {
    return (
      <p className="el-ld-joined" role="status">
        <CheckDiscIcon className="el-act-icon is-lead" />
        You’re on the waitlist
      </p>
    );
  }
  return (
    <form action={join} className="el-ld-form">
      <div className="el-ld-field">
        <label htmlFor="waitlist-email" className="sr-only">
          Your email
        </label>
        <input
          id="waitlist-email"
          className="el-ld-input"
          type="email"
          name="email"
          required
          maxLength={254}
          autoComplete="email"
          placeholder="Your email"
          defaultValue={email}
          aria-invalid={failure ? true : undefined}
          aria-describedby={failure ? "waitlist-failure" : undefined}
        />
        <button type="submit" className="el-ld-join" disabled={joining} aria-busy={joining || undefined}>
          {joining ? <LoaderCircle aria-hidden="true" className="el-spin" strokeWidth={2} /> : null}
          {joining ? "Joining" : "Join the waitlist"}
        </button>
      </div>
      {failure ? (
        <p id="waitlist-failure" className="el-ld-failure" role="alert">
          {failure}
        </p>
      ) : null}
    </form>
  );
}

/** The demo's home screen in the reader's theme; only the picture on show is loaded. */
function HomePreview() {
  return (
    <Link href="/overview" className="el-ld-home" aria-label="Open the demo" onClick={() => keepBrand(SHOWN_BRAND)}>
      {(["light", "dark"] as const).map((theme) => (
        <picture key={theme} className={`is-${theme}`}>
          <source media="(max-width: 760px)" srcSet={`/landing/home-phone-${theme}.webp`} {...HOME.phone} />
          <img src={`/landing/home-${theme}.webp`} {...HOME.wide} alt="" loading="lazy" className="el-ld-home-img" />
        </picture>
      ))}
    </Link>
  );
}
