
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Phone,
} from "lucide-react";
import { siteContent } from "@/data";

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function AboutSection() {
  const about = siteContent.home.about;
  return (
    <section
      id="about-us"
      className="relative w-full overflow-hidden bg-white py-8 sm:py-12 lg:py-16"
    >
      
      <div
        className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-[0.045]"
        style={{
          backgroundImage: `url('${about.backgroundImage}')`,
        }}
      />

      <div className="relative mx-auto grid max-w-[1600px] grid-cols-1 items-center gap-16 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16 xl:gap-20 px-5 sm:px-8 lg:px-12 xl:px-12">

      
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-[590px] pb-8 lg:pb-4"
        >
      
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
            className="group relative h-[280px] w-[88%] overflow-hidden sm:h-[340px] lg:h-[340px]"
          >
            <Image
              src={about.images[0].src}
              alt={about.images[0].alt}
              fill
              priority
              sizes="(max-width: 768px) 90vw, 45vw"
              className="object-cover transition-transform duration-1000 group-hover:scale-110"
            />

            <div className="absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/10" />
          </motion.div>

      
          <motion.div
            initial={{ opacity: 0, x: 50, y: 40 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.35 }}
            className="group relative -mt-[85px] ml-auto h-[260px] w-[76%] overflow-hidden border-[5px] border-white sm:-mt-[110px] sm:h-[300px] lg:-mt-[115px] lg:h-[295px]"
          >
            <Image
              src={about.images[1].src}
              alt={about.images[1].alt}
              fill
              sizes="(max-width: 768px) 80vw, 40vw"
              className="object-cover transition-transform duration-1000 group-hover:scale-110"
            />

            <div className="absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/10" />
          </motion.div>

      
          <div className="absolute left-[22%] top-[54%] z-20 flex h-[145px] w-[145px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-[6px] border-white bg-[#B69A7A] shadow-xl sm:left-[28%] sm:h-[155px] sm:w-[155px] lg:left-[30%] lg:h-[155px] lg:w-[155px]">

     
            <motion.div
              animate={{ rotate: 360 }}
              transition={{
                duration: 12,
                ease: "linear",
                repeat: Infinity,
              }}
              className="absolute inset-0 rounded-full border-[3px] border-dashed border-[#e6d2b5]/80"
            />

     
            <motion.div
              animate={{ rotate: -360 }}
              transition={{
                duration: 12,
                ease: "linear",
                repeat: Infinity,
              }}
              className="relative z-10 flex flex-col items-center text-center text-white"
            >
              <span className="text-[34px] font-bold leading-none sm:text-[37px]">
                {about.experienceValue}
              </span>

              <span className="mt-2 text-[13px] font-semibold leading-5 sm:text-[14px]">
                {about.experienceLines.map((line, index) => (
                  <span key={index}>{line}{index === 0 && <br />}</span>
                ))}
              </span>
            </motion.div>
          </div>

     
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="absolute -bottom-2 -left-3 -z-0 h-[105px] w-[105px] opacity-60 sm:-left-5"
            style={{
              backgroundImage:
                "radial-gradient(circle, #b5bbb7 3px, transparent 3.5px)",
              backgroundSize: "17px 17px",
            }}
          />
        </motion.div>

     
        <div className="relative z-10">

     
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-7 flex items-center gap-4"
          >
            <span className="h-[2px] w-6 bg-[#B69A7A]" />

            <ArrowRight
              size={20}
              className="text-[#B69A7A]"
            />

            <span className="text-[14px] font-medium text-[#B69A7A]">
              {about.eyebrow}
            </span>
          </motion.div>

     
          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-7 max-w-[680px] text-[34px] font-bold leading-[1.2] tracking-[-1.2px] text-[#382C26] sm:text-[42px] lg:text-[42px] xl:text-[46px]"
          >
            {about.titleFirst}{" "}
            <span className="text-[#B69A7A]">
              {about.titleHighlight}
            </span>
          </motion.h2>

     
          <motion.p
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-9 max-w-[650px] text-[14px] leading-[1.95] text-[#555b59] sm:text-[15px] lg:text-[15px]"
          >
            {about.description}
          </motion.p>

          {/* FEATURES + CONTACT */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-10 grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-5"
          >

            {/* LEFT FEATURES */}
            <div className="space-y-5">
              {about.features.map((feature, index) => (
              <div key={index} className="flex items-center gap-3">
                <span className="flex h-[21px] w-[21px] shrink-0 items-center justify-center rounded-full bg-[#B69A7A] text-white">
                  <Check size={13} strokeWidth={3} />
                </span>
                <span className="text-[14px] font-medium text-[#382C26]">
                  {feature}
                </span>
              </div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
