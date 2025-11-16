"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { motion } from "framer-motion";
import { MessageCircle, Phone, Mail, MapPin } from "lucide-react";

export function Footer() {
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
          <div className="space-y-4 md:space-y-6 text-center md:text-right">
            <div className="flex items-center justify-center md:justify-start space-x-3 space-x-reverse">
              <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 shadow-lg"></div>
              <span className="text-2xl font-black bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                TechStudio
              </span>
            </div>
            <p className="text-muted-foreground leading-relaxed text-sm md:text-base">
              ما متخصص در توسعه محصولات دیجیتال برای استارتاپ‌ها و کسب‌وکارهای
              نوپا هستیم.
            </p>
            <div className="flex gap-3 justify-center md:justify-start">
              {[
                { icon: MessageCircle, href: "https://t.me/Mr_Founder1", color: "hover:bg-green-500", label: "تلگرام" },
                { icon: Phone, href: "tel:+989152399231", color: "hover:bg-blue-500", label: "تماس" },
                { icon: Mail, href: "mailto:info@techstudio.com", color: "hover:bg-purple-500", label: "ایمیل" }
              ].map((item, index) => (
                <motion.div key={index} whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                  <Button 
                    size="sm" 
                    variant="outline" 
                    asChild 
                    className={`w-10 h-10 p-0 ${item.color} transition-all duration-300 relative group`}
                  >
                    <Link href={item.href} target="_blank" aria-label={item.label}>
                      <item.icon className="h-4 w-4" />
                      {/* Tooltip for mobile */}
                      <span className="absolute -top-8 right-1/2 translate-x-1/2 bg-black text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap">
                        {item.label}
                      </span>
                    </Link>
                  </Button>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4 md:space-y-6 text-center md:text-right">
            <h4 className="font-bold text-lg bg-gradient-to-r from-gray-700 to-gray-900 bg-clip-text text-transparent">
              لینک‌های سریع
            </h4>
            <div className="grid grid-cols-2 gap-2 md:gap-3 md:space-y-3 text-sm">
              {["نمونه کارها", "خدمات ما", "درباره ما", "فرآیند کاری"].map((link, index) => (
                <motion.div key={index} whileHover={{ x: -5 }} className="text-center md:text-right">
                  <Link
                    href={`/${link === 'نمونه کارها' ? 'portfolio' : link === 'خدمات ما' ? 'services' : link === 'درباره ما' ? 'about' : 'process'}`}
                    className="block transition-all duration-300 text-muted-foreground hover:text-foreground py-2 md:py-0"
                  >
                    {link}
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Services */}
          <div className="space-y-4 md:space-y-6 text-center md:text-right">
            <h4 className="font-bold text-lg bg-gradient-to-r from-gray-700 to-gray-900 bg-clip-text text-transparent">
              خدمات
            </h4>
            <div className="grid grid-cols-2 gap-2 md:gap-3 md:space-y-3 text-sm">
              {["توسعه MVP", "طراحی لندینگ", "توسعه کامل محصول", "پشتیبانی"].map((service, index) => (
                <motion.div key={index} whileHover={{ x: -5 }} className="text-center md:text-right">
                  <Link
                    href="/services"
                    className="block transition-all duration-300 text-muted-foreground hover:text-foreground py-2 md:py-0"
                  >
                    {service}
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-4 md:space-y-6 text-center md:text-right">
            <h4 className="font-bold text-lg bg-gradient-to-r from-gray-700 to-gray-900 bg-clip-text text-transparent">
              اطلاعات تماس
            </h4>
            <div className="space-y-3 md:space-y-4 text-sm">
              {[
                { icon: Phone, text: "+98 915 239 9231", href: "tel:+989152399231" },
                { icon: Mail, text: "info@techstudio.com", href: "mailto:info@techstudio.com" },
                { icon: MapPin, text: "تهران، ایران", href: "#" }
              ].map((item, index) => (
                <motion.div 
                  key={index} 
                  className="flex items-center justify-center md:justify-start gap-3 text-muted-foreground hover:text-foreground transition-colors duration-300"
                  whileHover={{ x: -5 }}
                >
                  <item.icon className="h-4 w-4 flex-shrink-0" />
                  <Link 
                    href={item.href} 
                    className="text-sm md:text-base break-all md:break-normal"
                  >
                    {item.text}
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        <Separator className="my-8 md:my-12 w-full max-w-7xl bg-gradient-to-r from-transparent via-gray-300 to-transparent" />

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 md:gap-6 max-w-7xl w-full px-4 md:px-6">
          <div className="text-muted-foreground text-sm md:text-base text-center md:text-right order-2 md:order-1">
            © 2024 TechStudio. تمامی حقوق محفوظ است.
          </div>
          <div className="flex gap-4 md:gap-6 text-sm order-1 md:order-2">
            {["حریم خصوصی", "شرایط استفاده", "کوکی‌ها"].map((link, index) => (
              <motion.div key={index} whileHover={{ scale: 1.05 }}>
                <Link
                  href={`/${link === 'حریم خصوصی' ? 'privacy' : link === 'شرایط استفاده' ? 'terms' : 'cookies'}`}
                  className="transition-colors duration-300 text-muted-foreground hover:text-foreground text-xs md:text-sm whitespace-nowrap"
                >
                  {link}
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </motion.footer>
  );
}