import Link from 'next/link';
import type { Article } from '@/lib/content';
import { Cover } from './Cover';
import { Kicker, Meta, SideStory } from './magazine';

const href = (a: Article) => `/actualites/${a.slug}/`;

/** Grand article : photo haute, titre fort, chapô. */
function Feature({ a }: { a: Article }) {
  return (
    <Link href={href(a)} data-reveal className="story group flex flex-col">
      <Cover slug={a.slug} rubrique={a.rubrique} tone="dark" className="aspect-[4/3] rounded-2xl" />
      <Kicker a={a} className="mt-6" />
      <h3 className="mt-3 text-[clamp(1.6rem,1.1rem+1.4vw,2.4rem)] font-semibold leading-[1.1] tracking-tight text-balance group-hover:text-ink-2">{a.title}</h3>
      <p className="mt-4 line-clamp-3 max-w-xl text-[16px] leading-relaxed text-ink-2">{a.description}</p>
      <Meta a={a} author className="mt-4" />
    </Link>
  );
}

/** Carte moyenne, photo au-dessus. */
function Card({ a, aspect = 'aspect-[16/10]', size = 'text-xl' }: { a: Article; aspect?: string; size?: string }) {
  return (
    <Link href={href(a)} data-reveal className="story group flex flex-col">
      <Cover slug={a.slug} rubrique={a.rubrique} className={`${aspect} rounded-xl`} />
      <Kicker a={a} className="mt-4" />
      <h3 className={`mt-2 ${size} font-semibold leading-snug tracking-tight text-balance group-hover:text-ink-2`}>{a.title}</h3>
      <Meta a={a} className="mt-3" />
    </Link>
  );
}

/** Article en largeur : photo et texte côte à côte. */
function Wide({ a }: { a: Article }) {
  return (
    <Link href={href(a)} data-reveal className="story group grid items-center gap-6 sm:grid-cols-2 sm:gap-8">
      <Cover slug={a.slug} rubrique={a.rubrique} tone="dark" className="aspect-[4/5] rounded-2xl sm:order-2" />
      <div>
        <Kicker a={a} />
        <h3 className="mt-3 text-[clamp(1.6rem,1.1rem+1.4vw,2.4rem)] font-semibold leading-[1.1] tracking-tight text-balance group-hover:text-ink-2">{a.title}</h3>
        <p className="mt-4 line-clamp-4 text-[16px] leading-relaxed text-ink-2">{a.description}</p>
        <Meta a={a} author className="mt-4" />
      </div>
    </Link>
  );
}

// Trois blocs qui se répètent : grand + deux, rangée décalée, liste + largeur.
function BlockA({ items }: { items: Article[] }) {
  const [f, ...rest] = items;
  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
      <div className={rest.length ? 'lg:col-span-7' : 'lg:col-span-12'}><Feature a={f} /></div>
      {rest.length > 0 && (
        <div className="grid content-start gap-10 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1 lg:border-l lg:border-line lg:pl-12">
          {rest.map((a) => <Card key={a.slug} a={a} />)}
        </div>
      )}
    </div>
  );
}

const STAGGER = ['aspect-[4/5]', 'aspect-[4/3]', 'aspect-[4/3]', 'aspect-[4/5]'];
function BlockB({ items }: { items: Article[] }) {
  return (
    <div className="grid items-start gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
      {items.map((a, i) => <Card key={a.slug} a={a} aspect={STAGGER[i]} size="text-lg" />)}
    </div>
  );
}

function BlockC({ items }: { items: Article[] }) {
  const [w, ...list] = items;
  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
      <div className={list.length ? 'lg:order-2 lg:col-span-8' : 'lg:col-span-12'}><Wide a={w} /></div>
      {list.length > 0 && (
        <div className="lg:col-span-4 lg:border-r lg:border-line lg:pr-12">
          {list.map((a) => <SideStory key={a.slug} a={a} />)}
        </div>
      )}
    </div>
  );
}

const PATTERN = [{ n: 3, B: BlockA }, { n: 4, B: BlockB }, { n: 4, B: BlockC }] as const;

/** Tous les articles, en blocs asymétriques qui alternent. `inserts[j]` s'insère après le bloc j. */
export function MagazineGrid({ articles, inserts = {} }: { articles: Article[]; inserts?: Record<number, React.ReactNode> }) {
  const blocks: React.ReactNode[] = [];
  let i = 0, k = 0;
  while (i < articles.length) {
    const { n, B } = PATTERN[k % PATTERN.length];
    const items = articles.slice(i, i + n);
    blocks.push(<B key={i} items={items} />);
    i += n; k++;
  }
  return (
    <>
      {blocks.map((b, j) => (
        <div key={j}>
          <section className={j > 0 && inserts[j - 1] ? '' : 'border-t border-line'}>
            <div className="wrap py-14 lg:py-16">
              {j === 0 && <h2 className="label-mono mb-8">Toutes les publications</h2>}
              {b}
            </div>
          </section>
          {inserts[j]}
        </div>
      ))}
    </>
  );
}
