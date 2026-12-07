
"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Quote,
  Star,
} from "lucide-react";

import { Swiper, SwiperSlide } from "swiper/react";
import {
  Autoplay,
  EffectFade,
  Pagination,
} from "swiper/modules";

import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";
import { siteContent } from "@/data";
import { useIsHydrated } from "@/components/useIsHydrated";

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 25,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.75,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

type Testimonial = (typeof siteContent.home.testimonials.items)[number];

function TestimonialDetails({ item }: { item: Testimonial }) {
  return (
    <div className="flex flex-col">
      <div className="mb-6 flex items-center gap-[5px]">
        {Array.from({ length: item.rating }).map((_, index) => (
          <Star
            key={index}
            size={19}
            fill="#382C26"
            strokeWidth={1}
            className="text-[#382C26] transition-transform duration-300 hover:scale-125"
          />
        ))}
      </div>
      <p className="mb-10 max-w-[590px] text-[15px] leading-[2.1] text-[#343a38] sm:text-[16px] lg:text-[16px]">
        {item.review}
      </p>
      <div className="flex items-center gap-4">
        <div className="relative h-[62px] w-[62px] shrink-0 overflow-hidden rounded-full border-2 border-white shadow-sm">
          <Image
            src={item.avatar}
            alt={item.name}
            fill
            sizes="62px"
            className="object-cover transition-transform duration-500 hover:scale-110"
          />
        </div>
        <div>
          <h3 className="text-[17px] font-bold text-[#382C26]">{item.name}</h3>
          <p className="mt-1 text-[14px] text-[#707572]">{item.role}</p>
        </div>
      </div>
    </div>
  );
}

export default function TestimonialsSection() {
  const testimonials = siteContent.home.testimonials.items;
  const testimonialContent = siteContent.home.testimonials;
  const isHydrated = useIsHydrated();
  return (
    <section
      id="testimonials"
      className="relative w-full overflow-hidden bg-[#f7f7f7] py-8 sm:py-12 lg:py-16"
    >
      <div className="grid min-h-[600px] grid-cols-1 lg:grid-cols-2 max-w-[1600px] px-5 sm:px-8 lg:px-12 xl:px-12">

        {/* ================================= */}
        {/* LEFT IMAGE SLIDER */}
        {/* ================================= */}

        <motion.div
          initial={{ opacity: 0, x: -45 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 1 }}
          className="group relative min-h-[360px] overflow-hidden sm:min-h-[480px] lg:min-h-[627px]"
        >
          {isHydrated ? (
            <Swiper
              modules={[Autoplay, EffectFade]}
              effect="fade"
              fadeEffect={{
                crossFade: true,
              }}
              slidesPerView={1}
              loop={true}
              speed={1200}
              allowTouchMove={false}
              autoplay={{
                delay: 4500,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
              }}
              className="testimonial-image-swiper absolute inset-0 h-full w-full"
            >
              {testimonials.map((item, index) => (
                <SwiperSlide key={index}>
                  <div className="relative h-full w-full overflow-hidden">
                    <Image
                      src={item.image}
                      alt={testimonialContent.imageAlt}
                      fill
                      priority={index === 0}
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover transition-transform duration-[6000ms] ease-out hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/[0.08]" />
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          ) : (
            <div className="absolute inset-0">
              <Image
                src={testimonials[0].image}
                alt={testimonialContent.imageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-black/[0.08]" />
            </div>
          )}

          {/* IMAGE BOTTOM DECORATION */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-24 bg-gradient-to-t from-black/15 to-transparent" />
        </motion.div>

        {/* ================================= */}
        {/* RIGHT TESTIMONIAL CONTENT */}
        {/* ================================= */}

        <div className="relative flex min-w-0 flex-col justify-center overflow-hidden px-6 py-14 sm:px-10 sm:py-16 lg:px-10 lg:py-12 xl:px-[50px]">

          {/* BACKGROUND QUOTE */}
          <Quote
            size={145}
            strokeWidth={0}
            fill="currentColor"
            className="pointer-events-none absolute right-8 top-7 rotate-180 text-[#B69A7A]/[0.07] sm:right-10 sm:top-9"
          />

          {/* SECTION LABEL */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="relative z-10 mb-6 flex items-center gap-3"
          >
            <span className="h-[1px] w-6 bg-[#B69A7A]" />

            <ArrowRight
              size={15}
              className="text-[#B69A7A]"
            />

            <span className="text-[14px] font-medium text-[#B69A7A]">
              {testimonialContent.eyebrow}
            </span>
          </motion.div>

          {/* HEADING */}
          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="relative z-10 mb-9 max-w-[590px] text-[34px] font-bold leading-[1.23] tracking-[-1px] text-[#382C26] sm:text-[40px] lg:text-[39px] xl:text-[44px]"
          >
            {testimonialContent.titleFirst}{" "}
            <span className="text-[#B69A7A]">
              {testimonialContent.titleHighlight}
            </span>
          </motion.h2>

          {/* ================================= */}
          {/* TESTIMONIAL SLIDER */}
          {/* ================================= */}

          {isHydrated ? (
            <Swiper
              modules={[Autoplay, EffectFade, Pagination]}
              effect="fade"
              fadeEffect={{
                crossFade: true,
              }}
              slidesPerView={1}
              loop={true}
              speed={900}
              autoplay={{
                delay: 4500,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
              }}
              pagination={{
                clickable: true,
                el: ".testimonial-pagination",
                bulletClass: "testimonial-bullet",
                bulletActiveClass: "testimonial-bullet-active",
              }}
              className="testimonial-content-swiper relative z-10 w-full"
            >
              {testimonials.map((item, index) => (
                <SwiperSlide key={index}>
                  <TestimonialDetails item={item} />
                </SwiperSlide>
              ))}
            </Swiper>
          ) : (
            <div className="relative z-10 w-full">
              <TestimonialDetails item={testimonials[0]} />
            </div>
          )}

          {/* SLIDER PAGINATION */}
          <div className="testimonial-pagination relative z-10 mt-6 flex items-center gap-2" />

          {/* ================================= */}
          {/* DIVIDER */}
          {/* ================================= */}

          <div className="my-9 h-[1px] w-full bg-[#e4e5e3] sm:my-10" />

          {/* ================================= */}
          {/* OVERALL REVIEW RATING */}
          {/* ================================= */}

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-wrap items-center gap-x-6 gap-y-4"
          >

            {/* RATING NUMBER */}
            <span className="text-[54px] font-bold leading-none tracking-[-2px] text-[#382C26] sm:text-[60px] lg:text-[57px] xl:text-[62px]">
              {testimonialContent.rating}
            </span>

            {/* RATING DETAILS */}
            <div className="flex flex-col gap-2">

              <div className="flex w-fit items-center gap-[3px] bg-[#B69A7A] px-1 py-1">
                {Array.from({
                  length: testimonialContent.ratingStars,
                }).map((_, index) => (
                  <Star
                    key={index}
                    size={13}
                    fill="white"
                    stroke="white"
                  />
                ))}
              </div>

              <p className="text-[14px] font-medium text-[#382C26]">
                {testimonialContent.reviewsLabel}
              </p>

            </div>

          </motion.div>

        </div>
      </div>

    </section>
  );
}
