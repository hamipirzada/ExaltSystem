import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { PageHeader } from '@/components/PageHeader';
import { Section } from '@/components/Section';
import { ProseBody } from '@/components/ProseBody';
import { ArticleIndex, CTAStrip } from '@/components/blocks';
import { Tag } from '@/components/ui';
import { JsonLd } from '@/components/JsonLd';
import { getArticle, articleSlugs, sortedArticles } from '@/content/articles';
import { buildMetadata, articleJsonLd } from '@/lib/seo';

export function generateStaticParams() {
  return articleSlugs.map((slug) => ({ slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const article = getArticle(params.slug);
  if (!article) return {};
  return buildMetadata(article.seo, `/insights/${article.slug}`);
}

export default function ArticlePage({ params }: { params: { slug: string } }) {
  const article = getArticle(params.slug);
  if (!article) notFound();

  const more = sortedArticles.filter((a) => a.slug !== article.slug).slice(0, 3);

  return (
    <>
      <JsonLd
        data={articleJsonLd({
          title: article.title,
          description: article.seo.description,
          date: article.date,
          author: article.author,
          slug: article.slug,
        })}
      />
      <PageHeader
        trail={[
          { name: 'Home', path: '/' },
          { name: 'Insights', path: '/insights' },
          { name: article.title, path: `/insights/${article.slug}` },
        ]}
        eyebrow={article.tags.join(' · ')}
        title={article.title}
        serif
      />

      <Section tone="cloud">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-line-light pb-6 text-sm text-slate">
          <span>{article.author}</span>
          <time dateTime={article.date}>
            {new Date(article.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
          </time>
          <span>{article.readingTime}</span>
        </div>

        <p className="mt-8 font-serif text-2xl leading-snug text-ink measure">{article.dek}</p>

        <div className="mt-8">
          <ProseBody blocks={article.body} />
        </div>

        <div className="mt-12 flex flex-wrap gap-x-6 gap-y-2 border-t border-line-light pt-6">
          {article.tags.map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </div>
      </Section>

      <Section tone="stone">
        <div className="flex items-end justify-between">
          <h2 className="text-2xl font-semibold text-ink">More insights</h2>
          <Link href="/insights" className="text-sm font-semibold text-ink hover:text-signal">
            All →
          </Link>
        </div>
        <div className="mt-8">
          <ArticleIndex items={more} />
        </div>
      </Section>

      <CTAStrip title="Want this applied to your situation?" body="A short call is usually faster than another article." />
    </>
  );
}
