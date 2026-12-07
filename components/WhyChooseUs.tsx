
"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  LayoutDashboard,
  ClipboardCheck,
  Users,
} from "lucide-react";
import { siteContent } from "@/data";

const featureIcons = { LayoutDashboard, ClipboardCheck, Users };

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function WhyChooseUs() {
  const { features, gallery } = siteContent.home.whyChooseUs;
  return (
    <section
      id="why-choose-us"
      className="relative w-full overflow-hidden bg-[#f8f9f8] py-8 sm:py-12 lg:py-16"
    >
      <div className="mx-auto grid max-w-[1600px] grid-cols-1 items-center gap-12 lg:grid-cols-[0.88fr_1.12fr] lg:gap-14 xl:gap-16 px-5 sm:px-8 lg:px-12 xl:px-12">

        
        <div className="w-full">

        
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-6 flex items-center gap-3"
          >
            <span className="h-[1px] w-6 bg-[#B69A7A]" />
            <ArrowRight size={16} className="text-[#B69A7A]" />
            <span className="text-[14px] font-medium text-[#B69A7A]">
              {siteContent.home.whyChooseUs.eyebrow}
            </span>
          </motion.div>

        
          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-6 max-w-[540px] text-[34px] font-bold leading-[1.22] tracking-[-1px] text-[#382C26] sm:text-[42px] xl:text-[45px]"
          >
            {siteContent.home.whyChooseUs.titleFirst}{" "}
            <span className="text-[#B69A7A]">{siteContent.home.whyChooseUs.titleHighlight}</span>
          </motion.h2>

        
          <motion.p
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-7 max-w-[530px] text-[14px] leading-7 text-[#555b59] sm:text-[15px]"
          >
            {siteContent.home.whyChooseUs.description}
          </motion.p>

        
          <div className="space-y-0">
            {features.map((feature, index) => {
              const Icon = featureIcons[feature.icon as keyof typeof featureIcons];

              return (
                <motion.div
                  key={index}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.12 }}
                  className="group flex items-center gap-5 border-b border-[#e5e8e5] py-5 transition-all duration-300 hover:pl-2"
                >
        
                  <div className="flex h-[58px] w-[58px] shrink-0 items-center justify-center rounded-full bg-[#edf2ee] text-[#B69A7A] transition-all duration-500 group-hover:bg-[#B69A7A] group-hover:text-white group-hover:shadow-lg">
                    <Icon
                      size={23}
                      strokeWidth={1.3}
                      className="transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6"
                    />
                  </div>

        
                  <div>
                    <h3 className="mb-2 text-[17px] font-bold text-[#382C26] transition-colors duration-300 group-hover:text-[#B69A7A] sm:text-[18px]">
                      {feature.title}
                    </h3>

                    <p className="max-w-[440px] text-[13px] leading-6 text-[#555b59] sm:text-[14px]">
                      {feature.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        
        <motion.div
          initial={{ opacity: 0, x: 55 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="grid h-[570px] grid-cols-[1.25fr_0.95fr] grid-rows-2 gap-4 sm:h-[650px] sm:gap-5 lg:h-[590px] xl:h-[620px]"
        >
          {gallery.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.8,
                delay: index * 0.15,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`group relative overflow-hidden bg-[#e9ece9] ${item.className}`}
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(max-width: 768px) 90vw, 35vw"
                className="object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
              />

        
              <div className="absolute inset-0 bg-black/0 transition-all duration-700 group-hover:bg-black/15" />

        
            </motion.div>
          ))}
        </motion.div>

      </div>

      
    </section>
  );
}
