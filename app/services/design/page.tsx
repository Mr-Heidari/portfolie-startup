'use client'

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { motion } from "motion/react";
import Link from "next/link";
import { Palette, ArrowLeft, CheckCircle, Smartphone, Layout, Users, Zap, Rocket, Brush, Eye } from "lucide-react";
import { useInView } from "react-intersection-observer";
import { ReactNode } from "react";
import Head from "next/head";

// کامپوننت انیمیشنی مشابه صفحه home
const AnimatedSection = ({ children, delay = 0 }: { children: ReactNode; delay?: number }) => {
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

export default function DesignPage() {
  const services = [
    {
      icon: Layout,
      title: "طراحی رابط کاربری (UI)",
      description: "طراحی بصری و جذاب برای محصول شما",
      features: ["طراحی مدرن و مینیمال", "رعایت اصول طراحی", "رنگ‌بندی حرفه‌ای", "تایپوگرافی اصولی"]
    },
    {
      icon: Users,
      title: "طراحی تجربه کاربری (UX)",
      description: "بهینه‌سازی مسیر کاربر و افزایش رضایت",
      features: ["تحلیل کاربران", "طراحی وایرفریم", "تست کاربری", "تحلیل رفتار کاربر"]
    },
    {
      icon: Smartphone,
      title: "طراحی ریسپانسیو", 
      description: "نمایش عالی در تمام دستگاه‌ها",
      features: ["سازگاری با موبایل", "بهینه‌سازی تبلت", "تجربه یکپارچه", "Adaptive Design"]
    },
    {
      icon: Zap,
      title: "پروتوتایپ تعاملی",
      description: "شبیه‌سازی محصول قبل از توسعه",
      features: ["پروتوتایپ قابل کلیک", "شبیه‌سازی واقعی", "بازخورد سریع", "تست قابلیت استفاده"]
    }
  ];

  const designProcess = [
    {
      step: "۱",
      title: "تحلیل و تحقیق",
      description: "درک نیازهای کاربران و کسب‌وکار",
      icon: Eye
    },
    {
      step: "۲",
      title: "طراحی وایرفریم",
      description: "طرح‌بندی ساختار و جریان کاربری",
      icon: Layout
    },
    {
      step: "۳",
      title: "طراحی بصری",
      description: "پیاده‌سازی رابط کاربری زیبا و کاربرپسند",
      icon: Brush
    },
    {
      step: "۴",
      title: "تست و تحویل",
      description: "آزمایش نهایی و ارائه فایل‌های طراحی",
      icon: CheckCircle
    }
  ];

  const stats = [
    { number: "200+", label: "پروژه طراحی" },
    { number: "98%", label: "رضایت مشتری" },
    { number: "40%", label: "افزایش تعامل" },
    { number: "24h", label: "تحویل سریع" }
  ];

  return (
    <>
      <Head>
        <title>طراحی UI/UX حرفه‌ای | طراحی رابط کاربری و تجربه کاربری | TechStudio</title>
        <meta name="description" content="طراحی حرفه‌ای UI/UX با 200+ پروژه موفق - افزایش 40% تعامل کاربران، طراحی ریسپانسیو، پروتوتایپ تعاملی. مشاوره رایگان طراحی" />
        <meta name="keywords" content="طراحی UI/UX, طراحی رابط کاربری, طراحی تجربه کاربری, طراحی سایت, طراحی اپلیکیشن, طراحی ریسپانسیو, پروتوتایپ" />
        
        {/* Open Graph */}
        <meta property="og:title" content="طراحی UI/UX حرفه‌ای | TechStudio" />
        <meta property="og:description" content="طراحی رابط کاربری و تجربه کاربری حرفه‌ای برای محصولات دیجیتال" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="/design-og-image.jpg" />
        
        {/* Canonical URL */}
        <link rel="canonical" href="https://yourdomain.com/services/design" />
      </Head>

      <main className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-indigo-50 pt-24 pb-16 relative overflow-hidden">
        {/* Background Animation - تم بنفش و صورتی متناسب با طراحی */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
          <div className="absolute -top-40 -right-32 w-80 h-80 bg-purple-200/30 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
          <div className="absolute -bottom-40 -left-32 w-80 h-80 bg-pink-200/30 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
          <div className="absolute top-40 left-1/3 w-72 h-72 bg-indigo-200/25 rounded-full mix-blend-multiply filter blur-xl opacity-60 animate-blob animation-delay-4000"></div>
          <div className="absolute bottom-20 right-1/4 w-60 h-60 bg-purple-300/20 rounded-full mix-blend-multiply filter blur-xl opacity-50 animate-blob animation-delay-6000"></div>
          
          {/* نقاط خلاقانه برای طراحی */}
          <div className="absolute top-1/4 left-1/4 w-1 h-1 bg-purple-400/40 rounded-full">
            <div className="w-full h-full bg-purple-500/30 rounded-full animate-ping"></div>
          </div>
          <div className="absolute bottom-1/3 right-1/3 w-2 h-2 bg-pink-400/40 rounded-full">
            <div className="w-full h-full bg-pink-500/30 rounded-full animate-ping animation-delay-1000"></div>
          </div>
          <div className="absolute top-1/2 right-1/4 w-1.5 h-1.5 bg-indigo-400/40 rounded-full">
            <div className="w-full h-full bg-indigo-500/30 rounded-full animate-ping animation-delay-1500"></div>
          </div>
          
          {/* اشکال هندسی برای طراحی */}
          <div className="absolute top-0 left-0 w-full h-full opacity-10" aria-hidden="true">
            <div className="absolute top-20 left-20 w-4 h-4 bg-purple-400 rounded-full animate-pulse"></div>
            <div className="absolute top-40 right-40 w-3 h-3 bg-pink-400 rounded-full animate-pulse animation-delay-500"></div>
            <div className="absolute bottom-20 left-40 w-2 h-2 bg-indigo-400 rounded-full animate-pulse animation-delay-1000"></div>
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
            <Button variant="ghost" size="sm" asChild className="mb-8 group backdrop-blur-sm bg-white/50">
              <Link href="/" className="flex items-center gap-2 transition-all duration-300 hover:gap-3">
                <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
                بازگشت به خانه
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
                <Badge variant="secondary" className="text-sm px-4 py-1 mb-6 rounded-full bg-gradient-to-r from-purple-100 to-pink-100 text-purple-700 backdrop-blur-sm border-0">
                  خدمت تخصصی
                </Badge>
                
                <div className="flex flex-col items-center justify-center gap-6 mb-8">
                  <motion.div 
                    className="h-20 w-20 rounded-2xl bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center shadow-lg"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ duration: 0.3 }}
                    aria-hidden="true"
                  >
                    <Palette className="h-10 w-10 text-white" />
                  </motion.div>
                  <h1 className="text-4xl md:text-6xl font-black text-foreground">
                    <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-indigo-600 bg-clip-text text-transparent">
                      طراحی UI/UX
                    </span>
                  </h1>
                </div>
              </motion.div>
              
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed backdrop-blur-sm bg-white/30 rounded-2xl p-6">
                طراحی حرفه‌ای رابط کاربری و تجربه کاربری که باعث افزایش تعامل و رضایت 
                کاربران از محصول شما می‌شود.
              </p>
            </header>
          </AnimatedSection>

          {/* Stats Section */}
          <section className="max-w-4xl mx-auto mb-20" aria-labelledby="stats-title">
            <AnimatedSection delay={0.1}>
              <h2 id="stats-title" className="sr-only">
                آمار و ارقام طراحی
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6" role="list" aria-label="آمار طراحی">
                {stats.map((stat, index) => (
                  <motion.article
                    key={index}
                    whileHover={{ scale: 1.01, y: -1 }}
                    className="text-center p-6 rounded-2xl bg-white/80 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300 relative overflow-hidden"
                    role="listitem"
                  >
                    {/* Background effect for stats */}
                    <div className={`absolute top-0 right-0 w-8 h-8 bg-purple-200/30 rounded-full -translate-y-2 translate-x-2 animate-pulse`} aria-hidden="true"></div>
                    <div className="text-2xl md:text-3xl font-black text-purple-600 mb-2 relative z-10">
                      {stat.number}
                    </div>
                    <div className="text-sm text-muted-foreground font-medium relative z-10">
                      {stat.label}
                    </div>
                  </motion.article>
                ))}
              </div>
            </AnimatedSection>
          </section>

          {/* Services Grid */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20 max-w-6xl mx-auto" aria-labelledby="services-title">
            {services.map((service, index) => (
              <AnimatedSection key={service.title} delay={0.2 + index * 0.1}>
                <motion.article
                  whileHover={{ 
                    scale: 1.02,
                    y: -5
                  }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                >
                  <Card className="h-full border-0 shadow-2xl hover:shadow-3xl transition-all duration-500 group backdrop-blur-sm bg-white/80 cursor-pointer relative overflow-hidden">
                    {/* Background effect for service cards */}
                    <div className="absolute top-0 right-0 w-12 h-12 bg-purple-100/30 rounded-full -translate-y-4 translate-x-4 group-hover:scale-150 transition-transform duration-500" aria-hidden="true"></div>
                    <div className="absolute bottom-0 left-0 w-10 h-10 bg-pink-100/20 rounded-full translate-y-4 -translate-x-4 group-hover:scale-150 transition-transform duration-500 animation-delay-200" aria-hidden="true"></div>
                    
                    <CardContent className="p-8 relative z-10">
                      <div className="flex items-start gap-6">
                        <motion.div 
                          className="h-16 w-16 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center shadow-lg"
                          whileHover={{ scale: 1.1, rotate: 5 }}
                          transition={{ duration: 0.3 }}
                          aria-hidden="true"
                        >
                          <service.icon className="h-8 w-8 text-white" />
                        </motion.div>
                        <div className="flex-1">
                          <h3 className="font-bold text-xl mb-3 text-foreground group-hover:text-purple-600 transition-colors duration-300">
                            {service.title}
                          </h3>
                          <p className="text-muted-foreground mb-4 leading-relaxed group-hover:text-foreground transition-colors duration-300">
                            {service.description}
                          </p>
                          <div className="space-y-2" role="list" aria-label={`ویژگی‌های ${service.title}`}>
                            {service.features.map((feature, idx) => (
                              <motion.div 
                                key={idx} 
                                className="flex items-center gap-2 text-sm text-purple-600 group-hover:translate-x-1 transition-transform duration-300"
                                whileHover={{ x: 5 }}
                                role="listitem"
                              >
                                <CheckCircle className="h-4 w-4" aria-hidden="true" />
                                <span>{feature}</span>
                              </motion.div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.article>
              </AnimatedSection>
            ))}
          </section>

          {/* Design Process Section */}
          <section className="max-w-6xl mx-auto mb-20" aria-labelledby="process-title">
            <AnimatedSection delay={0.4}>
              <header className="text-center mb-12">
                <h2 id="process-title" className="text-3xl md:text-4xl font-black mb-6">
                  <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                    فرآیند طراحی ما
                  </span>
                </h2>
                <p className="text-xl text-muted-foreground max-w-2xl mx-auto backdrop-blur-sm bg-white/30 rounded-2xl p-4">
                  از ایده تا طراحی نهایی در ۴ مرحله ساختاریافته
                </p>
              </header>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" role="list" aria-label="مراحل فرآیند طراحی">
                {designProcess.map((step, index) => (
                  <motion.article
                    key={step.step}
                    whileHover={{ scale: 1.05, y: -5 }}
                    transition={{ duration: 0.3 }}
                    role="listitem"
                  >
                    <Card className="h-full border-0 shadow-2xl hover:shadow-3xl transition-all duration-500 text-center backdrop-blur-sm bg-white/80 relative overflow-hidden">
                      {/* Connecting lines for process flow */}
                      {index < designProcess.length - 1 && (
                        <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-0.5 bg-gradient-to-r from-purple-200 to-pink-200 z-0" aria-hidden="true"></div>
                      )}
                      
                      <CardContent className="p-8 relative z-10">
                        <motion.div 
                          className="h-16 w-16 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center mx-auto mb-4 shadow-lg"
                          whileHover={{ scale: 1.1 }}
                          transition={{ duration: 0.3 }}
                          aria-hidden="true"
                        >
                          <step.icon className="h-8 w-8 text-white" />
                        </motion.div>
                        <div className="h-8 w-8 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 text-white flex items-center justify-center text-sm font-black mx-auto mb-4 shadow-lg" aria-hidden="true">
                          {step.step}
                        </div>
                        <h3 className="font-bold text-lg mb-3 text-foreground">{step.title}</h3>
                        <p className="text-muted-foreground text-sm leading-relaxed">{step.description}</p>
                      </CardContent>
                    </Card>
                  </motion.article>
                ))}
              </div>
            </AnimatedSection>
          </section>

          {/* CTA Section */}
          <section className="text-center max-w-4xl mx-auto" aria-labelledby="cta-title">
            <AnimatedSection delay={0.5}>
              <Card className="border-0 shadow-2xl bg-gradient-to-r from-purple-600 via-pink-600 to-indigo-600 text-white overflow-hidden relative">
                {/* Animated background elements */}
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-white/30 to-transparent" aria-hidden="true"></div>
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16 animate-pulse" aria-hidden="true"></div>
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/5 rounded-full translate-y-12 -translate-x-12 animate-pulse animation-delay-2000" aria-hidden="true"></div>
                
                <CardContent className="p-12 relative z-10">
                  <motion.header
                    initial={{ scale: 0.9 }}
                    whileInView={{ scale: 1 }}
                    transition={{ duration: 0.5 }}
                    className="mb-6"
                  >
                    <h2 id="cta-title" className="text-3xl md:text-4xl font-black mb-6">
                      طراحی اختصاصی برای محصول شما
                    </h2>
                    <p className="text-purple-100 text-xl mb-8 leading-relaxed backdrop-blur-sm bg-white/10 rounded-2xl p-6">
                      برای دریافت مشاوره رایگان و شروع پروژه طراحی خود با ما تماس بگیرید.
                    </p>
                  </motion.header>

                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <motion.div 
                      whileHover={{ scale: 1.05 }} 
                      whileTap={{ scale: 0.95 }}
                      className="relative"
                    >
                      <div className="absolute inset-0 bg-white/20 rounded-lg blur group-hover:blur-lg transition duration-1000 group-hover:duration-200" aria-hidden="true"></div>
                      <Button size="lg" variant="secondary" asChild className="h-14 px-8 text-lg font-semibold gap-3 relative z-10">
                        <Link href="/contact">
                          <Rocket className="h-5 w-5" />
                          درخواست مشاوره طراحی
                        </Link>
                      </Button>
                    </motion.div>
                    <motion.div 
                      whileHover={{ scale: 1.05 }} 
                      whileTap={{ scale: 0.95 }}
                      className="relative"
                    >
                      <div className="absolute inset-0 bg-white/20 rounded-lg blur group-hover:blur-lg transition duration-1000 group-hover:duration-200" aria-hidden="true"></div>
                      <Button size="lg" className="bg-white text-purple-600 hover:bg-gray-100 h-14 px-8 text-lg font-semibold gap-3 shadow-lg relative z-10" asChild>
                        <Link href="/portfolio">
                          <Palette className="h-5 w-5" />
                          مشاهده نمونه طراحی‌ها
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
                    aria-label="مزایای مشاوره طراحی"
                  >
                    {[
                      { text: "مشاوره رایگان طراحی", icon: "🎨" },
                      { text: "تحلیل رقبا و بازار", icon: "🔍" },
                      { text: "پشتیبانی پس از تحویل", icon: "🌟" }
                    ].map((item, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-center gap-3 p-4 bg-white/10 rounded-xl backdrop-blur-sm hover:bg-white/20 transition-all duration-300"
                        role="listitem"
                      >
                        <span className="text-lg" aria-hidden="true">{item.icon}</span>
                        <span className="text-purple-100">{item.text}</span>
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