"use client"
// components/ArticleCard.tsx

import Image from "next/image";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { User, Calendar, Clock, ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";

interface Article {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  category: string;
  tags: string[];
  author: string;
  date: string;
  readTime: string;
  featured?: boolean;
}

interface ArticleCardProps {
  article: Article;
  delay?: number;
}

export function ArticleCard({ article }: ArticleCardProps) {
  const router = useRouter();
  const t = useTranslations("BlogPage");

  const handleCardClick = () => {
    router.push(`/blog/${article.id}`);
  };

  return (
    <div className="h-full cursor-pointer" onClick={handleCardClick}>
      {/* اضافه کردن min-h-[500px] و flex-col برای ارتفاع ثابت */}
      <Card className="overflow-hidden group bg-gradient-to-br from-white via-blue-50/30 to-purple-50/30 backdrop-blur-sm h-full flex flex-col shadow-lg min-h-[500px] border border-gray-100/60">
        {/* تصویر با ارتفاع ثابت */}
        <div className="aspect-video overflow-hidden relative flex-shrink-0">
          <Image
            src={article.image}
            alt={article.title}
            width={600}
            height={400}
            className="w-full h-full object-cover transition-transform duration-300 ease-in-out group-hover:scale-110"
            priority={article.featured}
          />
          {/* لایه اوورلی (ثابت) */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

          {/* Badge دسته‌بندی */}
          <div className="absolute top-4 left-4">
            <Badge
              variant="default"
              className="bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg backdrop-blur-sm border-0"
            >
              {article.category}
            </Badge>
          </div>

          {/* Featured Badge */}
          {article.featured && (
            <div className="absolute top-4 right-4">
              <Badge
                variant="secondary"
                className="bg-yellow-500 text-white shadow-lg border-0"
              >
                ⭐ {t("featuredBadge")}
              </Badge>
            </div>
          )}

          {/* Overlay آیکون */}
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
            <div className="bg-white/20 backdrop-blur-sm rounded-full p-3">
              <ArrowLeft className="h-6 w-6 text-white rotate-180" />
            </div>
          </div>
        </div>

        {/* محتوای کارت با flex و min-height برای کنترل ارتفاع */}
        <div className="flex flex-col flex-1 p-6 min-h-0">
          {/* تگ‌ها */}
          <div className="flex flex-wrap gap-1 mb-4 flex-shrink-0">
            {article.tags.slice(0, 3).map((tag) => (
              <Badge
                key={tag}
                variant="outline"
                className="text-xs bg-white/80 backdrop-blur-sm border-gray-200 text-gray-600"
              >
                #{tag}
              </Badge>
            ))}
          </div>

          {/* عنوان و خلاصه با ارتفاع ثابت */}
          <div className="flex-shrink-0 mb-4 min-h-[80px]">
            <CardHeader className="p-0">
              <CardTitle className="text-xl font-black mb-2 line-clamp-2 leading-tight h-14 overflow-hidden">
                {article.title}
              </CardTitle>
              <CardDescription className="text-base leading-relaxed line-clamp-2 text-gray-600 font-medium h-12 overflow-hidden">
                {article.excerpt}
              </CardDescription>
            </CardHeader>
          </div>

          {/* محتوای اصلی با ارتفاع ثابت و scroll اگر نیاز بود */}
          <CardContent className="p-0 flex-1 min-h-0 mb-4">
            <div className="h-full overflow-hidden">
              <p className="text-muted-foreground text-sm leading-6 line-clamp-3 h-16 overflow-hidden text-justify">
                {article.content.substring(0, 120)}...
              </p>
            </div>
          </CardContent>

          {/* متا اطلاعات - همیشه در پایین */}
          <div className="flex items-center gap-3 text-sm text-muted-foreground flex-wrap mt-auto pt-4 border-t border-gray-100/60 flex-shrink-0">
            <div className="flex items-center gap-2 bg-blue-50/80 px-3 py-1.5 rounded-full backdrop-blur-sm">
              <User className="h-3.5 w-3.5 text-blue-600" />
              <span className="text-blue-700 font-medium text-xs">
                {t("authorLabel")} {article.author}
              </span>
            </div>

            <div className="flex items-center gap-2 bg-purple-50/80 px-3 py-1.5 rounded-full backdrop-blur-sm">
              <Calendar className="h-3.5 w-3.5 text-purple-600" />
              <span className="text-purple-700 font-medium text-xs">
                {t("publishDateLabel")} {article.date}
              </span>
            </div>

            <div className="flex items-center gap-2 bg-green-50/80 px-3 py-1.5 rounded-full backdrop-blur-sm">
              <Clock className="h-3.5 w-3.5 text-green-600" />
              <span className="text-green-700 font-medium text-xs">
                {t("readTimeLabel")} {article.readTime}
              </span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <CardFooter className="p-4 pt-3 flex-shrink-0 border-t border-gray-100/60 bg-gradient-to-r from-blue-50/30 to-purple-50/30">
          <div className="flex items-center justify-between w-full text-xs text-gray-500">
            <span className="flex items-center gap-1">{t("clickToRead")}</span>
            <span className="text-blue-500">
              <ArrowLeft className="h-3 w-3 rotate-180" />
            </span>
          </div>
        </CardFooter>
      </Card>
    </div>
  );
}
