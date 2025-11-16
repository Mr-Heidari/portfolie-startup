'use client'

import { Card, CardContent, CardDescription, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { motion } from "motion/react";
import Link from "next/link";
import { Rocket, ArrowLeft, CheckCircle, Clock, DollarSign, Users, Target, Zap, Play } from "lucide-react";
import { useInView } from "react-intersection-observer";
import { ReactNode } from "react";
import Head from "next/head";

export default function MVPPage() {
  const features = [
    {
      icon: Clock,
      title: "تحویل سریع",
      description: "تحویل MVP در 4-8 هفته با کیفیت عالی",
      benefits: ["توسعه شتاب‌زده", "راه‌اندازی سریع", "صرفه‌جویی زمانی"]
    },
    {
      icon: DollarSign, 
      title: "صرفه‌جویی هزینه",
      description: "کاهش 90% هزینه‌های توسعه با MVP",
      benefits: ["هزینه بهینه", "بازگشت سرمایه سریع", "مدل اقتصادی مقرون‌به‌صرفه"]
    },
    {
      icon: Users,
      title: "اعتبارسنجی بازار",
      description: "تست ایده با کاربران واقعی قبل از سرمایه‌گذاری کلان",
      benefits: ["بازخورد واقعی", "اعتبارسنجی ایده", "کاهش ریسک بازار"]
    },
    {
      icon: Target,
      title: "تمرکز روی اصلی‌ها",
      description: "توسعه فقط ویژگی‌های ضروری و ارزش‌آفرین",
      benefits: ["تمرکز استراتژیک", "ارزش‌افزایی مستقیم", "کاربرمحوری"]
    }
  ];

  const processSteps = [
    {
      step: "۱",
      title: "تحلیل ایده و بازار",
      description: "بررسی ایده و شناسایی ویژگی‌های اصلی محصول",
      icon: Zap
    },
    {
      step: "۲", 
      title: "طراحی MVP",
      description: "تعیین حداقل ویژگی‌های قابل ارائه به بازار",
      icon: Target
    },
    {
      step: "۳",
      title: "توسعه و پیاده‌سازی", 
      description: "توسعه سریع با تمرکز بر عملکرد اصلی",
      icon: Rocket
    },
    {
      step: "۴",
      title: "تست و انتشار",
      description: "آزمایش با کاربران واقعی و جمع‌آوری بازخورد",
      icon: Users
    }
  ];

  const stats = [
    { number: "4-8", label: "هفته تحویل" },
    { number: "90%", label: "صرفه‌جویی هزینه" },
    { number: "50+", label: "MVP موفق" },
    { number: "85%", label: "رضایت مشتریان" }
  ];

  return (
    <>
      <Head>
        <title>توسعه MVP | حداقل محصول قابل ارائه در 4-8 هفته | TechStudio</title>
        <meta name="description" content="توسعه MVP حرفه‌ای با 90% صرفه‌جویی هزینه - تحویل در 4-8 هفته، اعتبارسنجی بازار، تست ایده با کاربران واقعی. مشاوره رایگان توسعه MVP" />
        <meta name="keywords" content="توسعه MVP, حداقل محصول قابل ارائه, ساخت MVP, راه‌اندازی استارتاپ, اعتبارسنجی ایده, توسعه سریع نرم‌افزار" />
        
        {/* Open Graph */}
        <meta property="og:title" content="توسعه MVP | TechStudio - تحویل در 4-8 هفته" />
        <meta property="og:description" content="توسعه MVP حرفه‌ای با 90% صرفه‌جویی هزینه و تحویل سریع" />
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
              "name": "توسعه MVP",
              "description": "توسعه MVP حرفه‌ای با 90% صرفه‌جویی هزینه - تحویل در 4-8 هفته",
              "provider": {
                "@type": "Organization",
                "name": "TechStudio"
              },
              "areaServed": "Iran",
              "serviceType": "Software Development"
            })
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
              <Button variant="ghost" size="sm" asChild className="mb-8 group backdrop-blur-sm bg-white/50">
                <Link href="/" className="flex items-center gap-2 transition-all duration-300 hover:gap-3" aria-label="بازگشت به صفحه اصلی">
                  <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
                  بازگشت به خانه
                </Link>
              </Button>
            </motion.div>
          </header>

          <main role="main">
            {/* Hero Section */}
            <AnimatedSection>
              <section aria-labelledby="hero-title" className="text-center mb-20">
                <motion.div
                  initial={{ scale: 0.9 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="mb-8"
                >
                  <Badge variant="secondary" className="text-sm px-4 py-1 mb-6 rounded-full bg-gradient-to-r from-blue-100 to-cyan-100 text-blue-700 backdrop-blur-sm border-0">
                    خدمت تخصصی
                  </Badge>
                  
                  <div className="flex flex-col items-center justify-center gap-6 mb-8">
                    <motion.div 
                      className="h-20 w-20 rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-600 flex items-center justify-center shadow-lg"
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ duration: 0.3 }}
                    >
                      <Rocket className="h-10 w-10 text-white" aria-hidden="true" />
                    </motion.div>
                    <h1 id="hero-title" className="text-4xl md:text-6xl font-black text-foreground">
                      <span className="bg-gradient-to-r from-blue-600 via-cyan-600 to-purple-600 bg-clip-text text-transparent">
                        توسعه MVP
                      </span>
                    </h1>
                  </div>
                </motion.div>
                
                <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed backdrop-blur-sm bg-white/30 rounded-2xl p-6">
                  <span className="font-bold text-blue-600">حداقل محصول قابل ارائه (MVP)</span> را در سریع‌ترین زمان 
                  و با کمترین هزینه توسعه دهید و ایده خود را در بازار واقعی آزمایش کنید.
                </p>
              </section>
            </AnimatedSection>

            {/* What is MVP Section */}
            <AnimatedSection delay={0.1}>
              <section aria-labelledby="what-is-mvp" className="max-w-4xl mx-auto mb-20">
                <Card className="border-0 shadow-2xl bg-gradient-to-br from-blue-600 via-cyan-600 to-purple-600 text-white overflow-hidden relative">
                  <CardContent className="p-8 relative z-10">
                    <div className="text-center">
                      <h2 id="what-is-mvp" className="text-2xl md:text-3xl font-black mb-6">
                        MVP چیست؟
                      </h2>
                      <div className="text-blue-100 text-lg leading-relaxed max-w-3xl mx-auto backdrop-blur-sm bg-white/10 rounded-2xl p-6">
                        MVP یا حداقل محصول قابل ارائه، نسخه‌ای از محصول جدید است که برای جمع‌آوری حداکثر اطلاعات 
                        معتبر از بازخوردهای مشتریان با کمترین تلاش توسعه می‌یابد. این رویکرد به شما کمک 
                        می‌کند قبل از سرمایه‌گذاری کلان، از پذیرش ایده خود در بازار مطمئن شوید.
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </section>
            </AnimatedSection>

            {/* Stats Section */}
            <AnimatedSection delay={0.2}>
              <section aria-labelledby="stats-title" className="max-w-4xl mx-auto mb-20">
                <h2 id="stats-title" className="sr-only">آمار و ارقام توسعه MVP</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  {stats.map((stat, index) => (
                    <motion.div
                      key={index}
                      whileHover={{ scale: 1.01, y: -1 }}
                      className="text-center p-6 rounded-2xl bg-white/80 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300 relative overflow-hidden"
                    >
                      <div className="text-2xl md:text-3xl font-black text-blue-600 mb-2">
                        {stat.number}
                      </div>
                      <div className="text-sm text-muted-foreground font-medium">
                        {stat.label}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </section>
            </AnimatedSection>

            {/* Features Grid */}
            <section aria-labelledby="features-title" className="mb-20">
              <h2 id="features-title" className="sr-only">مزایای توسعه MVP</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
                {features.map((feature, index) => (
                  <AnimatedSection key={feature.title} delay={0.3 + index * 0.1}>
                    <motion.div
                      whileHover={{ 
                        scale: 1.02,
                        y: -5
                      }}
                      transition={{ duration: 0.3, ease: "easeOut" }}
                    >
                      <Card className="h-full border-0 shadow-2xl hover:shadow-3xl transition-all duration-500 group backdrop-blur-sm bg-white/80 cursor-pointer relative overflow-hidden">
                        <CardContent className="p-8 relative z-10">
                          <div className="flex items-start gap-6">
                            <motion.div 
                              className="h-16 w-16 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center shadow-lg"
                              whileHover={{ scale: 1.1, rotate: 5 }}
                              transition={{ duration: 0.3 }}
                            >
                              <feature.icon className="h-8 w-8 text-white" aria-hidden="true" />
                            </motion.div>
                            <div className="flex-1">
                              <h3 className="font-bold text-xl mb-3 text-foreground group-hover:text-blue-600 transition-colors duration-300">
                                {feature.title}
                              </h3>
                              <p className="text-muted-foreground mb-4 leading-relaxed group-hover:text-foreground transition-colors duration-300">
                                {feature.description}
                              </p>
                              <div className="space-y-2">
                                {feature.benefits.map((benefit, idx) => (
                                  <motion.div 
                                    key={idx} 
                                    className="flex items-center gap-2 text-sm text-blue-600 group-hover:translate-x-1 transition-transform duration-300"
                                    whileHover={{ x: 5 }}
                                  >
                                    <CheckCircle className="h-4 w-4" aria-hidden="true" />
                                    <span>{benefit}</span>
                                  </motion.div>
                                ))}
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
              <section aria-labelledby="process-title" className="max-w-6xl mx-auto mb-20">
                <div className="text-center mb-12">
                  <h2 id="process-title" className="text-3xl md:text-4xl font-black mb-6">
                    <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                      فرآیند توسعه MVP
                    </span>
                  </h2>
                  <p className="text-xl text-muted-foreground max-w-2xl mx-auto backdrop-blur-sm bg-white/30 rounded-2xl p-4">
                    از ایده تا محصول در ۴ مرحله ساده و کارآمد
                  </p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {processSteps.map((step, index) => (
                    <motion.div
                      key={step.step}
                      whileHover={{ scale: 1.05, y: -5 }}
                      transition={{ duration: 0.3 }}
                    >
                      <Card className="h-full border-0 shadow-2xl hover:shadow-3xl transition-all duration-500 text-center backdrop-blur-sm bg-white/80 relative overflow-hidden">
                        <CardContent className="p-8 relative z-10">
                          <motion.div 
                            className="h-16 w-16 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center mx-auto mb-4 shadow-lg"
                            whileHover={{ scale: 1.02 }}
                            transition={{ duration: 0.3 }}
                          >
                            <step.icon className="h-8 w-8 text-white" aria-hidden="true" />
                          </motion.div>
                          <div className="h-8 w-8 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 text-white flex items-center justify-center text-sm font-black mx-auto mb-4 shadow-lg">
                            {step.step}
                          </div>
                          <h3 className="font-bold text-lg mb-3 text-foreground">{step.title}</h3>
                          <p className="text-muted-foreground text-sm leading-relaxed">{step.description}</p>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </section>
            </AnimatedSection>

            {/* CTA Section */}
            <AnimatedSection delay={0.5}>
              <section aria-labelledby="cta-title" className="text-center max-w-4xl mx-auto">
                <Card className="border-0 shadow-2xl bg-gradient-to-r from-blue-600 via-cyan-600 to-purple-600 text-white overflow-hidden relative">
                  <CardContent className="p-12 relative z-10">
                    <motion.div
                      initial={{ scale: 0.9 }}
                      whileInView={{ scale: 1 }}
                      transition={{ duration: 0.5 }}
                      className="mb-6"
                    >
                      <h2 id="cta-title" className="text-3xl md:text-4xl font-black mb-6">
                        آماده ساخت MVP خود هستید؟
                      </h2>
                      <p className="text-blue-100 text-xl mb-8 leading-relaxed backdrop-blur-sm bg-white/10 rounded-2xl p-6">
                        همین امروز با ما تماس بگیرید و از مشاوره رایگان توسعه MVP بهره‌مند شوید.
                      </p>
                    </motion.div>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                      <motion.div 
                        whileHover={{ scale: 1.05 }} 
                        whileTap={{ scale: 0.95 }}
                        className="relative"
                      >
                        <Button size="lg" variant="secondary" asChild className="h-14 px-8 text-lg font-semibold gap-3 relative z-10">
                          <Link href="/contact">
                            <Rocket className="h-5 w-5" aria-hidden="true" />
                            درخواست مشاوره رایگان
                          </Link>
                        </Button>
                      </motion.div>
                      <motion.div 
                        whileHover={{ scale: 1.05 }} 
                        whileTap={{ scale: 0.95 }}
                        className="relative"
                      >
                        <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 h-14 px-8 text-lg font-semibold gap-3 shadow-lg relative z-10" asChild>
                          <Link href="/portfolio">
                            <Play className="h-5 w-5" aria-hidden="true" />
                            مشاهده نمونه MVPها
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
                      {[
                        { text: "مشاوره رایگان ۳۰ دقیقه‌ای", icon: "✓" },
                        { text: "تحلیل تخصصی ایده", icon: "🔍" },
                        { text: "برآورد زمان و هزینه", icon: "💎" }
                      ].map((item, index) => (
                        <div
                          key={index}
                          className="flex items-center justify-center gap-3 p-4 bg-white/10 rounded-xl backdrop-blur-sm hover:bg-white/20 transition-all duration-300"
                        >
                          <span className="text-lg" aria-hidden="true">{item.icon}</span>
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
const AnimatedSection = ({ children, delay = 0 }: { children: ReactNode; delay?: number }) => {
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