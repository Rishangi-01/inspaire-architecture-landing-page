
"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { siteContent } from "@/data";

export default function ContactSection() {
  const contact = siteContent.home.contact;
  const [nameField, emailField, phoneField, messageField] = contact.fields;
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Connect your API/backend here to actually send the message.
    setSubmitted(true);
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.75,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    },
  };

  return (
    <section
      id="contact"
      className="relative w-full overflow-hidden bg-white py-8 sm:py-12 lg:py-16"
    >
      <div className="mx-auto grid max-w-[1600px] grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-[60px] px-5 sm:px-8 lg:px-12 xl:px-12">

        {/* ================================= */}
        {/* LEFT IMAGE */}
        {/* ================================= */}

        <motion.div
          initial={{ opacity: 0, x: -45 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{
            duration: 0.9,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="group relative h-[380px] w-full overflow-hidden sm:h-[480px] lg:h-[550px] xl:h-[597px]"
        >
          <Image
            src={contact.image}
            alt={contact.imageAlt}
            fill
            priority={false}
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
          />

          {/* Image hover overlay */}
          <div className="absolute inset-0 bg-black/0 transition-colors duration-700 group-hover:bg-black/10" />

          {/* Decorative border */}
          <div className="pointer-events-none absolute inset-0 border border-black/[0.03]" />
        </motion.div>

        {/* ================================= */}
        {/* RIGHT CONTACT CONTENT */}
        {/* ================================= */}

        <div className="w-full">

          {/* SECTION LABEL */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-6 flex items-center gap-3"
          >
            <span className="h-[1px] w-6 bg-[#B69A7A]" />

            <ArrowRight
              size={16}
              className="text-[#B69A7A]"
            />

            <span className="text-[14px] font-medium text-[#B69A7A]">
              {contact.eyebrow}
            </span>
          </motion.div>

          {/* HEADING */}
          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-7 max-w-[650px] text-[30px] font-bold leading-[1.25] tracking-[-1px] text-[#382C26] sm:text-[38px] lg:text-[40px] xl:text-[40px]"
          >
            {contact.titleFirst}{" "}
            <span className="text-[#B69A7A]">
              {contact.titleHighlight}
            </span>
          </motion.h2>

          {/* DESCRIPTION */}
          <motion.p
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-10 text-[13px] leading-7 text-[#555b59] sm:text-[14px]"
          >
            {contact.description} <span className="font-semibold">{contact.requiredMarker}</span>.
          </motion.p>

          {/* CONTACT FORM */}
          <motion.form
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            onSubmit={handleSubmit}
            className="w-full"
          >

            {/* NAME + EMAIL */}
            <div className="mb-6 grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-[30px]">

              <input
                type={nameField.type}
                name={nameField.name}
                placeholder={nameField.placeholder}
                aria-label={nameField.ariaLabel}
                required={nameField.required}
                className="contact-input"
              />

              <input
                type={emailField.type}
                name={emailField.name}
                placeholder={emailField.placeholder}
                aria-label={emailField.ariaLabel}
                required={emailField.required}
                className="contact-input"
              />

            </div>

            {/* PHONE */}
            <div className="mb-6">
              <input
                type={phoneField.type}
                name={phoneField.name}
                placeholder={phoneField.placeholder}
                aria-label={phoneField.ariaLabel}
                className="contact-input"
              />
            </div>

            {/* MESSAGE */}
            <div className="mb-10">
              <textarea
                name={messageField.name}
                placeholder={messageField.placeholder}
                aria-label={messageField.ariaLabel}
                rows={4}
                className="contact-input contact-textarea"
              />
            </div>

            {/* SUBMIT BUTTON */}
            <div className="flex flex-wrap items-center gap-5">

              <button
                type="submit"
                className="group inline-flex h-[50px] items-center justify-center gap-4 bg-[#B69A7A] px-5 text-[14px] font-semibold text-white transition-all duration-500 hover:-translate-y-1 hover:bg-[#382C26] hover:shadow-xl active:translate-y-0"
              >
                {contact.submitLabel}

                <ArrowRight
                  size={19}
                  strokeWidth={1.7}
                  className="transition-transform duration-300 group-hover:translate-x-2"
                />
              </button>

              {submitted && (
                <p
                  role="status"
                  className="text-sm text-[#B69A7A]"
                >
                  {contact.successMessage}
                </p>
              )}

            </div>

          </motion.form>
        </div>

      </div>

      {/* ================================= */}
      {/* INPUT FIELD GLOBAL STYLES */}
      {/* ================================= */}

      <style jsx global>{`
        .contact-input {
          display: block;
          width: 100%;
          height: 50px;
          padding: 0 15px;
          border: 1px solid #e9e9e9;
          border-radius: 0;
          outline: none;
          background: #ffffff;
          color: #382C26;
          font-family: inherit;
          font-size: 14px;
          font-weight: 400;
          transition:
            border-color 0.3s ease,
            box-shadow 0.3s ease,
            background-color 0.3s ease;
        }

        .contact-input::placeholder {
          color: #666666;
          opacity: 1;
        }

        .contact-input:hover {
          border-color: #b5bcb6;
        }

        .contact-input:focus {
          border-color: #B69A7A;
          background: #ffffff;
          box-shadow: 0 0 0 3px rgba(133, 143, 135, 0.08);
        }

        .contact-textarea {
          height: 106px;
          min-height: 106px;
          padding: 13px 15px;
          resize: vertical;
          line-height: 1.6;
        }

        @media (max-width: 639px) {
          .contact-input {
            height: 50px;
          }

          .contact-textarea {
            height: 115px;
            min-height: 115px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .contact-input {
            transition: none;
          }
        }
      `}</style>

    </section>
  );
}
