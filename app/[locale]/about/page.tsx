"use client";
import { motion } from "motion/react";
import { Link } from "@/i18n/routing";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  ArrowLeft,
  Github,
  Linkedin,
  Twitter,
  Mail,
  Users,
  Rocket,
  Target,
  Zap,
  Heart,
  MessageCircle,
} from "lucide-react";
import { ReactNode } from "react";
import { useInView } from "react-intersection-observer";
import { useTranslations } from "next-intl";

// کامپوننت انیمیشنی با تایپ TypeScript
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

export default function About() {
  const t = useTranslations("AboutPage");
  const tCommon = useTranslations("Common");

  // داده‌های تیم از ترجمه
  const teamMembers = t.raw("team.members");

  // مراحل فرآیند از ترجمه
  const processSteps = t.raw("process.steps");

  return (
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
                {t("header.backButton")}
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
                  {t("header.badge")}
                </Badge>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <h1 className="text-4xl lg:text-6xl font-black">
                  <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-600 bg-clip-text text-transparent block">
                    {t("header.title.line1")}
                  </span>
                  <span className="text-2xl text-muted-foreground block mt-4">
                    {t("header.title.line2")}
                  </span>
                </h1>
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed mt-4"
              >
                {t("header.description")}
              </motion.p>

              {/* Stats ساده و تمیز */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-8"
                role="list"
                aria-label="آمار شرکت"
              >
                {t.raw("header.stats").map((stat: any, index: number) => (
                  <div
                    key={index}
                    className="text-center p-4 rounded-xl bg-white/50 backdrop-blur-sm border border-gray-200/50"
                    role="listitem"
                  >
                    <div className={`text-2xl font-bold ${stat.color} mb-1`}>
                      {stat.number}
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

      {/* Our Story Section */}
      <section className="py-20" aria-labelledby="story-title">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <AnimatedCard>
                <div className="space-y-6">
                  <div className="space-y-4">
                    <Badge variant="outline" className="text-sm">
                      {t("story.badge")}
                    </Badge>
                    <h2
                      id="story-title"
                      className="text-3xl lg:text-4xl font-bold"
                    >
                      {t("story.title")}
                    </h2>
                    <p className="text-lg text-muted-foreground leading-relaxed">
                      {t("story.description.line1")}
                    </p>
                    <p className="text-muted-foreground leading-relaxed">
                      {t("story.description.line2")}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-4 pt-4">
                    {t.raw("story.values").map((value: any, index: number) => (
                      <div
                        key={index}
                        className="space-y-2 p-4 rounded-lg bg-white/50 backdrop-blur-sm border border-gray-200/50"
                      >
                        <div className="flex items-center gap-2">
                          <div
                            className={`h-2 w-2 rounded-full ${value.color}`}
                          />
                          <span className="font-semibold text-sm">
                            {value.title}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {value.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </AnimatedCard>

              <AnimatedCard delay={0.2}>
                <div className="relative aspect-square rounded-2xl bg-gradient-to-br from-blue-100 to-purple-100 p-8">
                  <div className="w-full h-full rounded-xl relative overflow-hidden">
                    {/* تصویر */}
                    <img
                      src="/5.png"
                      alt={t("story.mission.title")}
                      className="w-full h-full object-cover rounded-xl"
                    />

                    {/* Overlay گرادینتی */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent rounded-xl" />

                    {/* محتوای پایین */}
                    <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                      <motion.div
                        className="text-center space-y-3"
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.4 }}
                      >
                        <div className="flex justify-center">
                          <div className="h-12 w-12 rounded-full bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center shadow-lg">
                            <Heart className="h-6 w-6 text-white" />
                          </div>
                        </div>
                        <h3 className="font-bold text-xl drop-shadow-lg">
                          {t("story.mission.title")}
                        </h3>
                        <p className="text-white/90 text-sm leading-relaxed drop-shadow-md">
                          {t("story.mission.description")}
                        </p>
                      </motion.div>
                    </div>
                  </div>
                </div>
              </AnimatedCard>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section
        className="py-20 bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50"
        aria-labelledby="process-title"
      >
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <AnimatedCard>
              <div className="text-center space-y-4 mb-16">
                <Badge variant="secondary" className="text-sm">
                  {t("process.badge")}
                </Badge>
                <h2
                  id="process-title"
                  className="text-3xl lg:text-4xl font-bold"
                >
                  {t("process.title")}
                </h2>
                <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                  {t("process.description")}
                </p>
              </div>
            </AnimatedCard>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 auto-rows-fr">
              {processSteps.map((step: any, index: number) => {
                const IconComponent =
                  step.icon === "Target"
                    ? Target
                    : step.icon === "Zap"
                    ? Zap
                    : step.icon === "Rocket"
                    ? Rocket
                    : Users;

                return (
                  <AnimatedCard key={step.step} delay={index * 0.1}>
                    <div className="relative group h-full">
                      {/* Connecting Lines */}
                      {index < processSteps.length - 1 && (
                        <>
                          <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500 transform -translate-y-1/2 z-0" />
                          <div className="hidden lg:block absolute top-1/2 -right-3 w-2 h-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 transform -translate-y-1/2 z-10" />
                        </>
                      )}

                      <Card className="text-center h-full flex flex-col hover:shadow-lg transition-all duration-300 border border-gray-200/50 bg-white min-h-[350px]">
                        <CardHeader className="pb-4 flex-shrink-0">
                          {/* Step Number */}
                          <div className="absolute -top-2 -right-2">
                            <div className="h-6 w-6 rounded-full bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center">
                              <span className="text-white text-xs font-bold">
                                {step.step}
                              </span>
                            </div>
                          </div>

                          {/* Icon */}
                          <div
                            className={`h-16 w-16 rounded-xl bg-gradient-to-br ${step.color} mx-auto flex items-center justify-center mb-4 group-hover:scale-105 transition-transform duration-300`}
                          >
                            <IconComponent className="h-8 w-8 text-white" />
                          </div>

                          <CardTitle className="text-lg font-bold line-clamp-2 min-h-[3.5rem] flex items-center justify-center">
                            {step.title}
                          </CardTitle>
                        </CardHeader>

                        <CardContent className="flex-1 flex flex-col justify-center pb-6">
                          <CardDescription className="text-sm leading-relaxed text-muted-foreground line-clamp-4 min-h-[5rem] flex items-center">
                            {step.description}
                          </CardDescription>
                        </CardContent>
                      </Card>
                    </div>
                  </AnimatedCard>
                );
              })}
            </div>

            {/* Process Flow Visualization */}
            <AnimatedCard delay={0.4}>
              <div className="mt-12 text-center">
                <div className="inline-flex items-center justify-center px-4 py-2 rounded-lg bg-white border border-gray-200/50 shadow-sm">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span className="h-2 w-2 rounded-full bg-green-500" />
                    {t("process.flowLabel")}
                    <span className="h-2 w-2 rounded-full bg-green-500" />
                  </div>
                </div>
              </div>
            </AnimatedCard>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20" aria-labelledby="team-title">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <AnimatedCard>
              <div className="text-center space-y-4 mb-12">
                <h2 id="team-title" className="text-3xl lg:text-4xl font-bold">
                  {t("team.title")}
                </h2>
                <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                  {t("team.description")}
                </p>
              </div>
            </AnimatedCard>

            <div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4"
              role="list"
              aria-label="لیست اعضای تیم"
            >
              {teamMembers.map((member: any, index: number) => (
                <AnimatedCard key={member.id} delay={index * 0.1}>
                  <Card
                    className="group relative overflow-hidden hover:shadow-md transition-all duration-300 h-full border border-gray-200/50"
                    role="listitem"
                  >
                    {/* Hover Overlay with Social Links */}
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-600/90 to-purple-600/90 opacity-0 group-hover:opacity-100 transition-all duration-300 z-10 flex items-center justify-center">
                      <div className="text-center space-y-4 text-white">
                        <div className="space-y-2">
                          <h3 className="font-bold text-lg">{member.name}</h3>
                          <p className="text-white/80 text-sm">{member.role}</p>
                        </div>
                        <div className="flex justify-center gap-2">
                          <Button
                            size="icon"
                            variant="secondary"
                            className="h-8 w-8 rounded-full hover:scale-110 transition-transform"
                            asChild
                          >
                            <a
                              href={member.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`پروفایل گیت‌هاب ${member.name}`}
                            >
                              <Github className="h-3 w-3" />
                            </a>
                          </Button>
                          <Button
                            size="icon"
                            variant="secondary"
                            className="h-8 w-8 rounded-full hover:scale-110 transition-transform"
                            asChild
                          >
                            <a
                              href={member.linkedin}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`پروفایل لینکدین ${member.name}`}
                            >
                              <Linkedin className="h-3 w-3" />
                            </a>
                          </Button>
                          <Button
                            size="icon"
                            variant="secondary"
                            className="h-8 w-8 rounded-full hover:scale-110 transition-transform"
                            asChild
                          >
                            <a
                              href={member.twitter}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`پروفایل توییتر ${member.name}`}
                            >
                              <Twitter className="h-3 w-3" />
                            </a>
                          </Button>
                          <Button
                            size="icon"
                            variant="secondary"
                            className="h-8 w-8 rounded-full hover:scale-110 transition-transform"
                            asChild
                          >
                            <a
                              href={`mailto:${member.email}`}
                              aria-label={`ارسال ایمیل به ${member.name}`}
                            >
                              <Mail className="h-3 w-3" />
                            </a>
                          </Button>
                        </div>
                      </div>
                    </div>

                    {/* Main Card Content */}
                    <CardHeader className="pb-4">
                      <div className="flex flex-col items-center text-center space-y-3">
                        <Avatar className="h-16 w-16 border-2 border-background group-hover:scale-105 transition-transform duration-300">
                          <AvatarImage
                            src={member.image}
                            alt={`عکس ${member.name}`}
                          />
                          <AvatarFallback className="text-sm">
                            {member.name
                              .split(" ")
                              .map((n: string) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div className="space-y-1">
                          <CardTitle className="text-base">
                            {member.name}
                          </CardTitle>
                          <CardDescription className="text-xs">
                            {member.role}
                          </CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <p className="text-xs text-muted-foreground text-center line-clamp-3 mb-3">
                        {member.bio}
                      </p>
                      <div className="flex flex-wrap gap-1 justify-center">
                        {member.skills.slice(0, 3).map((skill: string) => (
                          <Badge
                            key={skill}
                            variant="outline"
                            className="text-xs"
                          >
                            {skill}
                          </Badge>
                        ))}
                        {member.skills.length > 3 && (
                          <Badge variant="outline" className="text-xs">
                            +{member.skills.length - 3}
                          </Badge>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </AnimatedCard>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section
        className="py-20 bg-gradient-to-br from-blue-600 via-purple-600 to-cyan-600 text-white relative overflow-hidden"
        aria-labelledby="cta-title"
      >
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-3xl lg:text-4xl font-bold"
              id="cta-title"
            >
              {t("cta.title")}
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl text-blue-100 leading-relaxed"
            >
              {t("cta.description")}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Button
                size="lg"
                variant="secondary"
                asChild
                className="h-12 px-6 text-base font-semibold gap-3"
              >
                <Link href="/contact">
                  <Users className="h-4 w-4" />
                  {t("cta.buttons.startProject")}
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="h-12 px-6 text-base font-semibold gap-3 bg-white text-blue-600 hover:bg-gray-100"
              >
                <a
                  href="https://t.me/Mr_Founder1"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="h-4 w-4" />
                  {t("cta.buttons.whatsapp")}
                </a>
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-8"
              role="list"
              aria-label={t("cta.benefitsAriaLabel")}
            >
              {t.raw("cta.benefits").map((item: any, index: number) => (
                <div
                  key={index}
                  className="flex items-center justify-center gap-3 p-4 bg-white/10 rounded-lg border border-white/20"
                  role="listitem"
                >
                  <div
                    className={`w-10 h-10 rounded-lg bg-gradient-to-r ${item.color} flex items-center justify-center text-white text-lg`}
                    aria-hidden="true"
                  >
                    {item.icon}
                  </div>
                  <span className="text-base font-semibold text-white">
                    {item.text}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  );
}
