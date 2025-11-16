import { notFound } from "next/navigation";
import { Link } from "@/i18n/routing";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  ArrowLeft,
  Calendar,
  User,
  Clock,
  Share2,
  Bookmark,
} from "lucide-react";
import { ReactElement } from "react";
import { useTranslations } from "next-intl";

// تابع فرمت کننده محتوا
function formatArticleContent(content: string) {
  if (!content) return null;

  const lines = content.split("\n").filter((line) => line.trim() !== "");
  const elements: ReactElement[] = [];

  let currentList: ReactElement[] = [];
  let inList = false;

  lines.forEach((line, index) => {
    const trimmedLine = line.trim();

    // تشخیص تیترهای اصلی (شماره دار)
    if (trimmedLine.match(/^\d+\.\s+.+/)) {
      // اگر لیست قبلی باز بود، ببندش
      if (inList && currentList.length > 0) {
        elements.push(
          <ul key={`list-${elements.length}`} className="mb-8 space-y-4 pr-6">
            {currentList}
          </ul>
        );
        currentList = [];
        inList = false;
      }

      elements.push(
        <h2
          key={index}
          className="text-2xl lg:text-3xl font-black text-blue-700 mb-6 mt-12 pb-3 border-b-2 border-blue-200"
        >
          {trimmedLine}
        </h2>
      );
    }
    // تشخیص زیرعنوان‌ها یا لیست‌ها
    else if (trimmedLine.match(/^[•\-]\s+.+/)) {
      inList = true;
      currentList.push(
        <li
          key={currentList.length}
          className="text-justify leading-8 text-gray-700 text-lg flex items-start"
        >
          <span className="text-blue-500 ml-3 mt-2 text-xl">•</span>
          <span>{trimmedLine.replace(/^[•\-]\s+/, "")}</span>
        </li>
      );
    }
    // متن معمولی
    else {
      // اگر لیست قبلی باز بود، ببندش
      if (inList && currentList.length > 0) {
        elements.push(
          <ul
            key={`list-${elements.length}`}
            className="mb-8 space-y-4 pr-6 bg-blue-50 rounded-2xl p-6 border border-blue-100"
          >
            {currentList}
          </ul>
        );
        currentList = [];
        inList = false;
      }

      if (trimmedLine) {
        elements.push(
          <p
            key={index}
            className="text-justify leading-9 text-gray-700 mb-8 text-lg"
          >
            {trimmedLine}
          </p>
        );
      }
    }
  });

  // اگر آخر خط لیست باز موند، ببندش
  if (inList && currentList.length > 0) {
    elements.push(
      <ul
        key={`list-${elements.length}`}
        className="mb-8 space-y-4 pr-6 bg-blue-50 rounded-2xl p-6 border border-blue-100"
      >
        {currentList}
      </ul>
    );
  }

  return elements;
}

interface BlogPostPageProps {
  params: {
    slug: string;
  };
}

export default function BlogPostPage({ params }: BlogPostPageProps) {
  const t = useTranslations("BlogPage");

  // استفاده از مقالات از ترجمه
  const articles = t.raw("articles");
  const article = articles.find((a: any) => a.id === params.slug);

  if (!article) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-blue-50/30">
      <div className="container mx-auto px-4 py-24">
        {/* Back Button */}
        <Button variant="ghost" size="sm" asChild className="mb-8 group">
          <Link
            href="/blog" // تغییر از "/" به "/blog"
            className="flex items-center gap-2 transition-all duration-300 hover:gap-3"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            {t("backButton", { defaultMessage: "بازگشت به مقالات" })}
          </Link>
        </Button>

        {/* محتوای مقاله */}
        <article
          className="max-w-4xl mx-auto"
          itemScope
          itemType="https://schema.org/Article"
        >
          {/* هدر مقاله */}
          <header className="text-center space-y-6 mb-16 bg-white rounded-3xl p-8 shadow-xl border border-gray-100">
            <Badge
              variant="secondary"
              className="bg-gradient-to-r from-blue-100 to-purple-100 text-blue-700 text-sm px-4 py-2 font-semibold"
            >
              {article.category}
            </Badge>

            <h1
              className="text-4xl lg:text-5xl font-black text-gray-900 leading-tight"
              itemProp="headline"
            >
              {article.title}
            </h1>

            <p
              className="text-xl text-gray-600 leading-8 max-w-3xl mx-auto"
              itemProp="description"
            >
              {article.excerpt}
            </p>

            {/* اطلاعات مقاله */}
            <div
              className="flex flex-wrap justify-center gap-4 text-sm pt-6 border-t border-gray-200"
              itemProp="author"
              itemScope
              itemType="https://schema.org/Person"
            >
              <div className="flex items-center gap-2 bg-blue-50 px-4 py-2 rounded-full">
                <User className="h-4 w-4 text-blue-600" />
                <span className="text-blue-700 font-medium">
                  {t("authorLabel", { defaultMessage: "نویسنده:" })}{" "}
                  <span itemProp="name">{article.author}</span>
                </span>
              </div>
              <div className="flex items-center gap-2 bg-purple-50 px-4 py-2 rounded-full">
                <Clock className="h-4 w-4 text-purple-600" />
                <span className="text-purple-700 font-medium">
                  {t("readTimeLabel", { defaultMessage: "زمان مطالعه:" })}{" "}
                  {article.readTime}
                </span>
              </div>
              <div className="flex items-center gap-2 bg-green-50 px-4 py-2 rounded-full">
                <Calendar className="h-4 w-4 text-green-600" />
                <time
                  className="text-green-700 font-medium"
                  dateTime={article.date}
                  itemProp="datePublished"
                >
                  {t("publishDateLabel", { defaultMessage: "انتشار:" })}{" "}
                  {article.date}
                </time>
              </div>
            </div>

            {/* تگ‌ها */}
            <div className="flex flex-wrap gap-2 justify-center pt-4">
              {article.tags.map((tag: string, index: number) => (
                <Badge
                  key={index}
                  variant="outline"
                  className="px-3 py-1 text-xs bg-white border-blue-200 text-blue-600"
                >
                  #{tag}
                </Badge>
              ))}
            </div>
          </header>

          {/* محتوای اصلی */}
          <div className="bg-white rounded-3xl p-8 lg:p-12 shadow-xl border border-gray-100">
            {/* محتوای فرمت شده */}
            <div className="article-content space-y-8" itemProp="articleBody">
              {formatArticleContent(article.content)}
            </div>

            {/* بخش پایانی مقاله */}
            <footer className="mt-16 pt-8 border-t border-gray-200">
              <aside className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8 text-center border border-blue-100">
                <h4 className="text-2xl font-black text-blue-800 mb-4">
                  {t("finalNote", { defaultMessage: "🎯 نکته پایانی" })}
                </h4>
                <p className="text-gray-700 leading-8 text-lg">
                  {t("finalMessage", {
                    defaultMessage:
                      "امیدواریم این مقاله براتون مفید بوده باشه. اگر سوالی دارید یا نیاز به مشاوره دارید، خوشحال می‌شیم بتونیم کمک کنیم.",
                  })}
                </p>

                {/* دکمه‌های اشتراک‌گذاری */}
                <div className="flex gap-4 justify-center mt-6">
                  <Button variant="outline" className="gap-2 rounded-xl">
                    <Share2 className="h-4 w-4" />
                    {t("shareButton", { defaultMessage: "اشتراک‌گذاری" })}
                  </Button>
                  <Button variant="outline" className="gap-2 rounded-xl">
                    <Bookmark className="h-4 w-4" />
                    {t("saveButton", { defaultMessage: "ذخیره مقاله" })}
                  </Button>
                </div>
              </aside>
            </footer>
          </div>

          {/* Schema.org Structured Data */}
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "Article",
                headline: article.title,
                description: article.excerpt,
                author: {
                  "@type": "Person",
                  name: article.author,
                },
                datePublished: article.date,
                articleSection: article.category,
                keywords: article.tags.join(", "),
                timeRequired: article.readTime,
                publisher: {
                  "@type": "Organization",
                  name: "TechStudio",
                  url: "https://yourdomain.com",
                },
              }),
            }}
          />
        </article>
      </div>
    </div>
  );
}
