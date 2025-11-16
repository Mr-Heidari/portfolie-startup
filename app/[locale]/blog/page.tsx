export const dynamic = "force-dynamic";

import BlogClient from "@/components/BlogClient";
import { getTranslations } from "next-intl/server";

export default async function BlogPage() {
  const t = await getTranslations("BlogPage");
  const articles = t.raw("articles");

  return <BlogClient articles={articles} />;
}
