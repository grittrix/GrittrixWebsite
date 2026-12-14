import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CtaBand, FaqList, JsonLd, PageHero } from '@/components/ui';
import { Reveal } from '@/components/motion';
import { getGuide, guides } from '@/lib/guides';
import { articleSchema, breadcrumbSchema, faqSchema, graph } from '@/lib/schema';
import { pageMeta } from '@/lib/seo';

export const dynamicParams = false;

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const g = getGuide(params.slug);
  if (!g) return {};
  const meta = pageMeta({ title: g.title, description: g.description, path: `/guides/${g.slug}` });
  return {
    ...meta,
    openGraph: { ...meta.openGraph, type: 'article', publishedTime: g.published, modifiedTime: g.modified },
  };
}

const fmt = (d: string) => new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

export default function GuidePage({ params }: { params: { slug: string } }) {
  const g = getGuide(params.slug);
  if (!g) notFound();
  const path = `/guides/${g.slug}`;
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Guides', path: '/guides' },
    { name: g.h1, path },
  ];

  return (
    <>
      <JsonLd
        data={graph(
          articleSchema({ title: g.h1, description: g.description, path, published: g.published, modified: g.modified, image: `${path}/opengraph-image` }),
          faqSchema(g.faqs),
          breadcrumbSchema(crumbs)
        )}
      />
      <PageHero crumbs={crumbs} eyebrow={g.eyebrow} title={g.h1}>
        <p className="mt-6 font-mono text-xs uppercase tracking-wider text-muted-ink">
          By Grittrix, Kampala · Updated <time dateTime={g.modified}>{fmt(g.modified)}</time>
        </p>
      </PageHero>

      <article className="section on-cream">
        <div className="container max-w-3xl">
          {/* The short answer first: the part search and AI answers quote. */}
          <Reveal className="rounded-2xl border-l-4 border-orange-deep bg-ink/[0.04] p-6 md:p-8">
            <p className="font-mono text-xs uppercase tracking-wider text-orange-deep">The short answer</p>
            <p className="mt-3 text-lg font-medium leading-relaxed text-ink md:text-xl">{g.answer}</p>
          </Reveal>

          {g.blocks.map((b) => (
            <section key={b.h2} className="mt-14">
              <h2 className="text-2xl font-bold md:text-3xl">{b.h2}</h2>
              {b.paras?.map((p) => (
                <p key={p} className="mt-4 text-lg leading-relaxed text-muted-cream">
                  {p}
                </p>
              ))}
              {b.list &&
                (b.ordered ? (
                  <ol className="mt-6 space-y-4">
                    {b.list.map((item, i) => (
                      <li key={item} className="flex gap-4 text-lg leading-relaxed">
                        <span className="mt-0.5 font-mono text-sm font-semibold text-orange-deep">{String(i + 1).padStart(2, '0')}</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ol>
                ) : (
                  <ul className="mt-6 space-y-3">
                    {b.list.map((item) => (
                      <li key={item} className="flex gap-3 text-lg leading-relaxed">
                        <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-orange-deep" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                ))}
              {b.table && (
                // Cards on phones, a table from md up. Each cell carries its column name.
                <div className="mt-6 md:overflow-hidden md:rounded-xl md:border md:border-ink/10">
                  <table className="w-full border-collapse text-left text-[0.95rem]">
                    <thead className="bg-ink text-cream max-md:sr-only">
                      <tr>
                        {b.table.head.map((h) => (
                          <th key={h} scope="col" className="px-4 py-3 font-semibold">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="max-md:space-y-3">
                      {b.table.rows.map((row) => (
                        <tr
                          key={row[0]}
                          className="align-top max-md:block max-md:rounded-xl max-md:border max-md:border-ink/10 max-md:bg-ink/[0.03] max-md:p-4 md:border-t md:border-ink/10"
                        >
                          {row.map((cell, i) =>
                            i === 0 ? (
                              <th key={i} scope="row" className="font-semibold max-md:block max-md:text-lg md:px-4 md:py-3">
                                {cell}
                              </th>
                            ) : (
                              <td
                                key={i}
                                data-label={b.table!.head.length > 2 ? b.table!.head[i] : undefined}
                                className="leading-relaxed text-muted-cream max-md:mt-2 max-md:block md:px-4 md:py-3 max-md:before:block max-md:before:font-mono max-md:before:text-[0.7rem] max-md:before:uppercase max-md:before:tracking-wider max-md:before:text-orange-deep max-md:before:content-[attr(data-label)]"
                              >
                                {cell}
                              </td>
                            )
                          )}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          ))}

          <section className="mt-16">
            <h2 className="text-2xl font-bold md:text-3xl">Frequently asked questions</h2>
            <div className="mt-6">
              <FaqList faqs={g.faqs} />
            </div>
          </section>

          <nav aria-label="Related pages" className="mt-16">
            <p className="font-mono text-xs uppercase tracking-wider text-orange-deep">Read next</p>
            <ul className="mt-4 flex flex-wrap gap-3">
              {g.related.map((r) => (
                <li key={r.href}>
                  <Link href={r.href} className="inline-flex rounded-full border border-ink/15 px-4 py-2 font-semibold transition-colors hover:border-orange-deep hover:text-orange-deep">
                    {r.label} →
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </article>

      <CtaBand />
    </>
  );
}
