"use client";

import { Link } from "@/i18n/routing";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Search, ArrowLeft, Rocket, MessageCircle } from "lucide-react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { ReactNode } from "react";
import { ProjectCard } from "@/components/ProjectCard";
import Head from "next/head";
import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";

interface AnimatedCardProps {
  children: ReactNode;
  delay?: number;
}

const AnimatedCard = ({ children, delay = 0 }: AnimatedCardProps) => {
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

export default function Portfolio() {
  const t = useTranslations("PortfolioPage");
  const projectsT = useTranslations("ProjectsData");

  // گرفتن همه پروژه‌ها از فایل ترجمه
  const allProjects = [...projectsT.raw("featured")].map((project) => ({
    ...project,
  }));

  const categories = [
    { id: "all", name: t("Filters.categories.all"), count: allProjects.length },
    {
      id: "fullstack",
      name: t("Filters.categories.fullstack"),
      count: allProjects.filter((p) => p.category === "fullstack").length,
    },
    {
      id: "webapp",
      name: t("Filters.categories.webapp"),
      count: allProjects.filter((p) => p.category === "webapp").length,
    },
    {
      id: "mobile",
      name: t("Filters.categories.mobile"),
      count: allProjects.filter((p) => p.category === "mobile").length,
    },
    {
      id: "datascience",
      name: t("Filters.categories.datascience"),
      count: allProjects.filter((p) => p.category === "datascience").length,
    },
  ];

  return (
    <>
    

      <main className="min-h-screen bg-gradient-to-b from-white to-blue-50/30">
        {/* Header با انیمیشن */}
        <header
          className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-purple-50 py-20 pt-24"
          role="banner"
        >
          {/* Background Animation */}
          <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
            <div className="absolute -top-40 -right-32 w-80 h-80 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
            <div className="absolute -bottom-40 -left-32 w-80 h-80 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
            <div className="absolute top-40 left-1/2 w-80 h-80 bg-pink-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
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
            <div className="max-w-4xl mx-auto space-y-6">
              <div className="text-center space-y-6">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                >
                  <Badge
                    variant="secondary"
                    className="text-sm px-4 py-1 rounded-full bg-gradient-to-r from-blue-100 to-purple-100 text-blue-700"
                  >
                    {t("Header.badge")}
                  </Badge>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                >
                  <h1 className="text-4xl lg:text-6xl font-black">
                    <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-600 bg-clip-text text-transparent block">
                      {t("Header.title")}
                    </span>
                    <span className="text-2xl text-muted-foreground block mt-4">
                      {t("Header.subtitle")}
                    </span>
                  </h1>
                </motion.div>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed mt-4"
                >
                  {t("Header.description")}
                </motion.p>

                {/* Stats ساده */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-8"
                  role="list"
                  aria-label="آمار پروژه‌ها"
                >
                  {t.raw("Header.stats").map((stat: any, index: number) => (
                    <div
                      key={index}
                      className="text-center p-4 rounded-xl bg-white/50 backdrop-blur-sm border border-gray-200/50"
                      role="listitem"
                    >
                      <div className={`text-2xl font-bold ${stat.color} mb-1`}>
                        {stat.number.replace("{count}", allProjects.length)}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </motion.div>
              </div>
            </div>
          </div>
        </header>

        {/* Filters and Search با انیمیشن */}
        <section
          className="py-12 bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50"
          aria-labelledby="filters-title"
        >
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <AnimatedCard>
                <header className="flex flex-col lg:flex-row gap-6 items-center justify-between">
                  {/* Search */}
                  <div className="relative w-full lg:w-96">
                    <Search
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground"
                      aria-hidden="true"
                    />
                    <Input
                      type="text"
                      placeholder={t("Filters.searchPlaceholder")}
                      className="pr-10 bg-background border-2 border-gray-200 focus:border-blue-500 transition-all duration-300 h-12 text-lg rounded-xl"
                      aria-label={t("Filters.searchPlaceholder")}
                    />
                  </div>

                  {/* Category Filters */}
                  <div
                    className="flex flex-wrap gap-2 justify-center"
                    role="list"
                    aria-label="فیلترهای دسته‌بندی"
                  >
                    {categories.map((category, index) => (
                      <motion.div
                        key={category.id}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.3, delay: index * 0.1 }}
                        role="listitem"
                      >
                        <Button
                          variant="outline"
                          size="sm"
                          className="flex items-center gap-2 hover:bg-blue-50 hover:border-blue-200 hover:text-blue-700 transition-all duration-300 group h-10 px-4 rounded-xl"
                          aria-label={`نمایش پروژه‌های دسته ${category.name}`}
                        >
                          {category.name}
                          <Badge
                            variant="secondary"
                            className="text-xs group-hover:bg-blue-100 transition-colors"
                          >
                            {category.count}
                          </Badge>
                        </Button>
                      </motion.div>
                    ))}
                  </div>
                </header>
              </AnimatedCard>
            </div>
          </div>
        </section>

        {/* Projects Grid با انیمیشن‌های پیشرفته */}
        <section className="py-20" aria-labelledby="projects-title">
          <div className="container mx-auto px-4">
            <AnimatedCard>
              <h2 id="projects-title" className="sr-only">
                {t("Projects.ariaLabels.list")}
              </h2>
            </AnimatedCard>
            <div
              className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8"
              role="list"
              aria-label={t("Projects.ariaLabels.list")}
            >
              {allProjects.map((project, index) => (
                <AnimatedCard key={project.id} delay={index * 0.1}>
                  <article className="h-full" role="listitem">
                    <ProjectCard project={project} delay={index * 0.1} />
                  </article>
                </AnimatedCard>
              ))}
            </div>

            {/* Load More با انیمیشن */}
            <AnimatedCard delay={0.4}>
              <footer className="text-center mt-16">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button
                    variant="outline"
                    size="lg"
                    className="group h-12 px-8 rounded-xl"
                  >
                    <span className="transition-all duration-300 group-hover:tracking-wider">
                      {t("Projects.loadMore")}
                    </span>
                  </Button>
                </motion.div>
              </footer>
            </AnimatedCard>
          </div>
        </section>

        {/* CTA Section با افکت‌های پیشرفته */}
        <section
          className="py-20 bg-gradient-to-br from-blue-600 via-purple-600 to-cyan-600 text-white relative overflow-hidden"
          aria-labelledby="cta-title"
        >
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10" aria-hidden="true">
            <div className="absolute top-0 left-0 w-72 h-72 bg-white rounded-full -translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full translate-x-1/2 translate-y-1/2"></div>
          </div>

          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-4xl mx-auto text-center space-y-8">
              <motion.h2
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-3xl lg:text-4xl font-black"
                id="cta-title"
              >
                {t("CTA.title")}
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-xl text-blue-100 leading-relaxed backdrop-blur-sm bg-white/10 rounded-2xl p-6"
              >
                {t("CTA.description")}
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
                      <Rocket className="h-5 w-5 transition-transform group-hover:scale-110" />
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
                    variant="outline"
                    asChild
                    className="group h-14 px-8 text-lg font-semibold gap-3 bg-white text-blue-600 hover:bg-gray-100 relative z-10"
                  >
                    <a
                      href="https://t.me/Mr_Founder1"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageCircle className="h-5 w-5" />
                      {t("CTA.buttons.whatsapp")}
                    </a>
                  </Button>
                </motion.div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-12"
                role="list"
                aria-label="مزایای همکاری"
              >
                {t.raw("CTA.benefits").map((item: any, index: number) => (
                  <div
                    key={index}
                    className="flex items-center justify-center gap-3 p-4 bg-white/10 rounded-xl backdrop-blur-sm hover:bg-white/20 transition-all duration-300"
                    role="listitem"
                  >
                    <span className="text-lg" aria-hidden="true">
                      {item.icon}
                    </span>
                    <span className="text-blue-100">{item.text}</span>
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
