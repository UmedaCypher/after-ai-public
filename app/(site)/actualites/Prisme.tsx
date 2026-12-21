"use client";
import React, { useState } from "react";
import Link from "next/link";
import { Cover } from "@/components/Cover";
import { NewsletterForm } from "@/components/NewsletterForm";
import { rubriques, getRubrique } from "@/lib/rubriques";
import type { Article } from "@/lib/content";
type Story = Pick<
  Article,
  | "slug"
  | "title"
  | "date"
  | "description"
  | "readingTime"
  | "rubrique"
  | "une"
  | "exemple"
> & { count: number };
const href = (a: Story) => "/actualites/" + a.slug + "/";
const rubriqueLabel = (a: Story) =>
  a.exemple ? "Récit d’exemple" : getRubrique(a.rubrique)?.label;
const formatDate = (d: string) =>
  new Date(d).toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
function Letter() {
  return (
    <section className="i-letter" id="lettre">
      <div>
        <h2>La lettre du vendredi</h2>
        <p>L’essentiel de l’IA au travail, trié et expliqué en cinq minutes.</p>
      </div>
      <NewsletterForm source="actualites" dark />
    </section>
  );
}
const num = (n: number) => String(n).padStart(2, "0");
function Arrow({ dir = 0 }) {
  return (
    <svg
      aria-hidden="true"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      style={{ transform: "rotate(" + dir + "deg)" }}
    >
      <path stroke="currentColor" strokeWidth="1.7" d="M4 12h16m-7-7 7 7-7 7" />
    </svg>
  );
}
const shortDate = new Intl.DateTimeFormat("fr-FR", {
  day: "numeric", month: "short", year: "numeric", timeZone: "UTC"
});
function Note({ a }: { a: Story }) {
  return (
    <small>
      {shortDate.format(new Date(a.date))}
      　·　{a.readingTime} min
      {a.count > 0 && "　·　" + a.count + " source" + (a.count > 1 ? "s" : "")}
    </small>
  );
}
function Item({
  a,
  mode = "",
  rank,
}: {
  a?: Story;
  mode?: string;
  rank?: number;
}) {
  if (!a) return null;
  return (
    <Link prefetch={false} href={href(a)} className={"item " + mode}>
      {rank ? (
        <b className="index">{num(rank)}</b>
      ) : (
        <Cover
          className="pic"
          slug={a.slug}
          rubrique={a.rubrique}
          eager={mode === "lead"}
        />
      )}
      <div>
        <label>{rubriqueLabel(a)}</label>
        <h3>{a.title}</h3>
        {mode === "report" && <p>{a.description}</p>}
        <Note a={a} />
      </div>
      {(mode === "lead" || rank) && (
        <i>
          <Arrow dir={-45} />
        </i>
      )}
    </Link>
  );
}
function Landscape({
  index,
  select,
  items,
}: {
  index: number;
  select: (j: number) => void;
  items: Story[];
}) {
  const ref = React.useRef<HTMLCanvasElement>(null),
    [paused, set] = useState(false);
  React.useEffect(() => {
    if (!ref.current) return;
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0,
      visible = true,
      start = performance.now(),
      last = 0,
      dx = 0,
      target = 0;
    const draw = (now: number) => {
      if (!visible) return;
      if (!paused && !reduced.matches) frame = requestAnimationFrame(draw);
      if (now - last < 33 && last) return;
      last = now;
      const w = canvas.clientWidth,
        h = canvas.clientHeight,
        s = Math.min(devicePixelRatio, 2);
      if (
        canvas.width !== Math.round(w * s) ||
        canvas.height !== Math.round(h * s)
      ) {
        canvas.width = Math.round(w * s);
        canvas.height = Math.round(h * s);
      }
      ctx.setTransform((w * s) / 540, 0, 0, (h * s) / 248, 0, 0);
      ctx.clearRect(0, 0, 540, 248);
      dx += (target - dx) * 0.055;
      const t = (now - start) / 2300;
      for (let j = 0; j < 52; j++) {
        let z = j / 51;
        ctx.fillStyle =
          "hsla(" +
          (214 + 31 * z) +
          ",86%," +
          (50 + 14 * z) +
          "%," +
          (0.34 + 0.58 * z) +
          ")";
        ctx.beginPath();
        for (let k = -8; k < 121; k++) {
          let x = k * 4.9 + (z - 0.5) * dx * 32 + Math.sin(z * 5 + t) * 7;
          let y =
            83 +
            145 * z -
            94 *
              Math.exp(
                -(
                  ((x - 342 + z * 85 + 15 * Math.cos(t)) / 105) ** 2 +
                  ((z - 0.44) * 2.65) ** 2
                ),
              ) -
            50 *
              Math.exp(
                -(((x - 44 - z * 110) / 92) ** 2 + ((z - 0.58) * 3) ** 2),
              ) +
            18 * Math.sin(x * 0.021 + z * 5 + t * 0.6) +
            16 * Math.cos(z * 6 - x * 0.011 + t * 0.45);
          let r = 0.78 + z * 0.55;
          ctx.moveTo(x + r, y);
          ctx.arc(x, y, r, 0, 6.284);
        }
        ctx.fill();
      }
    };
    const move = (e: PointerEvent) => {
      target = e.offsetX / canvas.clientWidth - 0.5;
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(frame);
      last = 0;
      draw(performance.now());
    });
    io.observe(canvas);
    canvas.addEventListener("pointermove", move);
    const resize = () => {
      last = 0;
      cancelAnimationFrame(frame);
      draw(performance.now());
    };
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(frame);
      io.disconnect();
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("pointermove", move);
    };
  }, [paused]);
  return (
    <div className="relief">
      <canvas aria-hidden="true" ref={ref} />
      <div className="cap">
        <strong>Dernières parutions</strong>
        <button
          aria-label={paused ? "Animer le relief" : "Mettre en pause"}
          onClick={() => set(!paused)}
        >
          {paused ? "▶" : "Ⅱ"}
        </button>
      </div>
      {[
        [15, 56],
        [34, 39],
        [53, 63],
        [68, 27],
        [86, 48],
      ]
        .slice(0, items.length)
        .map(([x, y], j) => (
          <button
            key={j}
            className="pin"
            aria-label={items[j].title}
            aria-pressed={j === index}
            style={{ left: x + "%", top: y + "%" }}
            onPointerEnter={(e) => {
              if (e.pointerType === "mouse") select(j);
            }}
            onFocus={() => select(j)}
            onClick={() => select(j)}
          >
            {num(j + 1)}
          </button>
        ))}
    </div>
  );
}
function Atlas({ items }: { items: Story[] }) {
  const [j, set] = useState(0),
    a = items[j] ?? items[0];
  if (!a) return null;
  return (
    <section className="atlas">
      <Landscape items={items} index={j} select={set} />
      <div className="reader">
        <div className="bar">
          <label>
            {num(j + 1)} / {num(items.length)}　·　{rubriqueLabel(a)}
          </label>
          <div>
            {[-1, 1].map((d) => (
              <button
                key={d}
                aria-label={d < 0 ? "Article précédent" : "Article suivant"}
                onClick={() => set((j + d + items.length) % items.length)}
              >
                <Arrow dir={d < 0 ? 180 : 0} />
              </button>
            ))}
          </div>
        </div>
        <Link prefetch={false} href={href(a)} key={j} aria-live="polite">
          <h3>
            {a.title} <Arrow dir={-45} />
          </h3>
          <Note a={a} />
        </Link>
      </div>
    </section>
  );
}
function Head({ children }: { children: React.ReactNode }) {
  return <h2>{children}</h2>;
}
export function Prisme({
  articles,
  leadSlug,
}: {
  articles: Story[];
  leadSlug?: string;
}) {
  const [cat, choose] = useState(""),
    [query, search] = useState(""),
    [open, toggle] = useState(false);
  if (!articles.length)
    return (
      <div className="prisme">
        <div className="wrap">
          <Head>Actualités</Head>
          <Letter />
        </div>
      </div>
    );
  const norm = (s: string) =>
    s
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();
  let filtered = articles.filter(
    (a) =>
      (!cat || a.rubrique === cat) &&
      norm(a.title + " " + a.description).includes(norm(query)),
  );
  let lead = articles.find((a) => a.slug === leadSlug) ?? articles[0],
    recent = articles.filter((a) => a !== lead).slice(0, 5),
    pool = articles.filter((a) => a !== lead && !recent.includes(a));
  const take = (test: (a: Story) => boolean) => {
    const index = pool.findIndex(test);
    return index < 0 ? undefined : pool.splice(index, 1)[0];
  };
  const fig =
      take(
        (a) =>
          a.slug === "etats-unis-ia-28-pourcent-suppressions-novembre" &&
          /28\s*%/.test(a.title),
      ) ?? take((a) => /\d+\s*%/.test(a.title)),
    left = take((a) => a.une === 2) ?? pool.shift(),
    right = take((a) => a.une === 4) ?? pool.shift();
  let jobs = pool.filter((a) => a.rubrique === "metiers"),
    practice = pool.filter((a) =>
      ["temoignages", "automatisation", "tech"].includes(a.rubrique),
    ),
    rest = pool.filter((a) => !jobs.includes(a) && !practice.includes(a));
  const entries = (list: Story[], mode = "") =>
    list.map((a, i) => (
      <Item
        key={a.slug}
        a={a}
        mode={mode}
        rank={mode === "rank" ? i + 1 : undefined}
      />
    ));
  return (
    <div className="prisme">
      <h1 className="sr-only">Actualités de l’Institut 1801</h1>
      <nav aria-label="Rubriques du magazine">
        <div className="wrap">
          <div className="tabs">
            {[{ slug: "", label: "À la une" }, ...rubriques].map((r) => (
              <button
                key={r.slug}
                aria-pressed={cat === r.slug}
                onClick={() => {
                  choose(r.slug);
                  search("");
                  toggle(false);
                  window.scrollTo(0, 0);
                }}
              >
                {r.label}
              </button>
            ))}
          </div>
          <button
            className="loupe"
            aria-label="Rechercher"
            aria-expanded={open}
            onClick={() => {
              toggle(!open);
              search("");
              window.scrollTo(0, 0);
            }}
          >
            {open ? (
              "✕"
            ) : (
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <circle cx="10" cy="10" r="7" />
                <path d="m15 15 6 6" />
              </svg>
            )}
          </button>
        </div>
      </nav>
      <div className="wrap">
        {open && (
          <input
            autoFocus
            type="search"
            aria-label="Rechercher un article"
            placeholder="Rechercher un article…"
            value={query}
            onChange={(e) => search(e.target.value)}
          />
        )}
        {cat || open ? (
          <>
            <Head>
              {getRubrique(cat)?.label || "Recherche"} · {filtered.length}
            </Head>
            {!filtered.length && <p>Aucun article trouvé.</p>}
            <div className="results">{entries(filtered, "mini")}</div>
          </>
        ) : (
          <>
            <div className="mast">
              <span>À la une</span>
              <time>{formatDate(articles[0].date)}</time>
            </div>
            <div className="opening">
              <Item a={lead} mode="lead" />
              <Atlas items={recent} />
            </div>
            <div className="trio">
              <Item a={left} />
              {fig && (
                <Link prefetch={false} className="figure" href={href(fig)}>
                  <label>
                    Le chiffre <Arrow dir={-45} />
                  </label>
                  <b>{fig.title.match(/[0-9]+(?:[.,][0-9]+)?\s*%/)?.[0]}</b>
                  <h3>{fig.title}</h3>
                  <Note a={fig} />
                </Link>
              )}
              <Item a={right} />
            </div>
            {jobs.length > 0 && (
              <>
                <Head>Métiers et études</Head>
                <div className="jobs">
                  <div>
                    <Item mode="report" a={jobs[0]} />
                  </div>
                  <div>{entries(jobs.slice(1, 5), "rank")}</div>
                </div>
                <div className="pair">{entries(jobs.slice(5), "mini")}</div>
              </>
            )}
          </>
        )}
      </div>
      {!cat && !open && (
        <>
          {practice.length > 0 && (
            <section className="night">
              <div className="wrap">
                <Head>Sur le terrain</Head>
                <div className="prisme-terrain-grid">
                  {entries(practice.slice(0, 2), "report")}
                </div>
                <div className="pair">{entries(practice.slice(2), "mini")}</div>
              </div>
            </section>
          )}
          <div className="wrap">
            {rest.length > 0 && (
              <>
                <Head>Économie et réglementation</Head>
                <div className="economy">
                  <Item a={rest[0]} mode="lead" />
                  <div>{entries(rest.slice(1, 4), "mini")}</div>
                </div>
                <div className="pair">{entries(rest.slice(4), "mini")}</div>
              </>
            )}
            <Letter />
          </div>
        </>
      )}
    </div>
  );
}
