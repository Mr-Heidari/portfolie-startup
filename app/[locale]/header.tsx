"use client";

import { useState, useEffect } from "react";
import { Link } from "@/i18n/routing";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { Menu, Phone, MessageCircle, Rocket, X } from "lucide-react";
import { LanguageSwitcher } from "@/components/language-switcher";
import { LanguageSwitcherMobile } from "@/components/language-switcher-mobile";
import { useTranslations, useLocale } from "next-intl";

// هوک useMediaQuery
const useMediaQuery = (query: string) => {
  const [value, setValue] = useState(false);

  useEffect(() => {
    const onChange = (event: MediaQueryListEvent) => {
      setValue(event.matches);
    };

    const result = matchMedia(query);
    result.addEventListener("change", onChange);
    setValue(result.matches);

    return () => result.removeEventListener("change", onChange);
  }, [query]);

  return value;
};

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const isMobile = useMediaQuery("(max-width: 1024px)");
  const pathname = usePathname();
  const locale = useLocale(); // گرفتن زبان فعلی
  const t = useTranslations("Common");
  const tNavigation = useTranslations("Common.navigation");
  const tServices = useTranslations("Common.servicesDropdown");
  const tCta = useTranslations("Common.cta");

  // تابع درست برای تشخیص لینک فعال
  const isActiveLink = (href: string) => {
    const normalizedPathname = pathname.replace(/^\/(fa|en)/, "") || "/";
    const normalizedHref = href === "/" ? "/" : href;

    if (normalizedHref === "/") {
      return normalizedPathname === "/";
    }

    return normalizedPathname.startsWith(normalizedHref);
  };

  // بستن منوی کشویی وقتی سایز صفحه تغییر می‌کند
  useEffect(() => {
    if (!isMobile && isOpen) {
      setIsOpen(false);
    }
  }, [isMobile, isOpen]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // تعیین جهت منوی کشویی بر اساس زبان
  const getSheetSide = () => {
    return locale === "fa" ? "right" : "left";
  };

  // تعیین ترتیب متن بر اساس زبان
  const getTextAlignment = () => {
    return locale === "fa" ? "text-right" : "text-left";
  };

  const navigation = [
    {
      name: tNavigation("home"),
      href: "/",
    },
    {
      name: tNavigation("about"),
      href: "/about",
    },
    {
      name: tNavigation("portfolio"),
      href: "/portfolio",
    },
    {
      name: tNavigation("services"),
      href: "#",
      dropdown: [
        {
          name: tServices("mvp_name"),
          href: "/services/mvp",
          description: tServices("mvp_desc"),
        },
        {
          name: tServices("design_name"),
          href: "/services/design",
          description: tServices("design_desc"),
        },
        {
          name: tServices("web_name"),
          href: "/services/web",
          description: tServices("web_desc"),
        },
        {
          name: tServices("consulting_name"),
          href: "/services/consulting",
          description: tServices("consulting_desc"),
        },
      ],
    },
    {
      name: tNavigation("blog"),
      href: "/blog",
    },
    {
      name: tNavigation("contact"),
      href: "/contact",
    },
  ];

  return (
    <>
      <motion.header
        className={`fixed top-0 z-50 w-full transition-all duration-300 ${
          isScrolled
            ? "bg-background/95 backdrop-blur-xl border-b shadow-lg"
            : "bg-background/80 backdrop-blur-md border-b"
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div className="max-w-7xl mx-auto h-16 flex items-center justify-between px-4">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3 lg:order-1">
            <motion.div
              className="h-10 w-10 rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center shadow-lg"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Rocket className="h-5 w-5 text-white" />
            </motion.div>
            <div className="flex flex-col">
              <span className="text-xl font-bold text-foreground">
                TechStudio
              </span>
              <span className="text-xs text-muted-foreground -mt-1">
                {tCta("logo_subtitle")}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <NavigationMenu className="hidden lg:flex lg:order-2">
            <NavigationMenuList className="gap-1">
              {navigation.map((item) => (
                <NavigationMenuItem key={item.name}>
                  {item.dropdown ? (
                    <>
                      <NavigationMenuTrigger
                        className={`gap-1 text-sm font-medium bg-transparent data-[state=open]:bg-accent/50 relative ${
                          isActiveLink(item.href)
                            ? "text-blue-600 bg-accent/30"
                            : ""
                        }`}
                      >
                        {item.name}
                        {isActiveLink(item.href) && (
                          <motion.span
                            className="absolute bottom-0 right-0 left-0 h-0.5 bg-blue-600"
                            layoutId="activeIndicator"
                            transition={{
                              type: "spring",
                              stiffness: 300,
                              damping: 30,
                            }}
                          />
                        )}
                      </NavigationMenuTrigger>
                      <NavigationMenuContent>
                        <div
                          className={`grid w-[320px] gap-3 p-4 ${getTextAlignment()}`}
                        >
                          {item.dropdown.map((dropdownItem) => (
                            <NavigationMenuLink asChild key={dropdownItem.name}>
                              <Link
                                href={dropdownItem.href}
                                className={`block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors ${getTextAlignment()} ${
                                  isActiveLink(dropdownItem.href)
                                    ? "bg-blue-50 text-blue-700 border border-blue-200"
                                    : "hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                                }`}
                              >
                                <div
                                  className={`text-sm font-medium leading-none ${getTextAlignment()}`}
                                >
                                  {dropdownItem.name}
                                </div>
                                <p
                                  className={`line-clamp-2 text-sm leading-snug text-muted-foreground ${getTextAlignment()}`}
                                >
                                  {dropdownItem.description}
                                </p>
                              </Link>
                            </NavigationMenuLink>
                          ))}
                        </div>
                      </NavigationMenuContent>
                    </>
                  ) : (
                    <NavigationMenuLink asChild>
                      <Link
                        href={item.href}
                        className={`${navigationMenuTriggerStyle()} text-sm font-medium bg-transparent relative ${
                          isActiveLink(item.href)
                            ? "text-blue-600 bg-accent/30"
                            : ""
                        }`}
                      >
                        {item.name}
                        {isActiveLink(item.href) && (
                          <motion.span
                            className="absolute bottom-0 right-0 left-0 h-0.5 bg-blue-600"
                            layoutId="activeIndicator"
                            transition={{
                              type: "spring",
                              stiffness: 300,
                              damping: 30,
                            }}
                          />
                        )}
                      </Link>
                    </NavigationMenuLink>
                  )}
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>

          {/* CTA Buttons و سوییچر زبان */}
          <div className="hidden lg:flex items-center gap-3 lg:order-3">
            {/* سوییچر زبان */}
            <LanguageSwitcher />

            {/* بقیه دکمه‌ها */}
            <Button
              variant="ghost"
              size="sm"
              className="gap-2 text-sm font-medium"
              asChild
            >
              <Link href="tel:+989152399231">
                <Phone className="h-4 w-4" />
                {tCta("phone_contact")}
              </Link>
            </Button>

            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Button
                size="sm"
                className="gap-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-sm font-medium"
                asChild
              >
                <Link href="/contact">
                  <MessageCircle className="h-4 w-4" />
                  {tCta("free_consultation")}
                </Link>
              </Button>
            </motion.div>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="lg:hidden order-first">
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <AnimatePresence mode="wait">
                    {isOpen ? (
                      <motion.div
                        key="close"
                        initial={{ rotate: -90, opacity: 0 }}
                        animate={{ rotate: 0, opacity: 1 }}
                        exit={{ rotate: 90, opacity: 0 }}
                      >
                        <X className="h-5 w-5" />
                      </motion.div>
                    ) : (
                      <motion.div
                        key="menu"
                        initial={{ rotate: 90, opacity: 0 }}
                        animate={{ rotate: 0, opacity: 1 }}
                        exit={{ rotate: -90, opacity: 0 }}
                      >
                        <Menu className="h-5 w-5" />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </Button>
              </SheetTrigger>
              <SheetContent side={getSheetSide()} className="w-80">
                <div className="flex flex-col h-full">
                  {/* Mobile Logo */}
                  <div
                    className={`flex items-center space-x-3 pb-6 ${
                      locale === "fa"
                        ? "pl-2 border-b justify-end"
                        : "pr-2 border-b justify-start"
                    }`}
                  >
                    <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center">
                      <Rocket className="h-5 w-5 text-white" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-lg font-bold text-foreground">
                        TechStudio
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {tCta("logo_subtitle")}
                      </span>
                    </div>
                  </div>

                  {/* سوییچر زبان در موبایل */}
                  <div className="py-4 border-b">
                    <div className="flex justify-center">
                      <LanguageSwitcherMobile />
                    </div>
                  </div>

                  {/* Mobile Navigation */}
                  <nav className="flex-1 space-y-2 py-6">
                    {navigation.map((item, index) => (
                      <motion.div
                        key={item.name}
                        initial={{ x: locale === "fa" ? 20 : -20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <Link
                          href={item.href}
                          className={`flex items-center text-base font-medium p-3 rounded-lg transition-colors relative ${getTextAlignment()} ${
                            isActiveLink(item.href)
                              ? "bg-blue-50 text-blue-700 border border-blue-200"
                              : "hover:bg-accent hover:text-accent-foreground"
                          }`}
                          onClick={() => setIsOpen(false)}
                        >
                          {item.name}
                          {isActiveLink(item.href) && (
                            <motion.div
                              className={`absolute ${
                                locale === "fa" ? "right-0" : "left-0"
                              } top-1/2 transform -translate-y-1/2 w-1 h-6 bg-blue-600 ${
                                locale === "fa"
                                  ? "rounded-l-full"
                                  : "rounded-r-full"
                              }`}
                              layoutId="mobileActiveIndicator"
                            />
                          )}
                        </Link>

                        {/* Dropdown items for mobile */}
                        {item.dropdown && (
                          <div
                            className={`${
                              locale === "fa"
                                ? "mr-4 border-l-2 pl-3"
                                : "ml-4 border-r-2 pr-3"
                            } mt-1 space-y-1 border-accent`}
                          >
                            {item.dropdown.map((dropdownItem) => (
                              <Link
                                key={dropdownItem.name}
                                href={dropdownItem.href}
                                className={`block text-sm p-2 rounded-md transition-colors ${getTextAlignment()} ${
                                  isActiveLink(dropdownItem.href)
                                    ? "bg-blue-50 text-blue-700 border border-blue-200"
                                    : "text-muted-foreground hover:bg-accent/50 hover:text-foreground"
                                }`}
                                onClick={() => setIsOpen(false)}
                              >
                                {dropdownItem.name}
                              </Link>
                            ))}
                          </div>
                        )}
                      </motion.div>
                    ))}
                  </nav>

                  {/* Mobile CTA Buttons */}
                  <div className="space-y-3 pt-6 border-t">
                    <Button className="w-full gap-2" asChild>
                      <Link
                        href="tel:+989152399231"
                        onClick={() => setIsOpen(false)}
                      >
                        <Phone className="h-4 w-4" />
                        {tCta("phone_contact")}
                      </Link>
                    </Button>
                    <Button variant="outline" className="w-full gap-2" asChild>
                      <Link href="/contact" onClick={() => setIsOpen(false)}>
                        <MessageCircle className="h-4 w-4" />
                        {tCta("free_consultation")}
                      </Link>
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </motion.header>

      {/* Floating WhatsApp Button */}
      <motion.div
        className={`fixed bottom-6 z-50 lg:hidden ${
          locale === "fa" ? "left-6" : "right-6"
        }`}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.5, type: "spring" }}
      >
        <Button
          size="lg"
          className="rounded-full shadow-lg bg-green-500 hover:bg-green-600 gap-2"
          asChild
        >
          <Link href="https://t.me/Mr_Founder1" target="_blank">
            <MessageCircle className="h-5 w-5" />
            {tCta("whatsapp")}
          </Link>
        </Button>
      </motion.div>

      {/* Desktop Floating CTA */}
      <motion.div
        className={`fixed bottom-6 z-50 hidden lg:flex flex-col gap-3 ${
          locale === "fa" ? "right-6" : "left-6"
        }`}
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.7, type: "spring" }}
      >
        <Button
          className="rounded-full shadow-lg bg-green-500 hover:bg-green-600 gap-2"
          asChild
        >
          <Link href="https://t.me/Mr_Founder1" target="_blank">
            <MessageCircle className="h-4 w-4" />
            {tCta("whatsapp")}
          </Link>
        </Button>

        <Button
          variant="outline"
          size="sm"
          className="rounded-full shadow-lg gap-2 bg-background/80 backdrop-blur-sm"
          asChild
        >
          <Link href="tel:+989152399231">
            <Phone className="h-3 w-3" />
            {tCta("phone_contact")}
          </Link>
        </Button>
      </motion.div>
    </>
  );
};

export default Header;
