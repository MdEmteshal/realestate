// pages/Home.jsx
// The landing page. From here a user can log in / sign up or browse.
// The main CTA changes based on the role.

import { Link } from "react-router-dom";
import useAuth from "../customHooks/useAuth";

export default function Home() {
  const { isLoggedIn, isBroker } = useAuth();

  return (
    <div>
      {/* ---------- HERO ---------- */}
      <section className="relative overflow-hidden bg-ink-900 text-white">
        {/* Soft glow background */}
        <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-brand-600/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-gold-500/20 blur-3xl" />

        <div className="relative mx-auto max-w-6xl px-4 py-20 sm:py-28">
          <span className="badge mb-5 bg-white/10 text-brand-200">
            🏡 Brokers & buyers, in one place
          </span>
          <h1 className="max-w-3xl font-display text-4xl font-extrabold leading-tight sm:text-6xl">
            Your <span className="text-brand-400">home</span>, your{" "}
            <span className="text-gold-400">land</span> —{" "}
            <br className="hidden sm:block" />
            with the right broker.
          </h1>
          <p className="mt-5 max-w-xl text-lg text-slate-300">
            On GharDekho, brokers list their properties and buyers call or
            message them directly. No middleman hassle.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            {!isLoggedIn && (
              <>
                <Link to="/signup" className="btn-gold">
                  Get started free
                </Link>
                <Link
                  to="/listings"
                  className="btn-ghost !border-white/20 !bg-white/5 !text-white hover:!bg-white/10"
                >
                  Browse properties
                </Link>
              </>
            )}
            {isLoggedIn && isBroker && (
              <Link to="/dashboard" className="btn-gold">
                Go to dashboard
              </Link>
            )}
            {isLoggedIn && !isBroker && (
              <Link to="/listings" className="btn-gold">
                Browse properties
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* ---------- HOW IT WORKS ---------- */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="mb-2 font-display text-3xl font-bold text-ink-900">
          How it works
        </h2>
        <p className="mb-10 text-slate-500">Three simple steps.</p>

        <div className="grid gap-6 sm:grid-cols-3">
          {[
            {
              step: "01",
              title: "Sign up",
              desc: "Choose your role — broker or buyer — and create an account.",
            },
            {
              step: "02",
              title: "List or browse",
              desc: "Brokers add properties, buyers see the available listings.",
            },
            {
              step: "03",
              title: "Connect & deal",
              desc: "Buyers call or message. When the deal is done, the broker locks it.",
            },
          ].map((item) => (
            <div key={item.step} className="card p-6">
              <span className="font-display text-3xl font-bold text-brand-200">
                {item.step}
              </span>
              <h3 className="mt-2 text-lg font-semibold text-ink-900">
                {item.title}
              </h3>
              <p className="mt-1 text-sm text-slate-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
