"use client";

import { useTranslations } from "next-intl";
import { Button } from "./ui/button";
import Link from "next/link";
import { ArrowLeft, MessageCircle, Rocket } from "lucide-react";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { ReactNode } from "react";
import { ArticleCard } from "./ArticleCard";

interface AnimatedCardProps {
  children: ReactNode;
  delay?: number;
}

const AnimatedCard = ({ children }: AnimatedCardProps) => {
  return <div>{children}</div>;
};

export default function BlogClient({ articles }: { articles: any[] }) {
  const t = useTranslations("BlogPage");

  const categories = [
    { id: "all", name: t("search.filters.all"), count: articles.length },
    {
      id: "mvp",
      name: t("search.filters.mvp"),
      count: articles.filter((a) => a.category === "لانچ محصول").length,
    },
    {
      id: "ux",
      name: t("search.filters.ux"),
      count: articles.filter((a) => a.category === "طراحی UX").length,
    },
    {
      id: "development",
      name: t("search.filters.development"),
      count: articles.filter((a) => a.category === "توسعه").length,
    },
  ];

  const featuredArticles = articles.filter((a) => a.featured);
  const allArticles = articles;
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-blue-50/30">
      {/* Header Section بدون انیمیشن */}
      <header
        className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-purple-50 py-20 pt-24"
        role="banner"
      >
        {/* Background — بدون کلاس animate-blob */}
        <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="absolute -top-40 -right-32 w-80 h-80 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-70" />
          <div className="absolute -bottom-40 -left-32 w-80 h-80 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-70" />
          <div className="absolute top-40 left-1/2 w-80 h-80 bg-pink-200 rounded-full mix-blend-multiply filter blur-xl opacity-70" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          {/* Back Button */}

          <Button variant="ghost" size="sm" asChild className="mb-8 group">
            <Link
              href="/"
              className="flex items-center gap-2 transition-all duration-300 hover:gap-3"
            >
              <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
              {t("header.backButton")}
            </Link>
          </Button>

          <div className="max-w-4xl mx-auto space-y-6">
            <div className="text-center space-y-6">
              <div>
                <Badge
                  variant="secondary"
                  className="text-sm px-4 py-1 rounded-full bg-gradient-to-r from-blue-100 to-purple-100 text-blue-700"
                >
                  {t("header.badge")}
                </Badge>
              </div>

              <div>
                <h1 className="text-4xl lg:text-6xl font-black">
                  <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-600 bg-clip-text text-transparent block">
                    {t("header.title.line1")}
                  </span>
                  <span className="text-2xl text-muted-foreground block mt-4">
                    {t("header.title.line2")}
                  </span>
                </h1>
              </div>

              <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed mt-4">
                {t("header.description")}
              </p>

              {/* Blog Stats ساده */}
              <div
                className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-8"
                role="list"
                aria-label="آمار بلاگ"
              >
                {t.raw("header.stats").map((stat: any, index: number) => (
                  <div
                    key={index}
                    className="text-center p-4 rounded-xl bg-white/50 backdrop-blur-sm border border-gray-200/50"
                    role="listitem"
                  >
                    <div className={`text-2xl font-bold ${stat.color} mb-1`}>
                      {stat.number}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Search and Filters — بدون انیمیشن */}
      <section
        className="py-12 bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50"
        aria-labelledby="search-filters-title"
      >
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <AnimatedCard>
              <header className="flex flex-col lg:flex-row gap-6 items-center justify-between">
                <div className="relative w-full lg:w-96">
                  <search
                    className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground"
                    aria-hidden="true"
                  />
                  <Input
                    type="text"
                    placeholder={t("search.placeholder")}
                    className="pr-10 bg-background border-2 border-gray-200 h-12 text-lg rounded-xl"
                    aria-label={t("search.placeholder")}
                  />
                </div>

                <div
                  className="flex flex-wrap gap-2 justify-center"
                  role="list"
                  aria-label="دسته‌بندی‌های مقالات"
                >
                  {categories.map((category) => (
                    <div key={category.id} role="listitem">
                      <Button
                        variant="outline"
                        size="sm"
                        className="flex items-center gap-2 h-10 px-4 rounded-xl"
                        aria-label={`مقالات دسته‌بندی ${category.name}`}
                      >
                        {category.name}
                        <Badge variant="secondary" className="text-xs">
                          {category.count}
                        </Badge>
                      </Button>
                    </div>
                  ))}
                </div>
              </header>
            </AnimatedCard>
          </div>
        </div>
      </section>

      {/* Featured Articles ساده */}
      <section className="py-20" aria-labelledby="featured-articles-title">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <AnimatedCard>
              <header className="text-center space-y-6 mb-16">
                <h2 className="text-3xl lg:text-4xl font-black">
                  <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    {t("featured.title")}
                  </span>
                </h2>
                <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                  {t("featured.description")}
                </p>
              </header>
            </AnimatedCard>

            <div
              className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16"
              role="list"
              aria-label="مقالات برجسته"
            >
              {featuredArticles.map((article: any) => (
                <div key={article.id}>
                  <Link href={`/blog/${article.id}`}>
                    <article className="cursor-pointer" role="listitem">
                      <ArticleCard article={article} />
                    </article>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* All Articles Grid ساده */}
      <section
        className="py-20 bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50"
        aria-labelledby="all-articles-title"
      >
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <AnimatedCard>
              <header className="text-center space-y-6 mb-16">
                <h2
                  id="all-articles-title"
                  className="text-3xl lg:text-4xl font-black"
                >
                  <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    {t("allArticles.title")}
                  </span>
                </h2>
                <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                  {t("allArticles.description")}
                </p>
              </header>
            </AnimatedCard>

            <div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
              role="list"
              aria-label="لیست همه مقالات"
            >
              {allArticles.map((article: any) => (
                <div key={article.id}>
                  <Link href={`/blog/${article.id}`}>
                    <article className="cursor-pointer" role="listitem">
                      <ArticleCard article={article} />
                    </article>
                  </Link>
                </div>
              ))}
            </div>

            {/* Load More ساده */}
            <footer className="text-center mt-16">
              <Button
                variant="outline"
                size="lg"
                className="h-12 px-8 rounded-xl"
              >
                {t("allArticles.loadMore")}
              </Button>
            </footer>
          </div>
        </div>
      </section>

      {/* Newsletter CTA ساده */}
      <aside
        className="py-20 bg-gradient-to-br from-blue-600 via-purple-600 to-cyan-600 text-white relative overflow-hidden"
        aria-labelledby="newsletter-title"
      >
        <div className="absolute inset-0 opacity-10" aria-hidden="true">
          <div className="absolute top-0 left-0 w-72 h-72 bg-white rounded-full -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full translate-x-1/2 translate-y-1/2" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div className="space-y-6">
              <Badge
                variant="secondary"
                className="text-sm bg-white/20 text-white backdrop-blur-sm"
              >
                {t("newsletter.badge")}
              </Badge>
              <h2
                id="newsletter-title"
                className="text-3xl lg:text-4xl font-black"
              >
                {t("newsletter.title")}
              </h2>
              <p className="text-xl text-blue-100 leading-relaxed max-w-2xl mx-auto bg-white/10 rounded-2xl p-6">
                {t("newsletter.description")}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
              <Input
                type="email"
                placeholder={t("newsletter.placeholder")}
                className="bg-white/10 border-white/20 text-white placeholder:text-white/70 h-12 rounded-xl backdrop-blur-sm"
                aria-label={t("newsletter.placeholder")}
              />
              <Button size="lg" variant="secondary" className="h-12 rounded-xl">
                <span>{t("newsletter.button")}</span>
              </Button>
            </div>

            <p className="text-sm text-blue-100/70">{t("newsletter.note")}</p>
          </div>
        </div>
      </aside>

      {/* Final CTA ساده */}
      <section className="py-20" aria-labelledby="final-cta-title">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div>
              <h2
                id="final-cta-title"
                className="text-3xl lg:text-4xl font-black"
              >
                <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  {t("cta.title")}
                </span>
              </h2>
            </div>

            <div>
              <p className="text-xl text-muted-foreground leading-relaxed">
                {t("cta.description")}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                asChild
                className="h-14 px-8 text-lg font-semibold gap-3 rounded-xl"
              >
                <Link href="/contact">
                  <Rocket className="h-5 w-5" />
                  {t("cta.buttons.consultation")}
                </Link>
              </Button>
              <Button
                variant="outline"
                size="lg"
                asChild
                className="h-14 px-8 text-lg font-semibold gap-3 rounded-xl"
              >
                <a
                  href="https://t.me/Mr_Founder1"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="h-5 w-5" />
                  {t("cta.buttons.whatsapp")}
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
