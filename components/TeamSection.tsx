
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import {
  FaInstagram,
  FaFacebookF,
  FaXTwitter,
} from "react-icons/fa6";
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

export default function TeamSection() {
  const team = siteContent.home.team;
  return (
    <section
      id="our-team"
      className="relative w-full overflow-hidden bg-white py-8 sm:py-12 lg:py-16"
    >
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12 xl:px-12">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-12 text-center sm:mb-14"
        >
          {/* EYEBROW */}
          <div className="mb-5 flex items-center justify-center gap-3">
            <span className="h-[1px] w-6 bg-[#B69A7A]" />

            <ArrowRight
              size={15}
              className="text-[#B69A7A]"
            />

            <span className="text-[13px] font-medium tracking-wide text-[#B69A7A]">
              {team.eyebrow}
            </span>

            <span className="h-[1px] w-6 bg-[#B69A7A]" />
          </div>

          {/* TITLE */}
          <h2 className="text-[34px] font-bold leading-tight tracking-[-1px] text-[#382C26] sm:text-[42px] lg:text-[46px]">
            {team.titleFirst}{" "}
            <span className="text-[#B69A7A]">
              {team.titleHighlight}
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-[480px] text-[13px] leading-7 text-[#777d79] sm:text-[14px]">
            {team.description}
          </p>
        </motion.div>

        {/* ================================= */}
        {/* TEAM CARDS */}
        {/* ================================= */}

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.12,
          }}
          className="grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-7 xl:gap-8"
        >
          {team.members.map((member, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ y: -7 }}
              className="group relative w-full"
            >

              {/* ================================= */}
              {/* TEAM IMAGE */}
              {/* ================================= */}

              <div className="relative aspect-[1.05/1] w-full overflow-hidden bg-[#eef0ed]">

                <Image
                  src={member.image}
                  alt={member.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover object-center transition-transform duration-[1200ms] ease-out group-hover:scale-110"
                />

                {/* IMAGE OVERLAY */}
                <div className="absolute inset-0 bg-black/0 transition-colors duration-700 group-hover:bg-black/10" />

                {/* IMAGE BORDER */}
                <div className="pointer-events-none absolute inset-0 border border-black/[0.04] transition-all duration-500 group-hover:border-[#B69A7A]/50" />

              </div>

              <div className="px-2 pt-5 text-center">

               
                <div>
                  <h3 className="text-[18px] font-bold text-[#382C26] transition-colors duration-300 group-hover:text-[#B69A7A]">
                    {member.name}
                  </h3>
                </div>

               
                <p className="mt-2 text-[14px] text-[#555b59]">
                  {member.role}
                </p>

               
                <div className="mt-6 flex items-center justify-center gap-3">

               
                  <a
                    href={member.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${member.name} ${team.socialAriaSuffixes.instagram}`}
                    className="flex h-[44px] w-[44px] items-center justify-center rounded-full bg-[#f0f2ef] text-[#B69A7A] transition-all duration-500 hover:-translate-y-2 hover:bg-[#B69A7A] hover:text-white hover:shadow-lg"
                  >
                    <FaInstagram size={17} />
                  </a>

               
                  <a
                    href={member.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${member.name} ${team.socialAriaSuffixes.twitter}`}
                    className="flex h-[44px] w-[44px] items-center justify-center rounded-full bg-[#f0f2ef] text-[#B69A7A] transition-all duration-500 hover:-translate-y-2 hover:bg-[#B69A7A] hover:text-white hover:shadow-lg"
                  >
                    <FaXTwitter size={16} />
                  </a>

               
                  <a
                    href={member.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${member.name} ${team.socialAriaSuffixes.facebook}`}
                    className="flex h-[44px] w-[44px] items-center justify-center rounded-full bg-[#f0f2ef] text-[#B69A7A] transition-all duration-500 hover:-translate-y-2 hover:bg-[#B69A7A] hover:text-white hover:shadow-lg"
                  >
                    <FaFacebookF size={16} />
                  </a>

                </div>
              </div>

            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
