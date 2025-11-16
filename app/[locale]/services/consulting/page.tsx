"use client";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { motion } from "motion/react";
import { Link } from "@/i18n/routing";
import {
  MessageCircle,
  ArrowLeft,
  CheckCircle,
  Target,
  Zap,
  Calendar,
  Flame,
} from "lucide-react";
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

export default function ConsultingPage() {
  const t = useTranslations("ConsultingPage");

  const consultingAreas = t.raw("ConsultingAreas.areas");
  const benefits = t.raw("Benefits.items");
  const stats = t.raw("Stats.items");
  const ctaBenefits = t.raw("CTA.benefits");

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
        <meta property="og:image" content="/consulting-og-image.jpg" />

        {/* Canonical URL */}
        <link rel="canonical" href="https://yourdomain.com/consulting" />
      </Head>

      <main className="min-h-screen bg-gradient-to-br from-orange-50 via-red-50 to-amber-50 pt-24 pb-16 relative overflow-hidden">
        {/* Background Animation - تم نارنجی و قرمز متناسب با مشاوره استارتاپ */}
        <div
          className="absolute inset-0 overflow-hidden pointer-events-none"
          aria-hidden="true"
        >
          <div className="absolute -top-40 -right-32 w-80 h-80 bg-orange-200/30 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
          <div className="absolute -bottom-40 -left-32 w-80 h-80 bg-red-200/30 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
          <div className="absolute top-40 left-1/3 w-72 h-72 bg-amber-200/25 rounded-full mix-blend-multiply filter blur-xl opacity-60 animate-blob animation-delay-4000"></div>
          <div className="absolute bottom-20 right-1/4 w-60 h-60 bg-orange-300/20 rounded-full mix-blend-multiply filter blur-xl opacity-50 animate-blob animation-delay-6000"></div>

          {/* نقاط انرژی برای مشاوره */}
          <div className="absolute top-1/4 left-1/4 w-1 h-1 bg-orange-400/40 rounded-full">
            <div className="w-full h-full bg-orange-500/30 rounded-full animate-ping"></div>
          </div>
          <div className="absolute bottom-1/3 right-1/3 w-2 h-2 bg-red-400/40 rounded-full">
            <div className="w-full h-full bg-red-500/30 rounded-full animate-ping animation-delay-1000"></div>
          </div>
          <div className="absolute top-1/2 right-1/4 w-1.5 h-1.5 bg-amber-400/40 rounded-full">
            <div className="w-full h-full bg-amber-500/30 rounded-full animate-ping animation-delay-1500"></div>
          </div>

          {/* شعله‌های نمادین برای استارتاپ */}
          <div
            className="absolute top-0 left-0 w-full h-full opacity-10"
            aria-hidden="true"
          >
            <div className="absolute top-20 left-20 w-4 h-4 bg-orange-400 rounded-full animate-pulse"></div>
            <div className="absolute top-40 right-40 w-3 h-3 bg-red-400 rounded-full animate-pulse animation-delay-500"></div>
            <div className="absolute bottom-20 left-40 w-2 h-2 bg-amber-400 rounded-full animate-pulse animation-delay-1000"></div>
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
            <Button
              variant="ghost"
              size="sm"
              asChild
              className="mb-8 group backdrop-blur-sm bg-white/50"
            >
              <Link
                href="/"
                className="flex items-center gap-2 transition-all duration-300 hover:gap-3"
              >
                <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
                {t("Header.backButton")}
              </Link>
            </Button>
          </motion.nav>

          {/* Hero Section */}
          <AnimatedSection>
            <header className="text-center mb-20">
              <motion.div
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="mb-8"
              >
                <Badge
                  variant="secondary"
                  className="text-sm px-4 py-1 mb-6 rounded-full bg-gradient-to-r from-orange-100 to-red-100 text-orange-700 backdrop-blur-sm border-0"
                >
                  {t("Header.badge")}
                </Badge>

                <div className="flex flex-col items-center justify-center gap-6 mb-8">
                  <motion.div
                    className="h-20 w-20 rounded-2xl bg-gradient-to-br from-orange-600 to-red-600 flex items-center justify-center shadow-lg"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ duration: 0.3 }}
                    aria-hidden="true"
                  >
                    <Flame className="h-10 w-10 text-white" />
                  </motion.div>
                  <h1 className="text-4xl md:text-6xl font-black text-foreground">
                    <span className="bg-gradient-to-r from-orange-600 via-red-600 to-amber-600 bg-clip-text text-transparent">
                      {t("Header.title")}
                    </span>
                  </h1>
                </div>
              </motion.div>

              <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed backdrop-blur-sm bg-white/30 rounded-2xl p-6">
                {t("Header.description")}
              </p>
            </header>
          </AnimatedSection>

          {/* Consulting Areas */}
          <section className="mb-20" aria-labelledby="consulting-areas-title">
            <h2 id="consulting-areas-title" className="sr-only">
              {t("ConsultingAreas.title")}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
              {consultingAreas.map((area: any, index: number) => (
                <AnimatedSection key={area.title} delay={0.1 + index * 0.1}>
                  <motion.article
                    whileHover={{
                      scale: 1.02,
                      y: -5,
                    }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    className="h-full"
                  >
                    <Card className="h-full border-0 shadow-xl hover:shadow-2xl transition-all duration-500 group backdrop-blur-sm bg-white/80 cursor-pointer relative overflow-hidden">
                      {/* Background effect for consulting cards */}
                      <div
                        className="absolute top-0 right-0 w-12 h-12 bg-orange-100/30 rounded-full -translate-y-4 translate-x-4 group-hover:scale-150 transition-transform duration-500"
                        aria-hidden="true"
                      ></div>
                      <div
                        className="absolute bottom-0 left-0 w-10 h-10 bg-red-100/20 rounded-full translate-y-4 -translate-x-4 group-hover:scale-150 transition-transform duration-500 animation-delay-200"
                        aria-hidden="true"
                      ></div>

                      <CardContent className="p-6 relative z-10">
                        <div className="flex items-start gap-4">
                          <motion.div
                            className="h-12 w-12 rounded-xl bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center shadow-lg flex-shrink-0"
                            whileHover={{ scale: 1.1, rotate: 5 }}
                            transition={{ duration: 0.3 }}
                            aria-hidden="true"
                          >
                            <Target className="h-5 w-5 text-white" />
                          </motion.div>
                          <div className="flex flex-col flex-1 min-w-0">
                            <h3 className="font-bold text-lg mb-2 text-foreground group-hover:text-orange-600 transition-colors duration-300 line-clamp-2">
                              {area.title}
                            </h3>
                            <p className="text-muted-foreground mb-3 leading-relaxed group-hover:text-foreground transition-colors duration-300 line-clamp-2 text-sm">
                              {area.description}
                            </p>
                            <div
                              className="space-y-1.5"
                              role="list"
                              aria-label={`ویژگی‌های ${area.title}`}
                            >
                              {area.features.map(
                                (feature: string, idx: number) => (
                                  <motion.div
                                    key={idx}
                                    className="flex items-center gap-2 text-xs text-orange-600 group-hover:translate-x-1 transition-transform duration-300"
                                    whileHover={{ x: 5 }}
                                    role="listitem"
                                  >
                                    <CheckCircle
                                      className="h-3 w-3 flex-shrink-0"
                                      aria-hidden="true"
                                    />
                                    <span className="line-clamp-1">
                                      {feature}
                                    </span>
                                  </motion.div>
                                )
                              )}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.article>
                </AnimatedSection>
              ))}
            </div>
          </section>

          {/* Benefits Section */}
          <section
            className="max-w-6xl mx-auto mb-20"
            aria-labelledby="benefits-title"
          >
            <AnimatedSection delay={0.3}>
              <header className="text-center mb-12">
                <h2
                  id="benefits-title"
                  className="text-3xl md:text-4xl font-black mb-6"
                >
                  <span className="bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
                    {t("Benefits.title")}
                  </span>
                </h2>
                <p className="text-xl text-muted-foreground max-w-2xl mx-auto backdrop-blur-sm bg-white/30 rounded-2xl p-4">
                  {t("Benefits.description")}
                </p>
              </header>
            </AnimatedSection>

            <div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 auto-rows-fr"
              role="list"
              aria-label="مزایای مشاوره فنی"
            >
              {benefits.map((benefit: any, index: number) => (
                <motion.article
                  key={benefit.title}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="h-full"
                  role="listitem"
                >
                  <Card className="h-full border-0 shadow-xl hover:shadow-2xl transition-all duration-300 text-center backdrop-blur-sm bg-white/80 relative overflow-hidden min-h-[200px] flex flex-col">
                    {/* Background effect for benefits */}
                    <div
                      className={`absolute top-0 right-0 w-8 h-8 bg-orange-200/30 rounded-full -translate-y-2 translate-x-2 animate-pulse`}
                      aria-hidden="true"
                    ></div>

                    <CardContent className="p-6 relative z-10 flex flex-col flex-1 justify-between">
                      <motion.div
                        className="h-12 w-12 rounded-xl bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center mx-auto mb-3 shadow-lg"
                        whileHover={{ scale: 1.1 }}
                        transition={{ duration: 0.3 }}
                        aria-hidden="true"
                      >
                        <Zap className="h-5 w-5 text-white" />
                      </motion.div>
                      <div className="flex-1 flex flex-col justify-center">
                        <h3 className="font-bold text-base mb-2 text-foreground line-clamp-2 min-h-[2.5rem] flex items-center justify-center">
                          {benefit.title}
                        </h3>
                        <p className="text-muted-foreground text-xs leading-relaxed line-clamp-3 min-h-[3.5rem] flex items-center justify-center">
                          {benefit.description}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </motion.article>
              ))}
            </div>
          </section>

          {/* Stats Section */}
          <section
            className="max-w-4xl mx-auto mb-20"
            aria-labelledby="stats-title"
          >
            <AnimatedSection delay={0.4}>
              <Card className="border-0 shadow-2xl bg-gradient-to-br from-orange-600 via-red-600 to-amber-600 text-white overflow-hidden relative">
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

                <CardContent className="p-8 relative z-10">
                  <h2 id="stats-title" className="sr-only">
                    {t("Stats.title")}
                  </h2>
                  <div
                    className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center"
                    role="list"
                    aria-label="آمار موفقیت"
                  >
                    {stats.map((stat: any, index: number) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        className="text-center"
                        role="listitem"
                      >
                        <div className="text-2xl md:text-3xl font-black mb-2">
                          {stat.number}
                        </div>
                        <div className="text-orange-100 text-sm">
                          {stat.label}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </AnimatedSection>
          </section>

          {/* CTA Section */}
          <section
            className="text-center max-w-4xl mx-auto"
            aria-labelledby="cta-title"
          >
            <AnimatedSection delay={0.5}>
              <Card className="border-0 shadow-2xl bg-gradient-to-r from-orange-600 via-red-600 to-amber-600 text-white overflow-hidden relative">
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

                <CardContent className="p-12 relative z-10">
                  <motion.header
                    initial={{ scale: 0.9 }}
                    whileInView={{ scale: 1 }}
                    transition={{ duration: 0.5 }}
                    className="mb-6"
                  >
                    <h2
                      id="cta-title"
                      className="text-3xl md:text-4xl font-black mb-6"
                    >
                      {t("CTA.title")}
                    </h2>
                    <p className="text-orange-100 text-xl mb-8 leading-relaxed backdrop-blur-sm bg-white/10 rounded-2xl p-6">
                      {t("CTA.description")}
                    </p>
                  </motion.header>

                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="relative"
                    >
                      <div
                        className="absolute inset-0 bg-white/20 rounded-lg blur group-hover:blur-lg transition duration-1000 group-hover:duration-200"
                        aria-hidden="true"
                      ></div>
                      <Button
                        size="lg"
                        variant="secondary"
                        asChild
                        className="h-14 px-8 text-lg font-semibold gap-3 relative z-10"
                      >
                        <Link href="/contact">
                          <MessageCircle className="h-5 w-5" />
                          {t("CTA.buttons.consultation")}
                        </Link>
                      </Button>
                    </motion.div>
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="relative"
                    >
                      <div
                        className="absolute inset-0 bg-white/20 rounded-lg blur group-hover:blur-lg transition duration-1000 group-hover:duration-200"
                        aria-hidden="true"
                      ></div>
                      <Button
                        size="lg"
                        className="bg-white text-orange-600 hover:bg-gray-100 h-14 px-8 text-lg font-semibold gap-3 shadow-lg relative z-10"
                        asChild
                      >
                        <Link
                          href="https://calendly.com/your-link"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Calendar className="h-5 w-5" />
                          {t("CTA.buttons.booking")}
                        </Link>
                      </Button>
                    </motion.div>
                  </div>

                  <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 pt-8 border-t border-white/20"
                    role="list"
                    aria-label="مزایای مشاوره رایگان"
                  >
                    {ctaBenefits.map((item: any, index: number) => (
                      <div
                        key={index}
                        className="flex items-center justify-center gap-3 p-4 bg-white/10 rounded-xl backdrop-blur-sm hover:bg-white/20 transition-all duration-300"
                        role="listitem"
                      >
                        <span className="text-lg" aria-hidden="true">
                          {item.icon}
                        </span>
                        <span className="text-orange-100">{item.text}</span>
                      </div>
                    ))}
                  </motion.div>
                </CardContent>
              </Card>
            </AnimatedSection>
          </section>
        </div>
      </main>
    </>
  );
}
