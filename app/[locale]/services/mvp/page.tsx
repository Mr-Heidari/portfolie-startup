"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { motion } from "motion/react";
import { Link } from "@/i18n/routing";
import { Rocket, ArrowLeft, CheckCircle, Clock, Zap, Play } from "lucide-react";
import { useInView } from "react-intersection-observer";
import { ReactNode } from "react";
import Head from "next/head";
import { useTranslations } from "next-intl";

export default function MVPPage() {
  const t = useTranslations("MVPPage");

  const features = t.raw("Features.items");
  const processSteps = t.raw("Process.steps");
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
        <meta property="og:image" content="/mvp-og-image.jpg" />

        {/* Canonical URL */}
        <link rel="canonical" href="https://yourdomain.com/mvp" />

        {/* Structured Data for SEO */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Service",
              name: "توسعه MVP",
              description:
                "توسعه MVP حرفه‌ای با 90% صرفه‌جویی هزینه - تحویل در 4-8 هفته",
              provider: {
                "@type": "Organization",
                name: "TechStudio",
              },
              areaServed: "Iran",
              serviceType: "Software Development",
            }),
          }}
        />
      </Head>

      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-purple-50 pt-24 pb-16 relative overflow-hidden">
        {/* Background Animation */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-32 w-80 h-80 bg-blue-200/30 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
          <div className="absolute -bottom-40 -left-32 w-80 h-80 bg-cyan-200/30 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
          <div className="absolute top-40 left-1/3 w-72 h-72 bg-purple-200/25 rounded-full mix-blend-multiply filter blur-xl opacity-60 animate-blob animation-delay-4000"></div>
          <div className="absolute bottom-20 right-1/4 w-60 h-60 bg-blue-300/20 rounded-full mix-blend-multiply filter blur-xl opacity-50 animate-blob animation-delay-6000"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          {/* Back Button */}
          <header role="banner">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="flex justify-start"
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
                  aria-label="بازگشت به صفحه اصلی"
                >
                  <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
                  {t("Header.backButton")}
                </Link>
              </Button>
            </motion.div>
          </header>

          <main role="main">
            {/* Hero Section */}
            <AnimatedSection>
              <section
                aria-labelledby="hero-title"
                className="text-center mb-20"
              >
                <motion.div
                  initial={{ scale: 0.9 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="mb-8"
                >
                  <Badge
                    variant="secondary"
                    className="text-sm px-4 py-1 mb-6 rounded-full bg-gradient-to-r from-blue-100 to-cyan-100 text-blue-700 backdrop-blur-sm border-0"
                  >
                    {t("Header.badge")}
                  </Badge>

                  <div className="flex flex-col items-center justify-center gap-6 mb-8">
                    <motion.div
                      className="h-20 w-20 rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-600 flex items-center justify-center shadow-lg"
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ duration: 0.3 }}
                    >
                      <Rocket
                        className="h-10 w-10 text-white"
                        aria-hidden="true"
                      />
                    </motion.div>
                    <h1
                      id="hero-title"
                      className="text-4xl md:text-6xl font-black text-foreground"
                    >
                      <span className="bg-gradient-to-r from-blue-600 via-cyan-600 to-purple-600 bg-clip-text text-transparent">
                        {t("Header.title")}
                      </span>
                    </h1>
                  </div>
                </motion.div>

                <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed backdrop-blur-sm bg-white/30 rounded-2xl p-6">
                  {t("Header.description")}
                </p>
              </section>
            </AnimatedSection>

            {/* What is MVP Section */}
            <AnimatedSection delay={0.1}>
              <section
                aria-labelledby="what-is-mvp"
                className="max-w-4xl mx-auto mb-20"
              >
                <Card className="border-0 shadow-2xl bg-gradient-to-br from-blue-600 via-cyan-600 to-purple-600 text-white overflow-hidden relative">
                  <CardContent className="p-8 relative z-10">
                    <div className="text-center">
                      <h2
                        id="what-is-mvp"
                        className="text-2xl md:text-3xl font-black mb-6"
                      >
                        {t("WhatIsMVP.title")}
                      </h2>
                      <div className="text-blue-100 text-lg leading-relaxed max-w-3xl mx-auto backdrop-blur-sm bg-white/10 rounded-2xl p-6">
                        {t("WhatIsMVP.description")}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </section>
            </AnimatedSection>

            {/* Stats Section */}
            <AnimatedSection delay={0.2}>
              <section
                aria-labelledby="stats-title"
                className="max-w-4xl mx-auto mb-20"
              >
                <h2 id="stats-title" className="sr-only">
                  {t("Stats.title")}
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {stats.map((stat: any, index: number) => (
                    <div
                      key={index}
                      className="text-center p-4 rounded-xl bg-white/50 backdrop-blur-sm border border-gray-200/50"
                    >
                      <div className="text-2xl font-bold text-blue-600 mb-1">
                        {stat.number}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </AnimatedSection>

            {/* Features Grid */}
            <section aria-labelledby="features-title" className="mb-20">
              <h2 id="features-title" className="sr-only">
                {t("Features.title")}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
                {features.map((feature: any, index: number) => (
                  <AnimatedSection
                    key={feature.title}
                    delay={0.3 + index * 0.1}
                  >
                    <motion.div
                      whileHover={{
                        scale: 1.02,
                        y: -5,
                      }}
                      transition={{ duration: 0.3, ease: "easeOut" }}
                      className="h-full"
                    >
                      <Card className="h-full border-0 shadow-xl hover:shadow-2xl transition-all duration-500 group backdrop-blur-sm bg-white/80 cursor-pointer relative overflow-hidden">
                        <CardContent className="p-6 relative z-10">
                          <div className="flex items-start gap-4">
                            <motion.div
                              className="h-12 w-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center shadow-lg flex-shrink-0"
                              whileHover={{ scale: 1.1, rotate: 5 }}
                              transition={{ duration: 0.3 }}
                            >
                              <Clock
                                className="h-5 w-5 text-white"
                                aria-hidden="true"
                              />
                            </motion.div>
                            <div className="flex flex-col flex-1 min-w-0">
                              <h3 className="font-bold text-lg mb-2 text-foreground group-hover:text-blue-600 transition-colors duration-300 line-clamp-2 leading-tight">
                                {feature.title}
                              </h3>
                              <p className="text-muted-foreground mb-3 leading-relaxed group-hover:text-foreground transition-colors duration-300 line-clamp-2 text-sm">
                                {feature.description}
                              </p>
                              <div className="space-y-1.5">
                                {feature.benefits.map(
                                  (benefit: string, idx: number) => (
                                    <motion.div
                                      key={idx}
                                      className="flex items-center gap-2 text-xs text-blue-600 group-hover:translate-x-1 transition-transform duration-300"
                                      whileHover={{ x: 5 }}
                                    >
                                      <CheckCircle
                                        className="h-3 w-3 flex-shrink-0"
                                        aria-hidden="true"
                                      />
                                      <span className="line-clamp-1">
                                        {benefit}
                                      </span>
                                    </motion.div>
                                  )
                                )}
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  </AnimatedSection>
                ))}
              </div>
            </section>

            {/* Process Section */}
            <AnimatedSection delay={0.4}>
              <section
                aria-labelledby="process-title"
                className="max-w-6xl mx-auto mb-20"
              >
                <div className="text-center mb-12">
                  <h2
                    id="process-title"
                    className="text-3xl md:text-4xl font-black mb-6"
                  >
                    <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                      {t("Process.title")}
                    </span>
                  </h2>
                  <p className="text-xl text-muted-foreground max-w-2xl mx-auto backdrop-blur-sm bg-white/30 rounded-2xl p-4">
                    {t("Process.description")}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 auto-rows-fr">
                  {processSteps.map((step: any, index: number) => (
                    <motion.div
                      key={step.step}
                      whileHover={{ scale: 1.05, y: -5 }}
                      transition={{ duration: 0.3 }}
                      className="h-full"
                    >
                      <Card className="h-full border-0 shadow-2xl hover:shadow-3xl transition-all duration-500 text-center backdrop-blur-sm bg-white/80 relative overflow-hidden min-h-[280px] flex flex-col">
                        <CardContent className="p-8 relative z-10 flex flex-col flex-1 justify-between">
                          <div>
                            <motion.div
                              className="h-16 w-16 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center mx-auto mb-4 shadow-lg"
                              whileHover={{ scale: 1.02 }}
                              transition={{ duration: 0.3 }}
                            >
                              <Zap
                                className="h-8 w-8 text-white"
                                aria-hidden="true"
                              />
                            </motion.div>
                            <div className="h-8 w-8 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 text-white flex items-center justify-center text-sm font-black mx-auto mb-4 shadow-lg">
                              {step.step}
                            </div>
                          </div>
                          <div className="flex-1 flex flex-col justify-center">
                            <h3 className="font-bold text-lg mb-3 text-foreground line-clamp-2 min-h-[3rem] flex items-center justify-center">
                              {step.title}
                            </h3>
                            <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3 min-h-[4.5rem] flex items-center justify-center">
                              {step.description}
                            </p>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </section>
            </AnimatedSection>

            {/* CTA Section */}
            <AnimatedSection delay={0.5}>
              <section
                aria-labelledby="cta-title"
                className="text-center max-w-4xl mx-auto"
              >
                <Card className="border-0 shadow-2xl bg-gradient-to-r from-blue-600 via-cyan-600 to-purple-600 text-white overflow-hidden relative">
                  <CardContent className="p-12 relative z-10">
                    <motion.div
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
                      <p className="text-blue-100 text-xl mb-8 leading-relaxed backdrop-blur-sm bg-white/10 rounded-2xl p-6">
                        {t("CTA.description")}
                      </p>
                    </motion.div>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                      <motion.div
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="relative"
                      >
                        <Button
                          size="lg"
                          variant="secondary"
                          asChild
                          className="h-14 px-8 text-lg font-semibold gap-3 relative z-10"
                        >
                          <Link href="/contact">
                            <Rocket className="h-5 w-5" aria-hidden="true" />
                            {t("CTA.buttons.consultation")}
                          </Link>
                        </Button>
                      </motion.div>
                      <motion.div
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="relative"
                      >
                        <Button
                          size="lg"
                          className="bg-white text-blue-600 hover:bg-gray-100 h-14 px-8 text-lg font-semibold gap-3 shadow-lg relative z-10"
                          asChild
                        >
                          <Link href="/portfolio">
                            <Play className="h-5 w-5" aria-hidden="true" />
                            {t("CTA.buttons.portfolio")}
                          </Link>
                        </Button>
                      </motion.div>
                    </div>

                    <motion.div
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      transition={{ duration: 0.6, delay: 0.3 }}
                      className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 pt-8 border-t border-white/20"
                    >
                      {ctaBenefits.map((item: any, index: number) => (
                        <div
                          key={index}
                          className="flex items-center justify-center gap-3 p-4 bg-white/10 rounded-xl backdrop-blur-sm hover:bg-white/20 transition-all duration-300"
                        >
                          <span className="text-lg" aria-hidden="true">
                            {item.icon}
                          </span>
                          <span className="text-blue-100">{item.text}</span>
                        </div>
                      ))}
                    </motion.div>
                  </CardContent>
                </Card>
              </section>
            </AnimatedSection>
          </main>
        </div>
      </div>
    </>
  );
}

// کامپوننت انیمیشنی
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
    <motion.section
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.6, delay }}
    >
      {children}
    </motion.section>
  );
};
