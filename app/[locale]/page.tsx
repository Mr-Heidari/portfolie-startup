"use client";

import { Link } from "@/i18n/routing";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { MessageCircle, Phone, Star, ChevronLeft } from "lucide-react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { ReactNode } from "react";
import { HeroSection } from "./hero-home";
import { ProjectCard } from "@/components/ProjectCard";
import Head from "next/head";
import { useTranslations } from "next-intl";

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
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.3, delay }}
    >
      {children}
    </motion.div>
  );
};

// Clients Section با نمایش استاتیک
const ClientsSection = ({
  clients,
}: {
  clients: { name: string; logo: string }[];
}) => {
  const t = useTranslations("HomePage.Clients");

  return (
    <section
      className="py-20 bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 overflow-hidden relative"
      aria-labelledby="clients-title"
    >
      {/* Background Animation */}
      <div
        className="absolute inset-0 overflow-hidden pointer-events-none"
        aria-hidden="true"
      >
        <div className="absolute -top-40 -right-32 w-80 h-80 bg-blue-200/20 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
        <div className="absolute -bottom-40 -left-32 w-80 h-80 bg-purple-200/20 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
        <div className="absolute top-40 left-1/3 w-72 h-72 bg-cyan-200/15 rounded-full mix-blend-multiply filter blur-xl opacity-60 animate-blob animation-delay-4000"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <AnimatedSection>
          <header className="text-center space-y-6 mb-16">
            <h2 id="clients-title" className="text-3xl md:text-4xl font-black">
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                {t("title")}
              </span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              {t("subtitle")}
            </p>
          </header>
        </AnimatedSection>

        <div className="relative">
          <div
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6"
            role="list"
            aria-label={t("listAriaLabel")}
          >
            {clients.map((client, index) => (
              <AnimatedSection key={index} delay={index * 0.1}>
                <div
                  className="w-full h-24 bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg hover:shadow-2xl flex items-center justify-center p-6 transition-all duration-300 border border-gray-100/50"
                  role="listitem"
                  aria-label={`لوگوی ${client.name}`}
                >
                  <span className="font-bold text-xl text-gray-700">
                    {client.logo}
                  </span>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default function Home() {
  const t = useTranslations("HomePage");
  const tCommon = useTranslations("Common");

  // استفاده از داده‌های ترجمه شده
  const featuredProjects = t.raw("ProjectsData.featured");

  const clients = t.raw("Clients.list");

  const testimonials = t.raw("Testimonials.list");

  return (
    <>
      <Head>
        <title>{t("Metadata.title")}</title>
        <meta name="description" content={t("Metadata.description")} />
        <meta name="keywords" content={t("Metadata.keywords")} />
        <meta property="og:title" content={t("Metadata.ogTitle")} />
        <meta property="og:description" content={t("Metadata.ogDescription")} />
        <meta property="og:image" content="/og-image.jpg" />
      </Head>

      <main className="space-y-20 relative overflow-hidden">
        {/* Global Background Animation */}
        <div
          className="fixed inset-0 overflow-hidden pointer-events-none -z-10"
          aria-hidden="true"
        >
          <div className="absolute -top-40 -right-32 w-80 h-80 bg-blue-200/10 rounded-full mix-blend-multiply filter blur-xl opacity-50 animate-blob"></div>
          <div className="absolute -bottom-40 -left-32 w-80 h-80 bg-purple-200/10 rounded-full mix-blend-multiply filter blur-xl opacity-50 animate-blob animation-delay-2000"></div>
          <div className="absolute top-40 left-1/2 w-80 h-80 bg-cyan-200/10 rounded-full mix-blend-multiply filter blur-xl opacity-50 animate-blob animation-delay-4000"></div>
        </div>

        {/* Hero Section */}
        <HeroSection />

        {/* Featured Projects */}
        <section
          className="py-20 bg-gradient-to-b from-white to-blue-50/30 relative"
          aria-labelledby="featured-projects-title"
        >
          {/* Background Pattern */}
          <div
            className="absolute inset-0 overflow-hidden pointer-events-none"
            aria-hidden="true"
          >
            <div className="absolute top-20 right-10 w-4 h-4 bg-blue-400/30 rounded-full animate-ping"></div>
            <div className="absolute bottom-20 left-10 w-3 h-3 bg-purple-400/30 rounded-full animate-ping animation-delay-1000"></div>
            <div className="absolute top-1/2 left-1/4 w-2 h-2 bg-cyan-400/30 rounded-full animate-ping animation-delay-1500"></div>
          </div>

          <div className="container mx-auto px-4 relative z-10">
            <AnimatedSection>
              <header className="text-center space-y-6 mb-16">
                <h2
                  id="featured-projects-title"
                  className="text-4xl lg:text-5xl font-black"
                >
                  <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-600 bg-clip-text text-transparent">
                    {t("Projects.title")}
                  </span>
                </h2>
                <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed backdrop-blur-sm bg-white/30 rounded-2xl p-6">
                  {t("Projects.subtitle")}
                </p>
              </header>
            </AnimatedSection>

            <div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
              role="list"
              aria-label={t("Projects.listAriaLabel")}
            >
              {featuredProjects.map((project: any, index: number) => (
                <ProjectCard
                  project={project}
                  delay={index * 0.1}
                  key={project.id}
                />
              ))}
            </div>

            <AnimatedSection delay={0.3}>
              <footer className="text-center mt-16">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button
                    variant="outline"
                    asChild
                    className="group h-12 px-8 text-lg backdrop-blur-sm bg-white/50"
                  >
                    <Link href="/portfolio">
                      {t("Projects.viewAllButton")}
                      <ChevronLeft className="h-5 w-5 mr-2 transition-transform group-hover:-translate-x-1" />
                    </Link>
                  </Button>
                </motion.div>
              </footer>
            </AnimatedSection>
          </div>
        </section>

        {/* Clients Section */}
        <ClientsSection clients={clients} />

        {/* Testimonials Section */}
        <section
          className="py-20 bg-gradient-to-br from-white to-purple-50/30 relative"
          aria-labelledby="testimonials-title"
        >
          {/* Background Animation */}
          <div
            className="absolute inset-0 overflow-hidden pointer-events-none"
            aria-hidden="true"
          >
            <div className="absolute -top-20 -right-20 w-60 h-60 bg-purple-200/20 rounded-full mix-blend-multiply filter blur-xl opacity-60 animate-blob"></div>
            <div className="absolute -bottom-20 -left-20 w-60 h-60 bg-pink-200/20 rounded-full mix-blend-multiply filter blur-xl opacity-60 animate-blob animation-delay-3000"></div>
          </div>

          <div className="container mx-auto px-4 relative z-10">
            <AnimatedSection>
              <header className="text-center space-y-6 mb-16">
                <h2
                  id="testimonials-title"
                  className="text-4xl lg:text-5xl font-black"
                >
                  <span className="bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-600 bg-clip-text text-transparent">
                    {t("Testimonials.title")}
                  </span>
                </h2>
                <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed backdrop-blur-sm bg-white/30 rounded-2xl p-4">
                  {t("Testimonials.subtitle")}
                </p>
              </header>
            </AnimatedSection>

            <div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 auto-rows-fr"
              role="list"
              aria-label={t("Testimonials.listAriaLabel")}
            >
              {testimonials.map((testimonial: any, index: number) => (
                <AnimatedSection key={index} delay={index * 0.1}>
                  <motion.article
                    whileHover={{ scale: 1.02, y: -5 }}
                    transition={{ duration: 0.3 }}
                    className="h-full"
                    role="listitem"
                  >
                    <Card className="h-full hover:shadow-2xl transition-all duration-500 group border-0 bg-gradient-to-br from-white to-gray-50/80 backdrop-blur-sm shadow-lg relative overflow-hidden min-h-[320px] flex flex-col">
                      {/* Card Background Effect */}
                      <div
                        className="absolute top-0 right-0 w-16 h-16 bg-purple-100/20 rounded-full -translate-y-8 translate-x-8 group-hover:scale-150 transition-transform duration-500"
                        aria-hidden="true"
                      ></div>
                      <div
                        className="absolute bottom-0 left-0 w-12 h-12 bg-blue-100/15 rounded-full translate-y-6 -translate-x-6 group-hover:scale-150 transition-transform duration-500 animation-delay-200"
                        aria-hidden="true"
                      ></div>

                      <CardContent className="p-6 relative z-10 flex flex-col flex-1">
                        <div className="space-y-4 flex-1 flex flex-col">
                          <div
                            className="flex gap-1 flex-shrink-0"
                            aria-label={t("Testimonials.ratingAriaLabel", {
                              rating: testimonial.rating,
                            })}
                          >
                            {[...Array(testimonial.rating)].map((_, i) => (
                              <motion.div
                                key={i}
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{ duration: 0.3, delay: i * 0.1 }}
                              >
                                <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                              </motion.div>
                            ))}
                          </div>

                          <blockquote className="text-muted-foreground leading-relaxed text-right text-base flex-1 flex flex-col justify-center">
                            <span className="line-clamp-5 leading-7">
                              "{testimonial.content}"
                            </span>
                          </blockquote>

                          <footer className="flex items-center gap-4 pt-4 border-t border-gray-100 mt-auto flex-shrink-0">
                            <Avatar className="group-hover:scale-110 transition-transform duration-300 w-12 h-12 flex-shrink-0">
                              <AvatarImage
                                src={testimonial.avatar}
                                alt={t("Testimonials.avatarAlt", {
                                  name: testimonial.name,
                                })}
                              />
                              <AvatarFallback className="bg-gradient-to-br from-blue-600 to-purple-600 text-white text-lg">
                                {testimonial.name.charAt(0)}
                              </AvatarFallback>
                            </Avatar>
                            <div className="flex-1 text-right min-w-0">
                              <div className="font-bold text-foreground text-sm line-clamp-1">
                                {testimonial.name}
                              </div>
                              <div className="text-xs text-muted-foreground line-clamp-1">
                                {testimonial.role}
                              </div>
                            </div>
                          </footer>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.article>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section
          className="py-20 bg-gradient-to-br from-blue-600 via-purple-600 to-cyan-600 text-primary-foreground relative overflow-hidden"
          aria-labelledby="cta-title"
        >
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10" aria-hidden="true">
            <div className="absolute top-0 left-0 w-72 h-72 bg-white rounded-full -translate-x-1/2 -translate-y-1/2 animate-pulse"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full translate-x-1/2 translate-y-1/2 animate-pulse animation-delay-2000"></div>
          </div>

          {/* Animated Background Elements */}
          <div
            className="absolute inset-0 overflow-hidden pointer-events-none"
            aria-hidden="true"
          >
            <div className="absolute top-20 right-20 w-4 h-4 bg-white/30 rounded-full animate-ping"></div>
            <div className="absolute bottom-20 left-20 w-3 h-3 bg-white/20 rounded-full animate-ping animation-delay-1000"></div>
            <div className="absolute top-1/2 left-1/2 w-2 h-2 bg-white/25 rounded-full animate-ping animation-delay-1500"></div>
          </div>

          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-4xl mx-auto text-center space-y-8">
              <motion.h2
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-4xl lg:text-5xl font-black"
                id="cta-title"
              >
                {t("CTA.title")}
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-xl text-primary-foreground/90 leading-relaxed backdrop-blur-sm bg-white/10 rounded-2xl p-6"
              >
                {t("CTA.subtitle")}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="flex flex-col sm:flex-row gap-4 justify-center"
              >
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
                    className="group h-14 px-8 text-lg font-semibold gap-3 relative z-10"
                  >
                    <Link href="/contact">
                      <Phone className="h-5 w-5 transition-transform group-hover:scale-110" />
                      {t("CTA.freeConsultationButton")}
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
                    variant="default"
                    asChild
                    className="group h-14 px-8 text-lg font-semibold gap-3 bg-white text-blue-600 hover:bg-gray-100 relative z-10"
                  >
                    <a
                      href="https://t.me/Mr_Founder1"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageCircle className="h-5 w-5 transition-transform group-hover:scale-110" />
                      {t("CTA.whatsappButton")}
                    </a>
                  </Button>
                </motion.div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.3, delay: 0.3 }}
                className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-12"
                role="list"
                aria-label={t("CTA.benefitsAriaLabel")}
              >
                {[
                  {
                    text: t("CTA.benefit1"),
                    icon: "🎯",
                    color: "from-blue-500 to-cyan-500",
                  },
                  {
                    text: t("CTA.benefit2"),
                    icon: "🔍",
                    color: "from-purple-500 to-pink-500",
                  },
                  {
                    text: t("CTA.benefit3"),
                    icon: "🛡️",
                    color: "from-green-500 to-emerald-500",
                  },
                ].map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-center gap-4 p-6 bg-white/10 rounded-2xl backdrop-blur-sm border border-white/20 hover:border-white/40 transition-all duration-300 group"
                    role="listitem"
                  >
                    <div
                      className={`w-14 h-14 rounded-xl bg-gradient-to-r ${item.color} flex items-center justify-center text-white text-xl shadow-lg group-hover:scale-110 transition-transform duration-300`}
                      aria-hidden="true"
                    >
                      {item.icon}
                    </div>
                    <span className="text-lg font-semibold text-white">
                      {item.text}
                    </span>
                  </div>
                ))}
              </motion.div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
