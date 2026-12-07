"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Pagination } from "swiper/modules";

import { motion, AnimatePresence } from "framer-motion";
import { siteContent } from "@/data";

import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";

const slides = siteContent.home.hero.slides;

export default function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const activeSlide = slides[activeIndex] || slides[0];

  return (
    <section
      id="home"
      className="relative h-[680px] min-h-[600px] w-full overflow-hidden bg-[#382C26] sm:h-[750px] lg:h-screen lg:min-h-[700px]"
    >
      {isMounted ? (
        <Swiper
          modules={[Autoplay, EffectFade, Pagination]}
          effect="fade"
          fadeEffect={{ crossFade: true }}
          speed={1200}
          loop={true}
          autoplay={{
            delay: 5000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          pagination={{
            clickable: true,
            el: ".hero-pagination",
            bulletClass: "hero-bullet",
            bulletActiveClass: "hero-bullet-active",
          }}
          onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
          className="absolute inset-0 h-full w-full"
        >
          {slides.map((slide, index) => (
            <SwiperSlide key={index}>
              <div className="relative h-full w-full overflow-hidden">
                <motion.div
                  className="absolute inset-0"
                  initial={{ scale: 1.12 }}
                  animate={{ scale: 1 }}
                  transition={{
                    duration: 6,
                    ease: "linear",
                  }}
                >
                  <Image
                    src={slide.image}
                    alt={slide.imageAlt}
                    fill
                    priority={index === 0}
                    sizes="100vw"
                    className="object-cover object-center"
                  />
                </motion.div>

                <div className="absolute inset-0 bg-black/40" />

                <div className="absolute inset-0 bg-gradient-to-r from-[#252422]/80 via-[#252422]/45 to-black/20" />

                <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/10" />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      ) : (
        // STATIC FALLBACK DURING SERVER PRERENDER
        <div className="absolute inset-0 h-full w-full">
          <Image
            src={slides[0].image}
            alt={slides[0].imageAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />

          <div className="absolute inset-0 bg-black/40" />

          <div className="absolute inset-0 bg-gradient-to-r from-[#252422]/80 via-[#252422]/45 to-black/20" />

          <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/10" />
        </div>
      )}

      <div className="pointer-events-none absolute inset-0 z-10 mx-auto flex w-full max-w-[1600px] items-center px-6 sm:px-10 lg:px-16 xl:px-20">
        <div className="pointer-events-auto w-full max-w-[720px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial="hidden"
              animate="visible"
              exit="exit"
              variants={{
                hidden: {},
                visible: {
                  transition: {
                    staggerChildren: 0.16,
                  },
                },
                exit: {
                  opacity: 0,
                  y: -20,
                  transition: { duration: 0.25 },
                },
              }}
            >
              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.7 },
                  },
                }}
                className="mb-5 text-[11px] font-medium tracking-[4px] text-white sm:text-[13px]"
              >
                {slides[activeIndex].eyebrow}
              </motion.div>

              <div className="mb-6">
                {slides[activeIndex].title.map((line, index) => (
                  <motion.h1
                    key={index}
                    variants={{
                      hidden: {
                        opacity: 0,
                        y: 45,
                        filter: "blur(8px)",
                      },
                      visible: {
                        opacity: 1,
                        y: 0,
                        filter: "blur(0px)",
                        transition: {
                          duration: 0.85,
                          ease: [0.22, 1, 0.36, 1],
                        },
                      },
                    }}
                    className="font-[var(--font-oswald)] text-[48px] font-light uppercase leading-[1.12] tracking-[1px] text-white sm:text-[65px] md:text-[76px] lg:text-[86px] xl:text-[54px]"
                  >
                    {line}
                  </motion.h1>
                ))}
              </div>

              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 25 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.7 },
                  },
                }}
                className="mb-6 flex max-w-[550px] items-start gap-5 sm:gap-7"
              >
                <p className="max-w-[460px] text-[13px] leading-[1.9] text-white/90 sm:text-[15px] md:text-[16px]">
                  {slides[activeIndex].description}
                </p>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <div className="hero-pagination absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 items-center justify-center gap-[7px] sm:bottom-10" />

      <div className="absolute bottom-0 left-0 z-10 h-[2px] w-full bg-white/10">
        <motion.div
          key={activeIndex}
          initial={{ width: "0%" }}
          animate={{ width: "100%" }}
          transition={{ duration: 5, ease: "linear" }}
          className="h-full bg-[]"
        />
      </div>
    </section>
  );
}
