import { notFound } from "next/navigation";
import { NEWS_ITEMS } from "@/data/news";
import { NewsArticleClient } from "@/components/news/NewsArticleClient";

export function generateStaticParams() {
  return NEWS_ITEMS.map((item) => ({ slug: item.slug }));
}

export default async function NewsDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = NEWS_ITEMS.find((item) => item.slug === slug);
  if (!article) notFound();
  return <NewsArticleClient article={article} />;
}
