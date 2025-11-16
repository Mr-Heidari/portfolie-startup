"use client";

import { useRouter, usePathname } from "@/i18n/routing";
import { Button } from "@/components/ui/button";
import { useLocale } from "next-intl";
import { Languages } from "lucide-react";

export function LanguageSwitcher() {
  const router = useRouter();
  const pathname = usePathname();
  const currentLocale = useLocale();

  const switchLanguage = () => {
    const newLocale = currentLocale === "fa" ? "en" : "fa";

    router.push(
      { pathname }, // مسیر فعلی بدون لوکیل (مثلاً /about)
      { locale: newLocale } // تعیین لوکیل جدید
    );
  };

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={switchLanguage}
      className="gap-1 text-sm font-medium border-blue-200 bg-blue-50 text-blue-700 hover:bg-blue-100 hover:text-blue-800 hover:border-blue-300 transition-all duration-200 group"
    >
      <Languages className="h-4 w-4 transition-transform group-hover:scale-110" />
      <span className="font-bold">
        {currentLocale === "fa" ? "English" : "فارسی"}
      </span>
    </Button>
  );
}
