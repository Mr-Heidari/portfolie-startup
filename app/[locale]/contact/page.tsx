"use client";

import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  Clock,
  Send,
  Calendar,
  Video,
  Zap,
  ArrowLeft,
} from "lucide-react";
import { Link } from "@/i18n/routing";
import { useInView } from "react-intersection-observer";
import { ReactNode } from "react";
import Head from "next/head";
import { useTranslations } from "next-intl";

// کامپوننت انیمیشنی مشابه صفحه home
const AnimatedSection = ({
  children,
  delay = 0,
}: {
  children: ReactNode;
  delay?: number;
}) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.6, delay }}
    >
      {children}
    </motion.div>
  );
};

export default function ContactPage() {
  const t = useTranslations("ContactPage");

  return (
    <>
      <Head>
        <title>{t("Metadata.title")}</title>
        <meta name="description" content={t("Metadata.description")} />
        <meta name="keywords" content={t("Metadata.keywords")} />

        {/* Open Graph */}
        <meta property="og:title" content={t("Metadata.ogTitle")} />
        <meta property="og:description" content={t("Metadata.ogDescription")} />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="/contact-og-image.jpg" />

        {/* Canonical URL */}
        <link rel="canonical" href="https://yourdomain.com/contact" />
      </Head>

      <main className="min-h-screen bg-gradient-to-b from-white to-blue-50/30 pt-24 pb-16 relative overflow-hidden">
        {/* Background Animation */}
        <div
          className="absolute inset-0 overflow-hidden pointer-events-none"
          aria-hidden="true"
        >
          <div className="absolute -top-40 -right-32 w-80 h-80 bg-blue-200/30 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
          <div className="absolute -bottom-40 -left-32 w-80 h-80 bg-purple-200/30 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
          <div className="absolute top-40 left-1/3 w-72 h-72 bg-cyan-200/25 rounded-full mix-blend-multiply filter blur-xl opacity-60 animate-blob animation-delay-4000"></div>
          <div className="absolute bottom-20 right-1/4 w-60 h-60 bg-indigo-200/20 rounded-full mix-blend-multiply filter blur-xl opacity-50 animate-blob animation-delay-6000"></div>

          {/* خطوط داینامیک */}
          <div className="absolute top-1/4 left-1/4 w-1 h-1 bg-blue-300/40 rounded-full">
            <div className="w-full h-full bg-blue-400/30 rounded-full animate-ping"></div>
          </div>
          <div className="absolute bottom-1/3 right-1/3 w-2 h-2 bg-purple-300/40 rounded-full">
            <div className="w-full h-full bg-purple-400/30 rounded-full animate-ping animation-delay-1000"></div>
          </div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          {/* Back Button */}
          <motion.nav
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex justify-start"
            aria-label="ناوبری اصلی"
          >
            <Button variant="ghost" size="sm" asChild className="mb-8 group">
              <Link
                href="/"
                className="flex items-center gap-2 transition-all duration-300 hover:gap-3"
              >
                <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
                {t("Header.backButton")}
              </Link>
            </Button>
          </motion.nav>

          {/* Header Section */}
          <AnimatedSection>
            <header className="text-center mb-20">
              <motion.div
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="mb-8"
              >
                <h1 className="text-4xl md:text-6xl font-black text-foreground mb-6">
                  <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-600 bg-clip-text text-transparent">
                    {t("Header.title")}
                  </span>
                </h1>
              </motion.div>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                {t("Header.subtitle")}
                <span className="block mt-2 text-lg">
                  {t("Header.subtitleLine2")}
                </span>
              </p>
            </header>
          </AnimatedSection>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {/* Column 1: Contact Form */}
            <AnimatedSection delay={0.1}>
              <Card className="h-full border-0 shadow-2xl hover:shadow-3xl transition-all duration-500 backdrop-blur-sm bg-white/80 relative overflow-hidden">
                {/* Background effect for card */}
                <div
                  className="absolute top-0 right-0 w-20 h-20 bg-blue-100/30 rounded-full -translate-y-10 translate-x-10"
                  aria-hidden="true"
                ></div>
                <div
                  className="absolute bottom-0 left-0 w-16 h-16 bg-purple-100/20 rounded-full translate-y-8 -translate-x-8"
                  aria-hidden="true"
                ></div>

                <CardHeader className="pb-6 text-center relative z-10">
                  <div
                    className="mx-auto w-14 h-14 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center mb-4 shadow-lg"
                    aria-hidden="true"
                  >
                    <Send className="h-7 w-7 text-white" />
                  </div>
                  <CardTitle className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    {t("ContactForm.title")}
                  </CardTitle>
                  <CardDescription className="text-base">
                    {t("ContactForm.description")}
                  </CardDescription>
                </CardHeader>
                <CardContent className="relative z-10">
                  <form
                    className="space-y-5"
                    aria-labelledby="contact-form-title"
                  >
                    <div className="space-y-3">
                      <Label htmlFor="name" className="text-sm font-semibold">
                        {t("ContactForm.fields.name")}
                      </Label>
                      <Input
                        id="name"
                        placeholder={t("ContactForm.fields.namePlaceholder")}
                        className="h-12 text-lg border-2 focus:border-blue-500 transition-colors backdrop-blur-sm"
                        aria-required="true"
                      />
                    </div>
                    <div className="space-y-3">
                      <Label htmlFor="email" className="text-sm font-semibold">
                        {t("ContactForm.fields.email")}
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder={t("ContactForm.fields.emailPlaceholder")}
                        className="h-12 text-lg border-2 focus:border-blue-500 transition-colors backdrop-blur-sm"
                        aria-required="true"
                      />
                    </div>
                    <div className="space-y-3">
                      <Label
                        htmlFor="company"
                        className="text-sm font-semibold"
                      >
                        {t("ContactForm.fields.company")}
                      </Label>
                      <Input
                        id="company"
                        placeholder={t("ContactForm.fields.companyPlaceholder")}
                        className="h-12 text-lg border-2 focus:border-blue-500 transition-colors backdrop-blur-sm"
                      />
                    </div>
                    <div className="space-y-3">
                      <Label
                        htmlFor="message"
                        className="text-sm font-semibold"
                      >
                        {t("ContactForm.fields.message")}
                      </Label>
                      <Textarea
                        id="message"
                        placeholder={t("ContactForm.fields.messagePlaceholder")}
                        className="min-h-[140px] text-lg border-2 focus:border-blue-500 transition-colors resize-none backdrop-blur-sm"
                        aria-required="true"
                      />
                    </div>
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="relative"
                    >
                      <div
                        className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg blur opacity-30 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"
                        aria-hidden="true"
                      ></div>
                      <Button
                        type="submit"
                        className="w-full h-12 text-lg bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 shadow-lg hover:shadow-xl transition-all duration-300 relative z-10"
                      >
                        <Send className="h-5 w-5 mr-2" />
                        {t("ContactForm.submitButton")}
                      </Button>
                    </motion.div>
                  </form>
                </CardContent>
              </Card>
            </AnimatedSection>

            {/* Column 2: Calendly Booking */}
            <AnimatedSection delay={0.2}>
              <Card className="h-full border-0 shadow-2xl hover:shadow-3xl transition-all duration-500 bg-gradient-to-br from-blue-600 via-purple-600 to-cyan-600 text-white overflow-hidden relative">
                {/* Animated background elements */}
                <div
                  className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16 animate-pulse"
                  aria-hidden="true"
                ></div>
                <div
                  className="absolute bottom-0 left-0 w-24 h-24 bg-white/5 rounded-full translate-y-12 -translate-x-12 animate-pulse animation-delay-2000"
                  aria-hidden="true"
                ></div>
                <div
                  className="absolute top-1/2 left-1/2 w-16 h-16 bg-white/5 rounded-full -translate-x-1/2 -translate-y-1/2 animate-pulse animation-delay-4000"
                  aria-hidden="true"
                ></div>

                <CardHeader className="pb-6 text-center relative z-10">
                  <div
                    className="mx-auto w-14 h-14 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mb-4 border border-white/30 shadow-lg"
                    aria-hidden="true"
                  >
                    <Clock className="h-7 w-7 text-white" />
                  </div>
                  <CardTitle className="text-2xl font-bold">
                    {t("BookingSection.title")}
                  </CardTitle>
                  <CardDescription className="text-blue-100/90 text-base">
                    {t("BookingSection.description")}
                  </CardDescription>
                </CardHeader>

                <CardContent className="relative z-10">
                  <div
                    className="grid gap-4 mb-6"
                    role="list"
                    aria-label="روش‌های رزرو جلسه"
                  >
                    {/* Google Calendar Option */}
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      className="bg-white/10 rounded-2xl p-5 backdrop-blur-sm border border-white/20 hover:border-white/40 transition-all duration-300"
                      role="listitem"
                    >
                      <div className="flex items-center gap-4 mb-4">
                        <div
                          className="h-12 w-12 rounded-xl bg-red-500 flex items-center justify-center shadow-lg"
                          aria-hidden="true"
                        >
                          <Calendar className="h-6 w-6 text-white" />
                        </div>
                        <div className="flex-1 text-right">
                          <h4 className="font-bold text-lg">
                            {t("BookingSection.methods.calendar.title")}
                          </h4>
                          <p className="text-blue-100/80 text-sm mt-1">
                            {t("BookingSection.methods.calendar.subtitle")}
                          </p>
                        </div>
                      </div>
                      <Button
                        variant="secondary"
                        className="w-full h-12 bg-white text-blue-600 hover:bg-gray-50 gap-3 font-semibold shadow-lg"
                        asChild
                      >
                        <Link
                          href="https://t.me/Mr_Founder1"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Calendar className="h-5 w-5" />
                          {t("BookingSection.methods.calendar.button")}
                        </Link>
                      </Button>
                    </motion.div>

                    {/* Google Meet Option */}
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      className="bg-white/10 rounded-2xl p-5 backdrop-blur-sm border border-white/20 hover:border-white/40 transition-all duration-300"
                      role="listitem"
                    >
                      <div className="flex items-center gap-4 mb-4">
                        <div
                          className="h-12 w-12 rounded-xl bg-green-500 flex items-center justify-center shadow-lg"
                          aria-hidden="true"
                        >
                          <Video className="h-6 w-6 text-white" />
                        </div>
                        <div className="flex-1 text-right">
                          <h4 className="font-bold text-lg">
                            {t("BookingSection.methods.meet.title")}
                          </h4>
                          <p className="text-blue-100/80 text-sm mt-1">
                            {t("BookingSection.methods.meet.subtitle")}
                          </p>
                        </div>
                      </div>
                      <Button
                        className="w-full h-12 border-2 border-white bg-transparent text-white hover:bg-white hover:text-blue-600 gap-3 font-semibold transition-all duration-300"
                        asChild
                      >
                        <Link
                          href="https://t.me/Mr_Founder1"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Video className="h-5 w-5" />
                          {t("BookingSection.methods.meet.button")}
                        </Link>
                      </Button>
                    </motion.div>

                    {/* WhatsApp Option */}
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      className="bg-white/10 rounded-2xl p-5 backdrop-blur-sm border border-white/20 hover:border-white/40 transition-all duration-300"
                      role="listitem"
                    >
                      <div className="flex items-center gap-4 mb-4">
                        <div
                          className="h-12 w-12 rounded-xl bg-emerald-500 flex items-center justify-center shadow-lg"
                          aria-hidden="true"
                        >
                          <MessageCircle className="h-6 w-6 text-white" />
                        </div>
                        <div className="flex-1 text-right">
                          <h4 className="font-bold text-lg">
                            {t("BookingSection.methods.whatsapp.title")}
                          </h4>
                          <p className="text-blue-100/80 text-sm mt-1">
                            {t("BookingSection.methods.whatsapp.subtitle")}
                          </p>
                        </div>
                      </div>
                      <Button
                        className="w-full h-12 border-2 border-white bg-transparent text-white hover:bg-white hover:text-blue-600 gap-3 font-semibold transition-all duration-300"
                        asChild
                      >
                        <Link
                          href="https://t.me/Mr_Founder1"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <MessageCircle className="h-5 w-5" />
                          {t("BookingSection.methods.whatsapp.button")}
                        </Link>
                      </Button>
                    </motion.div>
                  </div>

                  {/* Quick Info */}
                  <aside className="bg-white/10 rounded-2xl p-5 backdrop-blur-sm border border-white/20">
                    <div className="flex items-center gap-3 mb-3">
                      <Zap
                        className="h-5 w-5 text-yellow-300 animate-pulse"
                        aria-hidden="true"
                      />
                      <h4 className="font-bold">
                        {t("BookingSection.quickInfo.title")}
                      </h4>
                    </div>
                    <p className="text-blue-100/80 text-sm leading-relaxed">
                      {t("BookingSection.quickInfo.description")}
                    </p>
                  </aside>
                </CardContent>
              </Card>
            </AnimatedSection>

            {/* Column 3: Contact Info & WhatsApp */}
            <AnimatedSection delay={0.3}>
              <Card className="h-full border-0 shadow-2xl hover:shadow-3xl transition-all duration-500 backdrop-blur-sm bg-white/80 relative overflow-hidden">
                {/* Background effect for card */}
                <div
                  className="absolute top-0 left-0 w-16 h-16 bg-green-100/20 rounded-full -translate-y-8 -translate-x-8"
                  aria-hidden="true"
                ></div>
                <div
                  className="absolute bottom-0 right-0 w-20 h-20 bg-emerald-100/30 rounded-full translate-y-10 translate-x-10"
                  aria-hidden="true"
                ></div>

                <CardHeader className="pb-6 text-center relative z-10">
                  <div
                    className="mx-auto w-14 h-14 bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center mb-4 shadow-lg"
                    aria-hidden="true"
                  >
                    <MessageCircle className="h-7 w-7 text-white" />
                  </div>
                  <CardTitle className="text-2xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                    {t("DirectChat.title")}
                  </CardTitle>
                  <CardDescription className="text-base">
                    {t("DirectChat.description")}
                  </CardDescription>
                </CardHeader>

                <CardContent className="space-y-6 relative z-10">
                  {/* WhatsApp CTA */}
                  <motion.div className="text-center p-7 rounded-2xl bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-200 hover:border-green-300 transition-all duration-300 relative overflow-hidden">
                    <div
                      className="absolute top-0 right-0 w-12 h-12 bg-green-200/20 rounded-full -translate-y-6 translate-x-6"
                      aria-hidden="true"
                    ></div>
                    <div
                      className="absolute bottom-0 left-0 w-10 h-10 bg-emerald-200/20 rounded-full translate-y-5 -translate-x-5"
                      aria-hidden="true"
                    ></div>

                    <div
                      className="w-16 h-16 bg-green-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg relative z-10"
                      aria-hidden="true"
                    >
                      <MessageCircle className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-3 relative z-10">
                      {t("DirectChat.whatsappCTA.title")}
                    </h3>
                    <p className="text-muted-foreground mb-5 text-sm leading-relaxed relative z-10">
                      {t("DirectChat.whatsappCTA.description")}
                      <span className="block mt-1 text-green-600 font-semibold">
                        {t("DirectChat.whatsappCTA.availability")}
                      </span>
                    </p>
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                      className="relative z-10"
                    >
                      <Button
                        className="w-full h-12 bg-green-500 hover:bg-green-600 gap-3 font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                        asChild
                      >
                        <Link
                          href="https://t.me/Mr_Founder1"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <MessageCircle className="h-5 w-5" />
                          {t("DirectChat.whatsappCTA.button")}
                        </Link>
                      </Button>
                    </motion.div>
                  </motion.div>

                  {/* Contact Information */}
                  <address className="space-y-4 not-italic">
                    <h4 className="font-bold text-lg text-center bg-gradient-to-r from-gray-600 to-gray-800 bg-clip-text text-transparent">
                      {t("DirectChat.contactInfo.title")}
                    </h4>

                    {[
                      {
                        icon: Phone,
                        label: t("DirectChat.contactInfo.phone.label"),
                        value: t("DirectChat.contactInfo.phone.value"),
                        color: "blue",
                      },
                      {
                        icon: Mail,
                        label: t("DirectChat.contactInfo.email.label"),
                        value: t("DirectChat.contactInfo.email.value"),
                        color: "purple",
                      },
                      {
                        icon: MapPin,
                        label: t("DirectChat.contactInfo.address.label"),
                        value: t("DirectChat.contactInfo.address.value"),
                        color: "orange",
                      },
                    ].map((item, index) => (
                      <motion.div
                        key={index}
                        whileHover={{ x: -5 }}
                        className="flex items-center gap-4 p-4 rounded-xl hover:bg-slate-50 transition-all duration-300 border border-transparent hover:border-slate-200 backdrop-blur-sm"
                      >
                        <div
                          className={`h-12 w-12 rounded-xl bg-${item.color}-100 flex items-center justify-center shadow-sm`}
                          aria-hidden="true"
                        >
                          <item.icon
                            className={`h-6 w-6 text-${item.color}-600`}
                          />
                        </div>
                        <div className="flex-1 text-right">
                          <p className="text-sm text-muted-foreground">
                            {item.label}
                          </p>
                          <p className="font-semibold text-foreground">
                            {item.value}
                          </p>
                        </div>
                      </motion.div>
                    ))}
                  </address>

                  {/* Social Links */}
                  <div className="pt-6 border-t border-slate-200">
                    <h4 className="font-bold text-lg text-center mb-4 bg-gradient-to-r from-gray-600 to-gray-800 bg-clip-text text-transparent">
                      {t("DirectChat.socialMedia.title")}
                    </h4>
                    <div
                      className="flex justify-center gap-3"
                      role="list"
                      aria-label="شبکه‌های اجتماعی"
                    >
                      {[
                        {
                          name: "linkedin",
                          color: "blue",
                          icon: "👔",
                          label: t("DirectChat.socialMedia.linkedin"),
                        },
                        {
                          name: "twitter",
                          color: "sky",
                          icon: "🐦",
                          label: t("DirectChat.socialMedia.twitter"),
                        },
                        {
                          name: "instagram",
                          color: "pink",
                          icon: "📷",
                          label: t("DirectChat.socialMedia.instagram"),
                        },
                      ].map((social, index) => (
                        <motion.div
                          key={social.name}
                          whileHover={{ scale: 1.1, y: -2 }}
                          whileTap={{ scale: 0.9 }}
                          role="listitem"
                        >
                          <Button
                            variant="outline"
                            size="icon"
                            className={`h-12 w-12 rounded-xl border-2 hover:bg-${social.color}-50 hover:border-${social.color}-200 transition-all duration-300 backdrop-blur-sm`}
                            asChild
                          >
                            <Link
                              href="#"
                              className="text-lg"
                              aria-label={social.label}
                            >
                              {social.icon}
                            </Link>
                          </Button>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </AnimatedSection>
          </div>

          {/* Bottom CTA Section */}
          <AnimatedSection delay={0.4}>
            <section
              className="text-center mt-20 p-10 rounded-3xl bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-600 text-white shadow-2xl overflow-hidden relative"
              aria-labelledby="final-cta-title"
            >
              {/* Animated background elements */}
              <div
                className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                aria-hidden="true"
              ></div>
              <div
                className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16 animate-pulse"
                aria-hidden="true"
              ></div>
              <div
                className="absolute bottom-0 left-0 w-24 h-24 bg-white/5 rounded-full translate-y-12 -translate-x-12 animate-pulse animation-delay-2000"
                aria-hidden="true"
              ></div>

              <div className="relative z-10">
                <h2
                  id="final-cta-title"
                  className="text-3xl md:text-4xl font-black mb-6"
                >
                  {t("BottomCTA.title")}
                </h2>
                <p className="text-blue-100 text-xl mb-8 max-w-2xl mx-auto leading-relaxed">
                  {t("BottomCTA.description")}
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Button
                      size="lg"
                      variant="secondary"
                      className="gap-3 h-14 px-8 text-lg font-semibold shadow-lg backdrop-blur-sm"
                      asChild
                    >
                      <Link href="/portfolio">
                        {t("BottomCTA.buttons.portfolio")}
                      </Link>
                    </Button>
                  </motion.div>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Button
                      size="lg"
                      className="bg-white text-blue-600 hover:bg-gray-100 gap-3 h-14 px-8 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 backdrop-blur-sm"
                      asChild
                    >
                      <Link href="https://t.me/Mr_Founder1">
                        <Clock className="h-5 w-5" />
                        {t("BottomCTA.buttons.consultation")}
                      </Link>
                    </Button>
                  </motion.div>
                </div>
              </div>
            </section>
          </AnimatedSection>
        </div>
      </main>
    </>
  );
}
