
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  MapPin,
} from "lucide-react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import { siteContent } from "@/data";
import { useIsHydrated } from "@/components/useIsHydrated";

import "swiper/css";
import "swiper/css/pagination";

const projects = siteContent.home.projects.items;

type Project = (typeof projects)[number];

function ProjectCard({ project }: { project: Project }) {
  return (
    <div className="group relative block h-[390px] cursor-pointer overflow-hidden rounded-[20px] bg-[#382C26] sm:h-[440px] lg:h-[450px]">
      <Image
        src={project.image}
        alt={project.alt}
        fill
        sizes="(max-width: 640px) 85vw, (max-width: 1024px) 50vw, 33vw"
        className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-black/5 opacity-90 transition-opacity duration-700 group-hover:opacity-100" />
      <div className="absolute inset-0 bg-black/0 transition-colors duration-700 group-hover:bg-black/10" />
      <div className="absolute inset-0 rounded-[20px] border border-white/10 transition-all duration-500 group-hover:border-[#B69A7A]/60" />
      <div className="absolute bottom-0 left-0 w-full p-5 sm:p-6">
        <h3 className="mb-5 font-[var(--font-oswald)] text-[19px] font-medium uppercase tracking-[1.3px] text-white sm:text-[20px] lg:text-[21px]">
          {project.title}
        </h3>
        <div className="flex items-center gap-2 text-[13px] text-white/65 transition-colors duration-300 group-hover:text-[#B69A7A]">
          <MapPin size={15} strokeWidth={1.7} />
          {project.location}
        </div>
        <div className="mt-4 h-[1px] w-0 bg-[#B69A7A] transition-all duration-700 group-hover:w-full" />
      </div>
    </div>
  );
}

export default function ProjectsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const isHydrated = useIsHydrated();

  return (
    <section
      id="projects"
      className="relative w-full overflow-hidden bg-[#382C26] py-8 sm:py-12 lg:py-16"
    >
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12 xl:px-12">

      
        <div className="mb-10 flex flex-col justify-between gap-5 sm:mb-12 sm:flex-row sm:items-end">

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            {/* EYEBROW */}
            <div className="mb-5 flex items-center gap-3">
              <span className="h-[1px] w-6 bg-[#B69A7A]" />

              <ArrowRight
                size={15}
                className="text-[#B69A7A]"
              />

              <span className="text-[13px] font-medium tracking-wide text-[#B69A7A]">
                {siteContent.home.projects.eyebrow}
              </span>
            </div>

            {/* HEADING */}
            <h2 className="max-w-[600px] text-[34px] font-bold leading-[1.2] tracking-[-1px] text-white sm:text-[42px] lg:text-[46px]">
              {siteContent.home.projects.titleFirst}{" "}
              <span className="text-[#B69A7A]">
                {siteContent.home.projects.titleHighlight}
              </span>
            </h2>
          </motion.div>

          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="max-w-[340px] text-[13px] leading-7 text-[#382C26] sm:text-[14px]"
          >
            {siteContent.home.projects.description}
          </motion.p>
        </div>

        
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.9 }}
        >
          {isHydrated ? (
            <Swiper
              modules={[Autoplay, Pagination]}
              slidesPerView={1.15}
              spaceBetween={16}
              speed={900}
              loop={true}
              grabCursor={true}
              autoplay={{
                delay: 3500,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
              }}
              pagination={{
                clickable: true,
                el: ".projects-pagination",
                bulletClass: "projects-bullet",
                bulletActiveClass: "projects-bullet-active",
              }}
              onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
              breakpoints={{
                480: {
                  slidesPerView: 1.5,
                  spaceBetween: 18,
                },
                640: {
                  slidesPerView: 2,
                  spaceBetween: 20,
                },
                1024: {
                  slidesPerView: 3,
                  spaceBetween: 22,
                },
                1280: {
                  slidesPerView: 3,
                  spaceBetween: 22,
                },
              }}
              className="projects-swiper overflow-visible"
            >
              {projects.map((project, index) => (
                <SwiperSlide key={index} className="h-auto">
                  <ProjectCard project={project} />
                </SwiperSlide>
              ))}
            </Swiper>
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {projects.map((project, index) => (
                <ProjectCard key={index} project={project} />
              ))}
            </div>
          )}
        </motion.div>

     

        <div className="relative mt-9 flex items-center justify-center sm:mt-10">
          <div className="projects-pagination flex items-center justify-center gap-2" />
        </div>

      </div>

    </section>
  );
}
