
"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, ArrowRight } from "lucide-react";
import { siteContent } from "@/data";

export default function FAQSection() {
  const faqContent = siteContent.home.faq;
  const faqs = faqContent.items;
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setActiveIndex((current) => (current === index ? null : index));
  };

  return (
    <section
      id="faqs"
      className="relative w-full overflow-hidden bg-white py-8 sm:py-12 lg:py-16"
    >
      <div className="max-w-[1600px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-[59%_41%] px-5 sm:px-8 lg:px-12 xl:px-12">

        {/* ================================= */}
        {/* LEFT CONTENT */}
        {/* ================================= */}

        <div className="flex flex-col justify-center lg:pr-[7.5%] xl:pr-[7.5%]">

          {/* SECTION LABEL */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-6 flex items-center gap-3"
          >
            <span className="h-[1px] w-6 bg-[#B69A7A]" />

            <ArrowRight
              size={15}
              className="text-[#B69A7A]"
            />

            <span className="text-[14px] font-medium text-[#B69A7A]">
              {faqContent.eyebrow}
            </span>
          </motion.div>

          {/* HEADING */}
          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.75 }}
            className="mb-7 max-w-[650px] text-[34px] font-bold leading-[1.25] tracking-[-1px] text-[#382C26] sm:text-[42px] lg:text-[43px] xl:text-[45px]"
          >
            {faqContent.titleFirst}{" "}
            <span className="text-[#B69A7A]">
              {faqContent.titleHighlight}
            </span>
          </motion.h2>

          {/* DESCRIPTION */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mb-7 max-w-[640px] text-[14px] leading-[1.9] text-[#454b48] sm:text-[15px]"
          >
            {faqContent.description}
          </motion.p>

          {/* ================================= */}
          {/* FAQ ACCORDION */}
          {/* ================================= */}

          <div className="w-full">

            {faqs.map((faq, index) => {
              const isOpen = activeIndex === index;

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.55,
                    delay: index * 0.08,
                  }}
                  className="border-b border-[#e9e9e9]"
                >

                  {/* QUESTION */}
                  <button
                    type="button"
                    onClick={() => toggleFAQ(index)}
                    aria-expanded={isOpen}
                    className="group flex w-full items-center justify-between gap-4 py-[21px] text-left"
                  >

                    <span className="text-[15px] font-semibold leading-[1.6] text-[#382C26] transition-colors duration-300 group-hover:text-[#B69A7A] sm:text-[17px]">
                      <span className="mr-1">
                        {index + 1}.
                      </span>{" "}
                      {faq.question}
                    </span>

                    {/* PLUS / MINUS ICON */}
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center text-[#382C26] transition-all duration-300 group-hover:text-[#B69A7A]">
                      <AnimatePresence mode="wait" initial={false}>
                        {isOpen ? (
                          <motion.span
                            key="minus"
                            initial={{ opacity: 0, rotate: -90 }}
                            animate={{ opacity: 1, rotate: 0 }}
                            exit={{ opacity: 0, rotate: 90 }}
                            transition={{ duration: 0.2 }}
                          >
                            <Minus size={20} strokeWidth={2} />
                          </motion.span>
                        ) : (
                          <motion.span
                            key="plus"
                            initial={{ opacity: 0, rotate: 90 }}
                            animate={{ opacity: 1, rotate: 0 }}
                            exit={{ opacity: 0, rotate: -90 }}
                            transition={{ duration: 0.2 }}
                          >
                            <Plus size={20} strokeWidth={2} />
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </span>

                  </button>

                  {/* ANSWER */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="answer"
                        initial={{
                          height: 0,
                          opacity: 0,
                        }}
                        animate={{
                          height: "auto",
                          opacity: 1,
                        }}
                        exit={{
                          height: 0,
                          opacity: 0,
                        }}
                        transition={{
                          duration: 0.4,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-[650px] pb-[17px] pr-5 text-[14px] leading-[1.9] text-[#454b48] sm:text-[15px]">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>

                </motion.div>
              );
            })}

          </div>
        </div>

        {/* ================================= */}
        {/* RIGHT IMAGE */}
        {/* ================================= */}

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{
            duration: 1,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="group relative h-[420px] w-full overflow-hidden sm:h-[550px] lg:h-full lg:min-h-[620px]"
        >

          <Image
            src={faqContent.image}
            alt={faqContent.imageAlt}
            fill
            priority={false}
            sizes="(max-width: 1024px) 100vw, 41vw"
            className="object-cover object-center transition-transform duration-[1500ms] ease-out group-hover:scale-105"
          />

          
          <div className="absolute inset-0 bg-black/[0.03] transition-colors duration-700 group-hover:bg-black/[0.10]" />

        </motion.div>

      </div>
      </div>
      
    </section>
  );
}
