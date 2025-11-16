"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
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
import {
  Menu,
  Phone,
  MessageCircle,
  Rocket,
  X
} from "lucide-react";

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

  // تابع برای بررسی وضعیت فعال بودن لینک
  const isActiveLink = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }
    return pathname.startsWith(href);
  };

  const navigation = [
    {
      name: "خانه",
      href: "/",
    },
     {
      name: "درباره ما",
      href: "/about",
    },
    {
      name: "نمونه کارها",
      href: "/portfolio",
    },
    {
      name: "خدمات",
      href: "#",
      dropdown: [
        {
          name: "توسعه MVP",
          href: "/services/mvp",
          description: "پیاده‌سازی سریع محصول اولیه",
        },
        {
          name: "طراحی UI/UX",
          href: "/services/design",
          description: "تجربه کاربری حرفه‌ای",
        },
        {
          name: "توسعه وب اپلیکیشن",
          href: "/services/web",
          description: "توسعه اپلیکیشن‌های مدرن",
        },
        {
          name: "مشاوره فنی",
          href: "/services/consulting",
          description: "مشاوره تخصصی استارتاپ",
        },
      ],
    },
    {
      name: "فرآیند کاری",
      href: "#",
    },
    {
      name: "مقالات",
      href: "/blog",
    },
    {
      name: "قیمت گذاری",
      href: "#",
    },
    {
      name: "تماس",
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
          {/* Logo - Right in mobile, left in desktop */}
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
                استارتاپ استودیو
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
                        className={`gap-1 text-sm font-medium bg-transparent data-[state=open]:bg-accent/50 ${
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
                            transition={{ type: "spring", stiffness: 300, damping: 30 }}
                          />
                        )}
                      </NavigationMenuTrigger>
                      <NavigationMenuContent>
                        <div className="grid w-[320px] gap-3 p-4 text-right">
                          {item.dropdown.map((dropdownItem) => (
                            <NavigationMenuLink asChild key={dropdownItem.name}>
                              <Link
                                href={dropdownItem.href}
                                className={`block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors text-right ${
                                  isActiveLink(dropdownItem.href)
                                    ? "bg-blue-50 text-blue-700 border border-blue-200"
                                    : "hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                                }`}
                              >
                                <div className="text-sm font-medium leading-none text-right">
                                  {dropdownItem.name}
                                </div>
                                <p className="line-clamp-2 text-sm leading-snug text-muted-foreground text-right">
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
                            transition={{ type: "spring", stiffness: 300, damping: 30 }}
                          />
                        )}
                      </Link>
                    </NavigationMenuLink>
                  )}
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>

          {/* CTA Buttons */}
          <div className="hidden lg:flex items-center gap-3 lg:order-3">
            <Button
              variant="ghost"
              size="sm"
              className="gap-2 text-sm font-medium"
              asChild
            >
              <Link href="tel:+989152399231">
                <Phone className="h-4 w-4" />
                تماس سریع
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
                  مشاوره رایگان
                </Link>
              </Button>
            </motion.div>
          </div>

          {/* Mobile Menu Trigger - Left in mobile */}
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
              <SheetContent side="right" className="w-80">
                <div className="flex flex-col h-full">
                  {/* Mobile Logo */}
                  <div className="flex items-center space-x-3 pb-6 pl-2 border-b justify-end">
                    <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center">
                      <Rocket className="h-5 w-5 text-white" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-lg font-bold text-foreground">
                        TechStudio
                      </span>
                      <span className="text-xs text-muted-foreground">
                        استارتاپ استودیو
                      </span>
                    </div>
                  </div>

                  {/* Mobile Navigation */}
                  <nav className="flex-1 space-y-2 py-6">
                    {navigation.map((item, index) => (
                      <motion.div
                        key={item.name}
                        initial={{ x: 20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <Link
                          href={item.href}
                          className={`flex items-center text-base font-medium p-3 rounded-lg transition-colors relative ${
                            isActiveLink(item.href)
                              ? "bg-blue-50 text-blue-700 border border-blue-200"
                              : "hover:bg-accent hover:text-accent-foreground"
                          }`}
                          onClick={() => setIsOpen(false)}
                        >
                          {item.name}
                          {isActiveLink(item.href) && (
                            <motion.div
                              className="absolute right-0 top-1/2 transform -translate-y-1/2 w-1 h-6 bg-blue-600 rounded-l-full"
                              layoutId="mobileActiveIndicator"
                            />
                          )}
                        </Link>

                        {/* Dropdown items for mobile */}
                        {item.dropdown && (
                          <div className="mr-4 mt-1 space-y-1 border-l-2 border-accent pl-3">
                            {item.dropdown.map((dropdownItem) => (
                              <Link
                                key={dropdownItem.name}
                                href={dropdownItem.href}
                                className={`block text-sm p-2 rounded-md transition-colors ${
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
                        تماس سریع
                      </Link>
                    </Button>
                    <Button variant="outline" className="w-full gap-2" asChild>
                      <Link href="/contact" onClick={() => setIsOpen(false)}>
                        <MessageCircle className="h-4 w-4" />
                        مشاوره رایگان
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
        className="fixed bottom-6 left-6 z-50 lg:hidden"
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
            تلگرام
          </Link>
        </Button>
      </motion.div>

      {/* Desktop Floating CTA */}
      <motion.div
        className="fixed bottom-6 right-6 z-50 hidden lg:flex flex-col gap-3"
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
            تلگرام
          </Link>
        </Button>

        <Button
          variant="outline"
          size="sm"
          className="rounded-full shadow-lg gap-2 bg-background/80 backdrop-blur-sm"
          asChild
        >
          <Link href="+989152399231">
            <Phone className="h-3 w-3" />
            تماس
          </Link>
        </Button>
      </motion.div>
    </>
  );
};

export default Header;