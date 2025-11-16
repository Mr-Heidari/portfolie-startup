"use client";

import { Link } from "@/i18n/routing";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { motion } from "framer-motion";
import { MessageCircle, Phone, Mail, MapPin } from "lucide-react";
import { useTranslations } from "next-intl";
import { useLocale } from "next-intl";

export function Footer() {
  const t = useTranslations("Footer");
  const tCommon = useTranslations("Common");
  const locale = useLocale();

  // تعیین ترتیب متن بر اساس زبان
  const getTextAlignment = () => {
    return "text-center"; // همیشه وسط چین
  };

  const getFlexAlignment = () => {
    return "justify-center"; // همیشه وسط چین
  };

  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="bg-gradient-to-br from-slate-50 to-blue-50/30 border-t border-gray-200"
    >
      <div className="flex flex-col items-center py-8 md:py-16">
        {/* Main Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 max-w-7xl w-full px-4 md:px-6">
          {/* Company Info */}
          <div className={`space-y-4 md:space-y-6 ${getTextAlignment()}`}>
            <div
              className={`flex items-center ${getFlexAlignment()} space-x-3 ${
                locale === "fa" ? "space-x-reverse" : ""
              }`}
            >
              <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 shadow-lg"></div>
              <span className="text-2xl font-black bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                TechStudio
              </span>
            </div>
            <p className="text-muted-foreground leading-relaxed text-sm md:text-base">
              {t("companyDescription")}
            </p>
            <div className={`flex gap-3 ${getFlexAlignment()}`}>
              {t.raw("socialLinks").map((item: any, index: number) => {
                const IconComponent =
                  item.icon === "MessageCircle"
                    ? MessageCircle
                    : item.icon === "Phone"
                    ? Phone
                    : Mail;

                return (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <Button
                      size="sm"
                      variant="outline"
                      asChild
                      className={`w-10 h-10 p-0 ${item.color} transition-all duration-300 relative group`}
                    >
                      <Link
                        href={item.href}
                        target="_blank"
                        aria-label={item.label}
                      >
                        <IconComponent className="h-4 w-4" />
                        {/* Tooltip for mobile */}
                        <span className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-black text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap">
                          {item.label}
                        </span>
                      </Link>
                    </Button>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Quick Links - لینک‌های سریع */}
          <div className={`space-y-4 md:space-y-6 ${getTextAlignment()}`}>
            <h4 className="font-bold text-lg bg-gradient-to-r from-gray-700 to-gray-900 bg-clip-text text-transparent">
              {t("quickLinks.title")}
            </h4>
            <div className="grid grid-cols-2 gap-2 md:gap-3 text-sm">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className={getTextAlignment()}
              >
                <Link
                  href="/portfolio"
                  className="block transition-all duration-300 text-muted-foreground hover:text-foreground py-2 md:py-1"
                >
                  {tCommon("navigation.portfolio")}
                </Link>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                className={getTextAlignment()}
              >
                <Link
                  href="/about"
                  className="block transition-all duration-300 text-muted-foreground hover:text-foreground py-2 md:py-1"
                >
                  {tCommon("navigation.about")}
                </Link>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                className={getTextAlignment()}
              >
                <Link
                  href="/blog"
                  className="block transition-all duration-300 text-muted-foreground hover:text-foreground py-2 md:py-1"
                >
                  {tCommon("navigation.blog")}
                </Link>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                className={getTextAlignment()}
              >
                <Link
                  href="/contact"
                  className="block transition-all duration-300 text-muted-foreground hover:text-foreground py-2 md:py-1"
                >
                  {tCommon("navigation.contact")}
                </Link>
              </motion.div>
            </div>
          </div>

          {/* Services - خدمات */}
          <div className={`space-y-4 md:space-y-6 ${getTextAlignment()}`}>
            <h4 className="font-bold text-lg bg-gradient-to-r from-gray-700 to-gray-900 bg-clip-text text-transparent">
              {tCommon("navigation.services")}
            </h4>
            <div className="grid grid-cols-2 gap-2 md:gap-3 text-sm">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className={getTextAlignment()}
              >
                <Link
                  href="/services/mvp"
                  className="block transition-all duration-300 text-muted-foreground hover:text-foreground py-2 md:py-1"
                >
                  {tCommon("servicesDropdown.mvp_name")}
                </Link>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                className={getTextAlignment()}
              >
                <Link
                  href="/services/design"
                  className="block transition-all duration-300 text-muted-foreground hover:text-foreground py-2 md:py-1"
                >
                  {tCommon("servicesDropdown.design_name")}
                </Link>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                className={getTextAlignment()}
              >
                <Link
                  href="/services/web"
                  className="block transition-all duration-300 text-muted-foreground hover:text-foreground py-2 md:py-1"
                >
                  {tCommon("servicesDropdown.web_name")}
                </Link>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                className={getTextAlignment()}
              >
                <Link
                  href="/services/consulting"
                  className="block transition-all duration-300 text-muted-foreground hover:text-foreground py-2 md:py-1"
                >
                  {tCommon("servicesDropdown.consulting_name")}
                </Link>
              </motion.div>
            </div>
          </div>

          {/* Contact Info */}
          <div className={`space-y-4 md:space-y-6 ${getTextAlignment()}`}>
            <h4 className="font-bold text-lg bg-gradient-to-r from-gray-700 to-gray-900 bg-clip-text text-transparent">
              {t("contactInfo.title")}
            </h4>
            <div className="space-y-3 md:space-y-4 text-sm">
              {t.raw("contactInfo.items").map((item: any, index: number) => {
                const IconComponent =
                  item.icon === "Phone"
                    ? Phone
                    : item.icon === "Mail"
                    ? Mail
                    : MapPin;

                return (
                  <motion.div
                    key={index}
                    className={`flex items-center ${getFlexAlignment()} gap-3 text-muted-foreground hover:text-foreground transition-colors duration-300`}
                    whileHover={{ scale: 1.05 }}
                  >
                    <IconComponent className="h-4 w-4 flex-shrink-0" />
                    <Link
                      href={item.href}
                      className="text-sm md:text-base break-all md:break-normal text-center"
                    >
                      {item.text}
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        <Separator className="my-8 md:my-12 w-full max-w-7xl bg-gradient-to-r from-transparent via-gray-300 to-transparent" />

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 md:gap-6 max-w-7xl w-full px-4 md:px-6">
          <div
            className={`text-muted-foreground text-sm md:text-base ${getTextAlignment()} order-2 md:order-1`}
          >
            {t("copyright")}
          </div>
          <div
            className={`flex gap-4 md:gap-6 text-sm ${getFlexAlignment()} order-1 md:order-2`}
          >
            {t.raw("legalLinks").map((link: any, index: number) => (
              <motion.div key={index} whileHover={{ scale: 1.05 }}>
                <Link
                  href={link.href}
                  className="transition-colors duration-300 text-muted-foreground hover:text-foreground text-xs md:text-sm whitespace-nowrap"
                >
                  {link.name}
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </motion.footer>
  );
}
