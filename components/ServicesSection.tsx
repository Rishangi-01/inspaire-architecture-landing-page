
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
} from "lucide-react";
import { siteContent } from "@/data";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.18,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 45,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

export default function ServicesSection() {
  const { services } = siteContent.home;
  return (
    <section
      id="services"
      className="relative w-full overflow-hidden bg-white py-8 sm:py-12 lg:py-16"
    >
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12 xl:px-12">

        
        <div className="mb-12 grid grid-cols-1 items-start gap-6 md:mb-14 md:grid-cols-[1.2fr_0.8fr] md:items-center">

        
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
        
            <div className="mb-5 flex items-center gap-3">
              <span className="h-[1px] w-6 bg-[#B69A7A]" />

              <ArrowRight
                size={15}
                className="text-[#B69A7A]"
              />

              <span className="text-[13px] font-medium text-[#B69A7A]">
                {services.eyebrow}
              </span>
            </div>

        
            <h2 className="max-w-[570px] text-[34px] font-bold leading-[1.2] tracking-[-1px] text-[#382C26] sm:text-[40px] lg:text-[43px]">
              {services.titleFirst}{" "}
              <span className="text-[#B69A7A]">
                {services.titleHighlight}
              </span>
            </h2>
          </motion.div>

        
          <motion.p
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="max-w-[420px] text-[13px] leading-[1.9] text-[#555b59] md:ml-auto md:pt-8 md:text-[14px]"
          >
            {services.description}
          </motion.p>
        </div>

        
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6"
        >
          {services.items.map((service, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ y: -7 }}
              className="group relative h-[510px] overflow-hidden bg-[#75675D] sm:h-[530px] lg:h-[510px] xl:h-[530px]"
            >
              <div
                className="absolute inset-0 z-20 cursor-pointer"
              />

        
              <Image
                src={service.image}
                alt={service.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
              />

        
              <div className="absolute inset-0 bg-black/15 transition-all duration-700 group-hover:bg-black/25" />

        
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/5 transition-opacity duration-700 group-hover:from-black/90" />

           
              <div className="absolute bottom-0 left-0 z-10 w-full p-6 sm:p-7">

           
                <div className="mb-4 h-[2px] w-8 origin-left bg-[#B69A7A] transition-all duration-500 group-hover:w-16" />

           
                <h3 className="mb-2 text-[16px] font-bold leading-snug text-white transition-transform duration-500 group-hover:-translate-y-1 sm:text-[16px]">
                  {service.title}
                </h3>

           
                <p className="max-w-[330px] text-[12px] leading-[1.8] text-white/90 sm:text-[13px]">
                  {service.description}
                </p>
              </div>

           
              <div className="pointer-events-none absolute inset-0 z-10 border border-white/0 transition-all duration-500 group-hover:border-white/40" />

            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
