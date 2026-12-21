import Link from 'next/link';
import { getArticles, getUne, formatDate, type Article } from '@/lib/content';
import { rubriques, getRubrique } from '@/lib/rubriques';
import { Cover } from '@/components/Cover';
import { NewsletterForm } from '@/components/NewsletterForm';
import { NewsTicker } from '@/components/live/NewsTicker';
import { Kicker, RubriqueBar } from '@/components/magazine';
import { Fil } from './Fil';
import './magazine-preview.css';

function Card({ a, kind = '', eager = false }: { a: Article; kind?: string; eager?: boolean }) {
  const count = a.sources?.length ?? 0;
  return (
    <Link href={'/actualites/' + a.slug + '/'} className={'i-card story ' + kind}>
      <Cover slug={a.slug} rubrique={a.rubrique} eager={eager} className="i-photo" />
      <div className="i-copy">
        <Kicker a={a} />
        <h3>{a.title}</h3>
        {['major', 'focus', 'wide', 'record'].includes(kind) && <p className="i-desc">{a.description}</p>}
        <div className="i-meta">
          {kind === 'major' && <span>{a.author}</span>}
          <time dateTime={a.date}>{formatDate(a.date)}</time>
          <span>{a.readingTime} min</span>
          {count > 0 && (
            <span>
              {count} source{count > 1 ? 's' : ''}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
function Grid({ items }: { items: Article[] }) {
  return (
    <div className="i-grid">
      {items.map((a) => (
        <Card key={a.slug} a={a} />
      ))}
    </div>
  );
}
function Letter() {
  return (
    <section className="i-letter">
      <div>
        <h2>La lettre du vendredi</h2>
        <p>L’essentiel de l’IA au travail, trié et expliqué en cinq minutes.</p>
      </div>
      <NewsletterForm source="actualites" dark />
    </section>
  );
}
function Front({ items }: { items: Article[] }) {
  const selection = Array.from(new Map([...getUne(), ...items].map((a) => [a.slug, a])).values());
  const [lead, ...side] = selection.slice(0, 4);
  const rest = selection.slice(4);
  return (
    <>
      <div className="i-bar">
        <h2>À la une</h2>
        {items[0] && <span>Mis à jour le {formatDate(items[0].date)}</span>}
      </div>
      {lead && (
        <div className="i-front">
          <Card a={lead} kind="major" eager />
          <div className="i-stack">
            {side.map((a) => (
              <Card key={a.slug} a={a} kind="brief" />
            ))}
          </div>
        </div>
      )}
      <div className="i-bar">
        <h2>Toutes les publications</h2>
      </div>
      <Grid items={rest.slice(0, 6)} />
      <Letter />
      <Grid items={rest.slice(6)} />
    </>
  );
}
function Topics({ items }: { items: Article[] }) {
  const groups = rubriques
    .map((r) => ({ ...r, articles: items.filter((a) => a.rubrique === r.slug) }))
    .filter((r) => r.articles.length);
  return (
    <>
      <nav aria-label="Accès aux dossiers" className="i-jump">
        {groups.map((g) => (
          <a key={g.slug} href={'#' + g.slug}>
            {g.label} <small>{g.articles.length}</small>
          </a>
        ))}
      </nav>
      <div className="wrap">
        {groups.map((g, i) => (
          <div key={g.slug}>
            <section id={g.slug} className="i-folder">
              <div className="i-bar">
                <h2>
                  <span aria-hidden="true">0{i + 1}</span>
                  {g.label}
                </h2>
                <Link href={'/actualites/rubrique/' + g.slug + '/'}>Tout le dossier →</Link>
              </div>
              <Card kind="focus" a={g.articles[0]} eager={i === 0} />
              <Grid items={g.articles.slice(1)} />
            </section>
            {i === Math.min(1, groups.length - 1) && <Letter />}
          </div>
        ))}
      </div>
    </>
  );
}
export function Magazine({ edition }: { edition: 'une' | 'fil' | 'dossiers' }) {
  const all = getArticles();
  return (
    <div className={'i-mag i-' + edition}>
      <h1 className="sr-only">Actualités · Le magazine de l’Institut 1801</h1>
      {edition === 'une' && (
        <>
          <RubriqueBar />
          <NewsTicker items={all.slice(0, 8)} />
          <div className="wrap">
            <Front items={all} />
          </div>
        </>
      )}
      {edition === 'fil' && (
        <div className="wrap">
          <div className="i-bar">
            <h2>En continu</h2>
            {all[0] && <span>Mis à jour le {formatDate(all[0].date)}</span>}
          </div>
          <Fil
            topics={rubriques.map(({ slug, label }) => ({ slug, label }))}
            items={all.map((a, i) => ({
              slug: a.slug,
              topic: a.rubrique,
              words: [a.title, a.description, a.author, getRubrique(a.rubrique)?.label, ...(a.keywords || [])].join(
                ' ',
              ),
              card: <Card kind="record" a={a} eager={i === 0} />,
            }))}
          />
          <Letter />
        </div>
      )}
      {edition === 'dossiers' && <Topics items={all} />}
    </div>
  );
}
