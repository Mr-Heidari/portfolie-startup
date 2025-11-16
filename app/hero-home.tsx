"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Rocket,
  Play,
  ExternalLink,
  ChevronRight,
  ChevronLeft,
  Users,
  Target,
  Zap,
} from "lucide-react";
import Link from "next/link";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
    },
  },
};

// داده‌های نمونه برای اسلایدها
const slideData = [
  {
    id: 1,
    title: "طراحی و برنامه‌نویسی",
    description: "پیاده‌سازی رابط کاربری مدرن و تجربه کاربری عالی",
    image: "/images/development-process-1.jpg",
    color: "from-blue-600 to-purple-600",
    icon: Zap,
  },
  {
    id: 2,
    title: "تست و تضمین کیفیت",
    description: "بررسی کامل عملکرد و رفع خطاها",
    image: "/images/development-process-2.jpg",
    color: "from-green-600 to-blue-600",
    icon: Target,
  },
  {
    id: 3,
    title: "راه‌اندازی و استقرار",
    description: "پیاده‌سازی در محیط عملیاتی",
    image: "/images/development-process-3.jpg",
    color: "from-purple-600 to-pink-600",
    icon: Rocket,
  },
  {
    id: 4,
    title: "پشتیبانی و توسعه",
    description: "پشتیبانی مستمر و توسعه ویژگی‌های جدید",
    image: "/images/development-process-4.jpg",
    color: "from-orange-600 to-red-600",
    icon: Users,
  },
];

export function HeroSection() {
  const swiperRef = useRef<SwiperType | null>(null);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-blue-50 via-white to-purple-50 py-20">
      {/* Background Animation */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-32 w-80 h-80 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
        <div className="absolute -bottom-40 -left-32 w-80 h-80 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
        <div className="absolute top-40 left-1/2 w-80 h-80 bg-pink-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content Side */}
          <motion.div
            className="space-y-8 text-center lg:text-right"
            initial="hidden"
            animate="visible"
            variants={containerVariants}
          >
            <motion.div variants={itemVariants}>
              <Badge
                variant="secondary"
                className="px-4 py-2 text-sm font-semibold backdrop-blur-sm bg-white/70 border-0 shadow-sm"
              >
                <motion.div
                  whileHover={{ rotate: 45 }}
                  transition={{ duration: 0.3 }}
                >
                  <Rocket className="h-4 w-4 ml-2" />
                </motion.div>
                تخصص در توسعه محصولات استارتاپی
              </Badge>
            </motion.div>

            <div className="space-y-6">
              <motion.div variants={itemVariants}>
                <h1 className="text-4xl lg:text-6xl xl:text-7xl font-black leading-tight tracking-tight">
                  استارتاپ‌تان را
                  <motion.span
                    className="block bg-gradient-to-l from-blue-600 via-purple-600 to-blue-800 bg-clip-text text-transparent"
                    whileHover={{
                      backgroundPosition: "100% 50%",
                    }}
                    style={{
                      backgroundSize: "200% 200%",
                      backgroundPosition: "0% 50%",
                    }}
                    transition={{ duration: 0.8 }}
                  >
                    سریع‌تر راه‌اندازی کنید
                  </motion.span>
                </h1>
              </motion.div>

              <motion.div variants={itemVariants}>
                <p className="text-xl lg:text-2xl text-muted-foreground leading-relaxed font-light">
                  ما{" "}
                  <motion.span
                    className="font-bold text-blue-600"
                    whileHover={{ scale: 1.05 }}
                  >
                    MVP شما را در 4-8 هفته
                  </motion.span>{" "}
                  توسعه می‌دهیم و با پشتیبانی مداوم، مسیر رشد محصولتان را هموار
                  می‌کنیم.
                </p>
              </motion.div>
            </div>

            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
              variants={itemVariants}
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  size="lg"
                  className="px-8 py-4 text-lg font-semibold bg-gradient-to-r from-blue-600 to-purple-600 shadow-lg w-full sm:w-auto hover:shadow-xl transition-all duration-300 group"
                  asChild
                >
                  <Link href="/contact">
                    <motion.div
                      whileHover={{ scale: 1.2, rotate: 90 }}
                      transition={{ duration: 0.3 }}
                    >
                      <Play className="h-5 w-5 ml-2 transition-transform group-hover:scale-110" />
                    </motion.div>
                    درخواست دموی زنده
                  </Link>
                </Button>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  variant="outline"
                  size="lg"
                  className="px-8 py-4 text-lg font-semibold border-2 w-full sm:w-auto hover:bg-gray-50 transition-all duration-300 group"
                  asChild
                >
                  <Link href="/portfolio">
                    <motion.div
                      whileHover={{ scale: 1.2, x: 3 }}
                      transition={{ duration: 0.3 }}
                    >
                      <ExternalLink className="h-5 w-5 ml-2 transition-transform group-hover:scale-110" />
                    </motion.div>
                    مشاهده نمونه کارها
                  </Link>
                </Button>
              </motion.div>
            </motion.div>

            {/* Enhanced Stats with Hover Animations */}
            <motion.div
              className="grid grid-cols-3 gap-6 pt-8"
              variants={itemVariants}
            >
              {[
                {
                  number: "۵۰+",
                  label: "پروژه موفق",
                  color: "text-blue-600",
                  bgColor: "bg-blue-100",
                },
                {
                  number: "۴-۸",
                  label: "هفته تحویل MVP",
                  color: "text-purple-600",
                  bgColor: "bg-purple-100",
                },
                {
                  number: "۹۵%",
                  label: "رضایت مشتریان",
                  color: "text-green-600",
                  bgColor: "bg-green-100",
                },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  className="text-center group cursor-default"
                  whileHover={{
                    scale: 1.05,
                    y: -5,
                  }}
                  whileTap={{ scale: 0.95 }}
                >
                  <motion.div
                    className={`text-2xl font-black ${stat.color} p-3 rounded-2xl ${stat.bgColor} inline-block transition-all duration-300 group-hover:scale-110`}
                    whileHover={{
                      rotate: [0, -5, 5, 0],
                    }}
                    transition={{ duration: 0.5 }}
                  >
                    {stat.number}
                  </motion.div>
                  <motion.div
                    className="text-sm text-muted-foreground font-medium mt-2 transition-colors duration-300 group-hover:text-gray-700"
                  >
                    {stat.label}
                  </motion.div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Slider Side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            {/* Swiper Slider with Enhanced Animations */}
            <div className="relative aspect-square rounded-3xl overflow-hidden bg-gradient-to-br from-blue-50 to-purple-50 p-8">
              <Swiper
                modules={[Navigation, Pagination, Autoplay]}
                spaceBetween={0}
                slidesPerView={1}
                loop={true}
                autoplay={{
                  delay: 4000,
                  disableOnInteraction: false,
                }}
                pagination={{
                  clickable: true,
                  renderBullet: function (index, className) {
                    return `<span class="${className} bg-blue-600 opacity-50 w-2 h-2 mx-1 rounded-full transition-all duration-300"></span>`;
                  },
                }}
                onSwiper={(swiper) => {
                  swiperRef.current = swiper;
                }}
                className="w-full h-full rounded-2xl"
              >
                {slideData.map((slide, index) => {
                  const IconComponent = slide.icon;
                  return (
                    <SwiperSlide key={slide.id}>
                      <motion.div
                        className="relative w-full h-full rounded-2xl bg-white/80 backdrop-blur-sm shadow-xl flex flex-col items-center justify-center p-8 border border-white/20"
                        whileHover={{
                          scale: 1.02,
                          boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
                        }}
                        transition={{ duration: 0.3 }}
                      >
                        {/* Slide Icon with Animation */}
                        <motion.div
                          className="relative mb-6"
                          whileHover={{ y: -5 }}
                        >
                          <motion.div
                            className={`h-20 w-20 rounded-2xl bg-gradient-to-br ${slide.color} mx-auto flex items-center justify-center shadow-lg relative z-10 group`}
                            whileHover={{
                              scale: 1.1,
                              rotate: 5,
                            }}
                            transition={{ duration: 0.2 }}
                          >
                            <IconComponent className="h-10 w-10 text-white transition-transform group-hover:scale-110" />
                          </motion.div>

                          {/* Pulsing Effect */}
                          <motion.div
                            className="absolute inset-0 h-20 w-20 rounded-2xl bg-gradient-to-br from-blue-600 to-purple-600 opacity-30 mx-auto"
                            animate={{
                              scale: [1, 1.2, 1],
                              opacity: [0.3, 0.1, 0.3],
                            }}
                            transition={{
                              duration: 2,
                              repeat: Infinity,
                            }}
                          />
                        </motion.div>

                        {/* Slide Content */}
                        <motion.div
                          className="text-center space-y-4"
                          whileHover={{ scale: 1.05 }}
                        >
                          <motion.h3
                            className="font-bold text-2xl bg-gradient-to-br from-blue-600 to-purple-600 bg-clip-text text-transparent"
                            whileHover={{ backgroundPosition: "100% 50%" }}
                            style={{
                              backgroundSize: "200% 200%",
                              backgroundPosition: "0% 50%",
                            }}
                            transition={{ duration: 0.5 }}
                          >
                            {slide.title}
                          </motion.h3>
                          <motion.p
                            className="text-muted-foreground font-medium leading-relaxed transition-colors duration-300 hover:text-gray-600"
                          >
                            {slide.description}
                          </motion.p>

                          {/* Progress Steps */}
                          <div className="flex justify-center items-center space-x-2 space-x-reverse pt-4">
                            {slideData.map((_, stepIndex) => (
                              <motion.div
                                key={stepIndex}
                                className={`h-2 w-2 rounded-full transition-all duration-300 ${
                                  index === stepIndex
                                    ? "bg-blue-600"
                                    : "bg-gray-300"
                                }`}
                                animate={{
                                  scale: index === stepIndex ? [1, 1.5, 1] : 1,
                                }}
                                transition={{
                                  duration: 2,
                                  repeat: Infinity,
                                  delay: stepIndex * 0.3,
                                }}
                              />
                            ))}
                            <motion.span
                              className="text-xs text-gray-500 mr-2 transition-colors duration-300 hover:text-gray-700"
                            >
                              مرحله {index + 1} از {slideData.length}
                            </motion.span>
                          </div>
                        </motion.div>
                      </motion.div>
                    </SwiperSlide>
                  );
                })}
              </Swiper>
            </div>

            {/* Navigation Buttons */}
            <div className="flex justify-center gap-4 mt-6">
              <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => swiperRef.current?.slidePrev()}
                  className="rounded-full w-12 h-12 p-0 bg-white/80 backdrop-blur-sm border-2 border-blue-300 hover:bg-blue-50 transition-all duration-300 group"
                >
                  <ChevronRight className="h-5 w-5 text-blue-600 transition-transform group-hover:scale-110" />
                </Button>
              </motion.div>

              <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => swiperRef.current?.slideNext()}
                  className="rounded-full w-12 h-12 p-0 bg-white/80 backdrop-blur-sm border-2 border-purple-300 hover:bg-purple-50 transition-all duration-300 group"
                >
                  <ChevronLeft className="h-5 w-5 text-purple-600 transition-transform group-hover:scale-110" />
                </Button>
              </motion.div>
            </div>

            {/* Floating decorative elements */}
            <motion.div
              className="absolute -top-4 -right-4 w-8 h-8 bg-blue-300/30 rounded-full backdrop-blur-sm z-0"
              animate={{
                y: [0, -10, 0],
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
            <motion.div
              className="absolute -bottom-4 -left-4 w-6 h-6 bg-purple-300/30 rounded-full backdrop-blur-sm z-0"
              animate={{
                y: [0, 10, 0],
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 2,
              }}
            />
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{
          y: [0, 8, 0],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
        }}
      >
        <div className="w-6 h-10 border-2 border-gray-400 rounded-full flex justify-center backdrop-blur-sm bg-white/20">
          <motion.div
            className="w-1 h-3 bg-gray-600 rounded-full mt-2"
            animate={{
              opacity: [0.3, 1, 0.3],
              scale: [0.8, 1.2, 0.8],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
            }}
          />
        </div>
      </motion.div>
    </section>
  );
}