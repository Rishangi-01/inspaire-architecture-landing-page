
"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";

type HeroSlide = {
  image: string;
  imageAlt: string;
};

type HeroSliderProps = {
  slides: HeroSlide[];
  onSlideChange: (index: number) => void;
};

export default function HeroSlider({
  slides,
  onSlideChange,
}: HeroSliderProps) {
  if (!slides.length) return null;

  return (
    <Swiper
      modules={[Autoplay, EffectFade, Pagination]}
      effect="fade"
      fadeEffect={{ crossFade: true }}
      speed={1200}
      loop={slides.length > 1}
      autoplay={
        slides.length > 1
          ? {
              delay: 5000,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }
          : false
      }
      pagination={{
        clickable: true,
        el: ".hero-pagination",
        bulletClass: "hero-bullet",
        bulletActiveClass: "hero-bullet-active",
      }}
      onSlideChange={(swiper) => onSlideChange(swiper.realIndex)}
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
  );
}
