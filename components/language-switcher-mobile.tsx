// components/language-switcher-mobile.tsx
"use client";

import { useRouter, usePathname } from "@/i18n/routing";

import { Button } from "@/components/ui/button";
import { useLocale } from "next-intl";
import { Languages } from "lucide-react";

export function LanguageSwitcherMobile() {
  const router = useRouter();
  const pathname = usePathname(); // این، مسیر URL بدون لوکیل را برمی‌گرداند (مثلاً /about)
  const currentLocale = useLocale();

  const switchLanguage = () => {
    const newLocale = currentLocale === "fa" ? "en" : "fa";

    // 💡 راه‌حل: استفاده از متد push اختصاصی next-intl
    // این متد، pathname را گرفته و لوکیل جدید را اعمال می‌کند.
    // و چون defaultLocale: 'fa' و localePrefix: 'as-needed' تنظیم شده است:
    // اگر newLocale == 'fa' باشد، کد fa را حذف می‌کند.
    // اگر newLocale == 'en' باشد، کد en را اضافه می‌کند.
    router.push(
      { pathname }, // مسیر فعلی (مثلاً /about)
      { locale: newLocale } // لوکیل مقصد (fa یا en)
    );
  };

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={switchLanguage}
      className="gap-2 text-sm font-medium border-blue-200 bg-blue-50 text-blue-700 hover:bg-blue-100 hover:text-blue-800 hover:border-blue-300 transition-all duration-200 group w-full justify-center py-3"
    >
      <Languages className="h-4 w-4 transition-transform group-hover:scale-110" />
      <span className="font-bold">
        {currentLocale === "fa" ? "Switch to English" : "تغییر به فارسی"}
      </span>
    </Button>
  );
}
