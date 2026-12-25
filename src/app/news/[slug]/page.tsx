import { notFound } from "next/navigation";
import { NEWS_ITEMS } from "@/data/news";
import { getPublicNewsArticle } from "@/lib/portalData";
import { NewsArticleClient } from "@/components/news/NewsArticleClient";

export const dynamic = "force-dynamic";

export function generateStaticParams() {
  return NEWS_ITEMS.map((item) => ({ slug: item.slug }));
}

export default async function NewsDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = await getPublicNewsArticle(slug);
  if (!article) notFound();
  return <NewsArticleClient article={article} />;
}
