"use client";
import { motion } from "motion/react";
import Link from "next/link";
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
  ExternalLink,
  Users,
  Rocket,
  Target,
  Zap,
  Heart,
  MessageCircle,
} from "lucide-react";
import { ReactNode } from "react";
import { useInView } from "react-intersection-observer";

// کامپوننت‌های انیمیشنی را جداگانه به عنوان Client Component تعریف می‌کنیم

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
  const teamMembers = [
    {
      id: 1,
      name: "امیر حیدری",
      role: "برنامه نویس کلاینت و طراح رابط کاربری طراح محصول",
      bio: "متخصص در طراحی و توسعه رابط کاربری و تجربه کاربری. تمرکز بر ایجاد محصولات دیجیتال زیبا، کاربرپسند و عملکردی.",
      image: "/technical/amir.jpg",
      skills: ["React", "Node.js", "Product Strategy"],
      github: "https://github.com/mohammad",
      linkedin: "https://linkedin.com/in/mohammad",
      twitter: "https://twitter.com/mohammad",
      email: "mohammad@techstudio.com",
    },
    {
      id: 2,
      name: "پارسا اکبری",
      role: "برنامه نویس بک اند دیتا بیس",
      bio: "متخصص در توسعه سمت سرور و مدیریت پایگاه داده. تجربه در طراحی و بهینه‌سازی پایگاه داده برای برنامه‌های مقیاس‌پذیر.",
      image: "/technical/parsa.jpg",
      skills: ["Figma", "UX Research", "Design System"],
      github: "https://github.com/sara",
      linkedin: "https://linkedin.com/in/sara",
      twitter: "https://twitter.com/sara",
      email: "sara@techstudio.com",
    },
    {
      id: 3,
      name: "محمد ارباب",
      role: "برنامه نویس فول استک",
      bio: "توسعه دهنده کامل نرم‌افزار با تسلط بر فناوری‌های سمت کلاینت و سرور. تجربه در ساخت برنامه‌های کاربردی از صفر تا صد.",
      image: "/technical/arbab.jpg",
      skills: ["TypeScript", "Next.js", "PostgreSQL"],
      github: "https://github.com/ali",
      linkedin: "https://linkedin.com/in/ali",
      twitter: "https://twitter.com/ali",
      email: "ali@techstudio.com",
    },
    {
      id: 4,
      name: "رسول غفوری",
      role: "برنامه نویس هوش مصنوعی برنامه نویس فلاتر",
      bio: "تخصص در توسعه برنامه‌های هوش مصنوعی و اپلیکیشن‌های موبایل با فلاتر. ترکیبی از مهارت‌های پیشرفته در AI و توسعه موبایل.",
      image: "/technical/rasool.jpg",
      skills: ["Growth", "Analytics", "A/B Testing"],
      github: "https://github.com/fatemeh",
      linkedin: "https://linkedin.com/in/fatemeh",
      twitter: "https://twitter.com/fatemeh",
      email: "fatemeh@techstudio.com",
    },
    {
      id: 5,
      name: "سید مرتضی سیدی",
      role: "برنامه نویس فلاتر",
      bio: "توسعه دهنده متخصص اپلیکیشن‌های موبایل با فلاتر. تمرکز بر ایجاد برنامه‌های چندسکویی با عملکرد بالا و تجربه کاربری عالی.",
      image: "/technical/morteza.jpg",
      skills: ["AWS", "Docker", "Kubernetes"],
      github: "https://github.com/reza",
      linkedin: "https://linkedin.com/in/reza",
      twitter: "https://twitter.com/reza",
      email: "reza@techstudio.com",
    },
    {
      id: 6,
      name: "مهدی ملکی",
      role: "برنامه نویس فلاتر و تست کننده",
      bio: "توسعه دهنده فلاتر با تخصص در تست و تضمین کیفیت نرم‌افزار. تمرکز بر ارائه محصولات با کیفیت و بدون خطا.",
      image: "/technical/mahdi-maleki.jpg",
      skills: ["Product Management", "Agile", "User Research"],
      github: "https://github.com/zahra",
      linkedin: "https://linkedin.com/in/zahra",
      twitter: "https://twitter.com/zahra",
      email: "zahra@techstudio.com",
    },
    {
      id: 7,
      name: "مهدی محمدی",
      role: "برنامه نویس فول استک",
      bio: "توسعه دهنده کامل نرم‌افزار با تجربه در هر دو بخش فرانت‌اند و بک‌اند. علاقه‌مند به یادگیری فناوری‌های جدید و حل چالش‌های پیچیده.",
      image: "/technical/titanic.jpg",
      skills: ["React", "TypeScript", "Animation"],
      github: "https://github.com/amir",
      linkedin: "https://linkedin.com/in/amir",
      twitter: "https://twitter.com/amir",
      email: "amir@techstudio.com",
    },
    {
      id: 8,
      name: "جواد حیدری",
      role: "برنامه نویس فلاتر",
      bio: "متخصص در توسعه اپلیکیشن‌های موبایل با فلاتر. تمرکز بر ایجاد تجربیات کاربری روان و جذاب در دستگاه‌های موبایل.",
      image: "/technical/javad.jpg",
      skills: ["Node.js", "Python", "Microservices"],
      github: "https://github.com/nazanin",
      linkedin: "https://linkedin.com/in/nazanin",
      twitter: "https://twitter.com/nazanin",
      email: "nazanin@techstudio.com",
    },
    {
      id: 9,
      name: "آنیتا آخوندزاده",
      role: "برنامه نویس کلاینت و سئو",
      bio: "تخصص در توسعه سمت کلاینت و بهینه‌سازی موتورهای جستجو (SEO). ترکیبی از مهارت‌های فنی و بازاریابی برای افزایش دید و کارایی وب‌سایت.",
      image: "/technical/akhoondzade.jpg",
      skills: ["Security", "Penetration Testing", "Cryptography"],
      github: "https://github.com/mj",
      linkedin: "https://linkedin.com/in/mj",
      twitter: "https://twitter.com/mj",
      email: "mj@techstudio.com",
    },
    {
      id: 10,
      name: "لیلا احمدی",
      role: "تحلیلگر داده",
      bio: "تبدیل داده‌های خام به بینش‌های عملی. تسلط بر ابزارهای تحلیل داده و مصورسازی.",
      image: "/team/leila.jpg",
      skills: ["Data Analysis", "SQL", "Tableau"],
      github: "https://github.com/leila",
      linkedin: "https://linkedin.com/in/leila",
      twitter: "https://twitter.com/leila",
      email: "leila@techstudio.com",
    },
  ];

  const processSteps = [
    {
      step: "۱",
      title: "کشف و تحقیق",
      description: "درک عمیق نیازهای کاربران و تحلیل بازار هدف",
      icon: Target,
      color: "from-blue-500 to-blue-600",
    },
    {
      step: "۲",
      title: "طراحی و نمونه‌سازی",
      description: "ایجاد وایرفریم، طراحی UI/UX و نمونه‌سازی تعاملی",
      icon: Zap,
      color: "from-purple-500 to-purple-600",
    },
    {
      step: "۳",
      title: "توسعه و تست",
      description: "توسعه محصول با کیفیت بالا و تست‌های گسترده",
      icon: Rocket,
      color: "from-green-500 to-green-600",
    },
    {
      step: "۴",
      title: "لانچ و پشتیبانی",
      description: "راه‌اندازی محصول و پشتیبانی مستمر",
      icon: Users,
      color: "from-orange-500 to-orange-600",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-purple-50 py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <Button variant="ghost" size="sm" asChild className="mb-4">
              <Link href="/" className="flex items-center gap-2">
                <ArrowLeft className="h-4 w-4" />
                بازگشت به خانه
              </Link>
            </Button>

            <Badge variant="secondary" className="text-sm">
              تیم متخصص TechStudio
            </Badge>

            <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
              درباره ما
              <span className="bg-gradient-to-l from-blue-600 to-purple-600 bg-clip-text text-transparent block">
                تیم پشت موفقیت‌ها
              </span>
            </h1>

            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              ما گروهی از متخصصان پرشور هستیم که با ترکیب تکنولوژی و خلاقیت،
              محصولات دیجیتالی خلق می‌کنیم که زندگی مردم را متحول می‌سازد.
            </p>

            {/* Company Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-8">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">۵۰+</div>
                <div className="text-sm text-muted-foreground">پروژه موفق</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">۱۰+</div>
                <div className="text-sm text-muted-foreground">سال تجربه</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">۹۸%</div>
                <div className="text-sm text-muted-foreground">رضایت مشتری</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-600">۱۰</div>
                <div className="text-sm text-muted-foreground">متخصص</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <div className="space-y-4">
                  <Badge variant="outline" className="text-sm">
                    داستان ما
                  </Badge>
                  <h2 className="text-3xl lg:text-4xl font-bold">
                    از یک ایده ساده تا یک تیم متخصص
                  </h2>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    TechStudio در سال ۱۴۰۰ با یک مأموریت ساده آغاز به کار کرد:
                    ساخت محصولات دیجیتالی که واقعاً برای مردم مفید باشند. ما
                    معتقدیم که تکنولوژی باید زندگی را ساده‌تر کند، نه پیچیده‌تر.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    در طول این سال‌ها، با بیش از ۵۰ استارتاپ و کسب‌وکار همکاری
                    کرده‌ایم و در مسیر رشدشان همراه آن‌ها بوده‌ایم. تجربه‌ای که
                    امروز داریم، حاصل چالش‌ها و موفقیت‌های این مسیر است.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-6 pt-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-2 rounded-full bg-green-500" />
                      <span className="font-semibold">تمرکز بر کاربر</span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      کاربران در مرکز هر تصمیم طراحی و توسعه قرار دارند
                    </p>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-2 rounded-full bg-blue-500" />
                      <span className="font-semibold">کیفیت بالا</span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      استانداردهای کیفیت در هر خط کد رعایت می‌شود
                    </p>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-2 rounded-full bg-purple-500" />
                      <span className="font-semibold">شفافیت</span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      ارتباط شفاف و صادقانه با همه مشتریان
                    </p>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-2 rounded-full bg-orange-500" />
                      <span className="font-semibold">یادگیری مستمر</span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      همیشه در حال یادگیری و بهبود فرآیندها هستیم
                    </p>
                  </div>
                </div>
              </div>

              <div className="relative">
                <div className="aspect-square rounded-2xl bg-gradient-to-br from-blue-100 to-purple-100 p-8">
                  <div className="w-full h-full rounded-xl bg-white shadow-2xl flex items-center justify-center">
                    <div className="text-center space-y-4">
                      <div className="h-16 w-16 rounded-full bg-gradient-to-br from-blue-600 to-purple-600 mx-auto flex items-center justify-center">
                        <Heart className="h-8 w-8 text-white" />
                      </div>
                      <div className="space-y-2">
                        <h3 className="font-semibold">ماموریت ما</h3>
                        <p className="text-sm text-muted-foreground">
                          ساخت محصولات مفید با تکنولوژی‌های روز
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center space-y-4 mb-16">
              <Badge variant="secondary" className="text-sm">
                روش کاری ما
              </Badge>
              <h2 className="text-3xl lg:text-4xl font-bold">
                فرآیند کاری حرفه‌ای
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                از ایده اولیه تا محصول نهایی، هر مرحله با دقت و تخصص پیش می‌رود
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {processSteps.map((step, index) => (
                <div key={step.step} className="relative group">
                  {/* Connecting Lines - Improved */}
                  {index < processSteps.length - 1 && (
                    <>
                      <div className="hidden lg:block absolute top-8 -right-4 w-8 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500 transform -translate-y-1/2 z-0" />
                      <div className="hidden lg:block absolute top-8 -right-4 w-3 h-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 transform -translate-y-1/2 z-10 animate-pulse" />
                    </>
                  )}

                  <Card className="text-center h-full flex flex-col justify-between hover:shadow-2xl transition-all duration-500 group-hover:scale-105 group-hover:-translate-y-2 border-0 bg-gradient-to-br from-white to-gray-50/50 backdrop-blur-sm">
                    <CardHeader className="pb-4">
                      {/* Step Number */}
                      <div className="absolute -top-3 -right-3">
                        <div className="h-8 w-8 rounded-full bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center">
                          <span className="text-white text-sm font-bold">
                            {step.step}
                          </span>
                        </div>
                      </div>

                      {/* Animated Icon */}
                      <div
                        className={`h-20 w-20 rounded-2xl bg-gradient-to-br ${step.color} mx-auto flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-lg`}
                      >
                        <step.icon className="h-10 w-10 text-white" />
                      </div>

                      <CardTitle className="text-xl font-bold bg-gradient-to-br from-blue-600 to-purple-600 bg-clip-text text-transparent">
                        {step.title}
                      </CardTitle>
                    </CardHeader>

                    <CardContent className="flex-1 flex items-center justify-center pb-6">
                      <CardDescription className="text-base leading-relaxed text-muted-foreground">
                        {step.description}
                      </CardDescription>
                    </CardContent>

                    {/* Animated Bottom Border */}
                    <div className="h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 rounded-full" />
                  </Card>
                </div>
              ))}
            </div>

            {/* Process Flow Visualization */}
            <div className="mt-16 text-center">
              <div className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-background border shadow-sm">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                  فرآیند کامل توسعه محصول
                  <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center space-y-4 mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold">
                با تیم ما آشنا شوید
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                متخصصان بااستعدادی که هر روز برای خلق محصولات فوق‌العاده تلاش
                می‌کنند
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
              {teamMembers.map((member) => (
                <Card
                  key={member.id}
                  className="group relative overflow-hidden hover:shadow-xl transition-all duration-500"
                >
                  {/* Hover Overlay with Social Links */}
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-600/90 to-purple-600/90 opacity-0 group-hover:opacity-100 transition-all duration-500 z-10 flex items-center justify-center">
                    <div className="text-center space-y-4 text-white">
                      <div className="space-y-2">
                        <h3 className="font-bold text-lg">{member.name}</h3>
                        <p className="text-white/80 text-sm">{member.role}</p>
                      </div>
                      <div className="flex justify-center gap-3">
                        <Button
                          size="icon"
                          variant="secondary"
                          className="h-10 w-10 rounded-full hover:scale-110 transition-transform"
                          asChild
                        >
                          <a
                            href={member.github}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <Github className="h-4 w-4" />
                          </a>
                        </Button>
                        <Button
                          size="icon"
                          variant="secondary"
                          className="h-10 w-10 rounded-full hover:scale-110 transition-transform"
                          asChild
                        >
                          <a
                            href={member.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <Linkedin className="h-4 w-4" />
                          </a>
                        </Button>
                        <Button
                          size="icon"
                          variant="secondary"
                          className="h-10 w-10 rounded-full hover:scale-110 transition-transform"
                          asChild
                        >
                          <a
                            href={member.twitter}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <Twitter className="h-4 w-4" />
                          </a>
                        </Button>
                        <Button
                          size="icon"
                          variant="secondary"
                          className="h-10 w-10 rounded-full hover:scale-110 transition-transform"
                          asChild
                        >
                          <a href={`mailto:${member.email}`}>
                            <Mail className="h-4 w-4" />
                          </a>
                        </Button>
                      </div>
                    </div>
                  </div>

                  {/* Main Card Content */}
                  <CardHeader className="pb-4">
                    <div className="flex flex-col items-center text-center space-y-4">
                      <Avatar className="h-20 w-20 border-4 border-background group-hover:scale-110 transition-transform duration-500">
                        <AvatarImage src={member.image} />
                        <AvatarFallback className="text-lg">
                          {member.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div className="space-y-2">
                        <CardTitle className="text-lg">{member.name}</CardTitle>
                        <CardDescription>{member.role}</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <p className="text-sm text-muted-foreground text-center line-clamp-3 mb-4">
                      {member.bio}
                    </p>
                    <div className="flex flex-wrap gap-1 justify-center">
                      {member.skills.map((skill) => (
                        <Badge
                          key={skill}
                          variant="outline"
                          className="text-xs"
                        >
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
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
        {/* Background Animation */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-20 -right-20 w-60 h-60 bg-white/10 rounded-full mix-blend-soft-light filter blur-xl opacity-70 animate-blob"></div>
          <div className="absolute -bottom-20 -left-20 w-60 h-60 bg-white/5 rounded-full mix-blend-soft-light filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
          <div className="absolute top-1/2 left-1/2 w-40 h-40 bg-white/8 rounded-full mix-blend-soft-light filter blur-xl opacity-60 animate-blob animation-delay-4000"></div>

          {/* Animated Particles */}
          <div
            className="absolute top-10 left-1/4 w-2 h-2 bg-white/30 rounded-full animate-ping"
            aria-hidden="true"
          ></div>
          <div
            className="absolute bottom-10 right-1/4 w-1.5 h-1.5 bg-white/20 rounded-full animate-ping animation-delay-1000"
            aria-hidden="true"
          ></div>
          <div
            className="absolute top-1/3 right-1/3 w-1 h-1 bg-white/25 rounded-full animate-ping animation-delay-1500"
            aria-hidden="true"
          ></div>
        </div>

        {/* Top Gradient Line */}
        <div
          className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-white/40 to-transparent"
          aria-hidden="true"
        ></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <AnimatedCard>
              <motion.header
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <h2 id="cta-title" className="text-3xl lg:text-4xl font-black">
                  آماده همکاری با ما هستید؟
                </h2>
              </motion.header>
            </AnimatedCard>

            <AnimatedCard delay={0.1}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <p className="text-xl text-blue-100/90 leading-relaxed backdrop-blur-sm bg-white/5 rounded-2xl p-6">
                  بیایید با هم محصول بعدی فوق‌العاده‌تان را خلق کنید
                </p>
              </motion.div>
            </AnimatedCard>

            <AnimatedCard delay={0.2}>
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
                    className="absolute inset-0 bg-white/20 rounded-xl blur group-hover:blur-lg transition duration-1000 group-hover:duration-200"
                    aria-hidden="true"
                  ></div>
                  <Button
                    size="lg"
                    variant="secondary"
                    asChild
                    className="h-14 px-8 text-lg font-semibold gap-3 relative z-10 group"
                  >
                    <Link href="/contact">
                      <Users className="h-5 w-5 transition-transform group-hover:scale-110" />
                      شروع پروژه جدید
                    </Link>
                  </Button>
                </motion.div>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="relative"
                >
                  <div
                    className="absolute inset-0 bg-white/20 rounded-xl blur group-hover:blur-lg transition duration-1000 group-hover:duration-200"
                    aria-hidden="true"
                  ></div>
                  <Button
                    size="lg"
                    variant="outline"
                    asChild
                    className="h-14 px-8 text-lg font-semibold gap-3 bg-white text-blue-600 hover:bg-gray-100 relative z-10 group"
                  >
                    <a
                      href="https://t.me/Mr_Founder1"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageCircle className="h-5 w-5 transition-transform group-hover:scale-110" />
                      گفتگو در تلگرام
                    </a>
                  </Button>
                </motion.div>
              </motion.div>
            </AnimatedCard>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-12"
              role="list"
              aria-label="مزایای همکاری با ما"
            >
              {[
                {
                  text: "مشاوره رایگان",
                  icon: "🎯",
                  color: "from-blue-500 to-cyan-500",
                },
                {
                  text: "تحلیل تخصصی",
                  icon: "🔍",
                  color: "from-purple-500 to-pink-500",
                },
                {
                  text: "پشتیبانی کامل",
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

        {/* Bottom Gradient Line */}
        <div
          className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-white/30 to-transparent"
          aria-hidden="true"
        ></div>
      </section>
    </div>
  );
}
