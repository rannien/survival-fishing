import { PackingChecklist } from "@/components/packing-checklist";
import { itinerary, packingCategories, tips } from "@/lib/trip-data";

const navLinks = [
  { href: "#utiterv", label: "Útiterv" },
  { href: "#pakolas", label: "Pakolólista" },
  { href: "#tippek", label: "Tippek" },
];

export default function Home() {
  return (
    <div className="flex flex-1 flex-col bg-leaf-pattern">
      <header className="sticky top-0 z-10 border-b border-jungle-800/80 bg-jungle-950/90 backdrop-blur">
        <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <p className="font-display text-lg font-bold tracking-tight">
            <span aria-hidden="true">🎣</span> Survival Fishing
          </p>
          <nav aria-label="Oldal szakaszai">
            <ul className="flex items-center gap-1 sm:gap-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="rounded-lg px-2 py-2 text-sm font-medium text-jungle-200 transition-colors hover:bg-jungle-800 hover:text-jungle-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400 sm:px-3"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-20 px-4 pb-24 sm:px-6">
        <section
          aria-labelledby="hero-cim"
          className="relative flex flex-col items-start gap-6 pt-16 sm:pt-24"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-10 right-0 -z-10 size-72 rounded-full bg-jungle-700/30 blur-3xl"
          />
          <p className="rounded-full border border-amber-500/40 bg-amber-500/10 px-4 py-1.5 text-sm font-medium text-amber-300">
            3 nap · vadon · folyópart
          </p>
          <h1
            id="hero-cim"
            className="font-display text-4xl font-bold leading-tight tracking-tight text-jungle-100 sm:text-6xl"
          >
            Három nap a dzsungelben,
            <br />
            <span className="bg-gradient-to-r from-lime-400 via-amber-300 to-orange-400 bg-clip-text text-transparent">
              bottal és bográccsal
            </span>
          </h1>
          <p className="max-w-2xl text-lg leading-8 text-jungle-200">
            Útiterv a háromnapos túlélő-horgásztúrához, hozzá pipálható pakolólista és a tábortűz
            mellett összegyűjtött tippek — hogy csak a halak okozzanak meglepetést.
          </p>
          <ul className="flex flex-wrap gap-3 text-sm font-medium text-jungle-200">
            <li className="rounded-lg border border-jungle-700/60 bg-jungle-900/70 px-4 py-2">
              <span aria-hidden="true">🌅</span> Hajnali kapásidők
            </li>
            <li className="rounded-lg border border-jungle-700/60 bg-jungle-900/70 px-4 py-2">
              <span aria-hidden="true">🏕️</span> Vad táborhely
            </li>
            <li className="rounded-lg border border-jungle-700/60 bg-jungle-900/70 px-4 py-2">
              <span aria-hidden="true">🍲</span> Bográcsozás a tűznél
            </li>
            <li className="rounded-lg border border-jungle-700/60 bg-jungle-900/70 px-4 py-2">
              <span aria-hidden="true">🐟</span> Fogd és engedd
            </li>
          </ul>
        </section>

        <section aria-labelledby="utiterv-cim" id="utiterv" className="scroll-mt-24">
          <h2
            id="utiterv-cim"
            className="font-display text-3xl font-bold tracking-tight text-jungle-100"
          >
            <span aria-hidden="true">🗺️</span> Útiterv
          </h2>
          <p className="mt-2 max-w-2xl text-jungle-300">
            Három nap, laza keretekkel — a pontos időket úgyis a halak és az időjárás írják felül.
          </p>
          <ol className="mt-8 grid gap-6 lg:grid-cols-3">
            {itinerary.map((day) => (
              <li
                key={day.day}
                className="flex flex-col gap-4 rounded-2xl border border-jungle-700/60 bg-jungle-900/70 p-6"
              >
                <div>
                  <p className="text-sm font-semibold uppercase tracking-widest text-amber-400">
                    {day.day}. nap
                  </p>
                  <h3 className="mt-1 font-display text-xl font-bold text-jungle-100">
                    {day.title}
                  </h3>
                  <p className="mt-1 text-sm text-jungle-300">{day.summary}</p>
                </div>
                <ul className="flex flex-col gap-2.5 border-l-2 border-jungle-700 pl-4">
                  {day.blocks.map((block) => (
                    <li key={block.time} className="text-sm leading-6">
                      <time className="font-mono font-semibold text-lime-400">{block.time}</time>{" "}
                      <span className="text-jungle-200">{block.activity}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-auto rounded-xl bg-jungle-800/80 p-4 text-sm leading-6 text-jungle-200">
                  <span className="font-semibold text-lime-300">
                    <span aria-hidden="true">🌿</span> Tipp:
                  </span>{" "}
                  {day.tip}
                </p>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="pakolas-cim" id="pakolas" className="scroll-mt-24">
          <h2
            id="pakolas-cim"
            className="font-display text-3xl font-bold tracking-tight text-jungle-100"
          >
            <span aria-hidden="true">🎒</span> Pakolólista
          </h2>
          <p className="mt-2 max-w-2xl text-jungle-300">
            Pipáld ki, ami már a zsákban van — a lista ezen az eszközön magától megjegyzi, hol
            tartasz.
          </p>
          <div className="mt-8">
            <PackingChecklist categories={packingCategories} />
          </div>
        </section>

        <section aria-labelledby="tippek-cim" id="tippek" className="scroll-mt-24">
          <h2
            id="tippek-cim"
            className="font-display text-3xl font-bold tracking-tight text-jungle-100"
          >
            <span aria-hidden="true">🔥</span> Túlélő tippek
          </h2>
          <p className="mt-2 max-w-2xl text-jungle-300">
            Apróságok, amiken egy háromnapos túra kényelme múlik.
          </p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {tips.map((tip) => (
              <li
                key={tip}
                className="flex gap-3 rounded-2xl border border-jungle-700/60 bg-jungle-900/70 p-5 leading-7 text-jungle-200"
              >
                <span aria-hidden="true" className="text-lg">
                  🌿
                </span>
                {tip}
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer className="border-t border-jungle-800/80 bg-jungle-950">
        <div className="mx-auto flex w-full max-w-5xl flex-col items-center gap-1 px-4 py-8 text-center text-sm text-jungle-400 sm:px-6">
          <p>
            Jó fogást! <span aria-hidden="true">🎣</span>
          </p>
          <p>Amit beviszel a vadonba, azt hozd is ki — a halak meg maradnak a vízben.</p>
        </div>
      </footer>
    </div>
  );
}
