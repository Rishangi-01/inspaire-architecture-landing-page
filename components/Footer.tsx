
"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion, type MotionProps } from "motion/react";
import {
  FiLayers,
  FiFacebook,
  FiDribbble,
  FiInstagram,
  FiPhone,
  FiMail,
  FiMapPin,
  FiArrowRight,
  FiCheck,
} from "react-icons/fi";
import Image from "next/image";
import { siteContent } from "@/data";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

export default function Footer() {
  const footer = siteContent.shared.footer;
  const logo = siteContent.shared.logo;
  const socialIcons = { facebook: FiFacebook, dribbble: FiDribbble, instagram: FiInstagram };
  const contactIcons = { phone: FiPhone, mail: FiMail, map: FiMapPin };
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const shouldReduceMotion = useReducedMotion();

  const animation: MotionProps = shouldReduceMotion
    ? {}
    : {
        initial: "hidden",
        whileInView: "visible",
        viewport: { once: true, amount: 0.15 },
        variants: fadeUp,
        transition: { duration: 0.7, ease: "easeOut" },
      };

  const handleSubscribe = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!email.trim()) return;

    // Connect your newsletter API here.
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="relative isolate overflow-hidden bg-[#000] text-white">

      
      <div
        className="absolute inset-0 -z-20 bg-cover bg-center bg-no-repeat opacity-2"
        style={{
          backgroundImage: `url('${footer.backgroundImage}')`,
        }}
      />

      
      <div className="absolute inset-0 -z-10 bg-[lab(11 -5.7 -1.12 / 0.41)]" />

      
      <div className="pointer-events-none absolute -right-40 top-0 -z-10 h-[400px] w-[400px] rounded-full bg-[#82958b]/10 blur-[120px]" />

      <div className="max-w-[1600px] px-5 sm:px-8 lg:px-12 xl:px-12 mx-auto">

        
        <motion.div
          {...animation}
          className="flex flex-col justify-between gap-7 border-b border-white/10 py-9 sm:flex-row sm:py-11"
        >
          
          <Link
            href={logo.homeHref}
            className="relative z-10 flex shrink-0 items-center"
            aria-label={logo.homeAriaLabel}
          >
            <Image
              src={logo.src}
              alt={logo.alt}
              width={190}
              height={65}
              priority
              className="h-auto w-[200px] object-contain sm:w-[210px] lg:w-[220px]"
            />
          </Link>

          
          <div className="flex flex-wrap items-center gap-5 sm:gap-7">
            <span className="text-sm font-semibold tracking-wide text-white sm:text-base">
              {footer.socialsHeading}
            </span>

            <div className="flex items-center gap-3.5">
              {footer.socialLinks.map((social, index) => {
                const Icon = socialIcons[social.icon as keyof typeof socialIcons];

                return (
                  <motion.a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.7 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    whileHover={shouldReduceMotion ? {} : {
                      y: -5,
                      scale: 1.1,
                      backgroundColor: "#B69A7A",
                    }}
                    whileTap={{ scale: 0.92 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#382C26] transition-colors duration-300 hover:text-white"
                  >
                    <Icon size={18} strokeWidth={1.8} />
                  </motion.a>
                );
              })}
            </div>
          </div>
        </motion.div>

        
        <div className="grid grid-cols-2 gap-11 py-12 sm:grid-cols-2 sm:gap-x-10 lg:grid-cols-[1fr_1fr_1fr_1.05fr] lg:gap-12 lg:py-12">

          
          <motion.div {...animation} transition={{ duration: 0.7, delay: 0.1 }}>
            <h3 className="mb-6 text-lg font-bold tracking-tight">
              {footer.informationHeading}
            </h3>

            <ul className="space-y-4">
              {footer.informationLinks.map((item, index) => (
                <li key={index}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-2 text-sm text-white/85 transition-colors duration-300 hover:text-[#B69A7A]"
                  >
                    <span className="h-px w-0 bg-[#B69A7A] transition-all duration-300 group-hover:w-3" />
                    <span className="transition-transform duration-300 group-hover:translate-x-1">
                      {item.name}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          
          <motion.div {...animation} transition={{ duration: 0.7, delay: 0.2 }}>
            <h3 className="mb-6 text-lg font-bold tracking-tight">
              {footer.portfolioHeading}
            </h3>

            <ul className="space-y-4">
              {footer.portfolioLinks.map((item, index) => (
                <li key={index}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-2 text-sm text-white/85 transition-colors duration-300 hover:text-[#B69A7A]"
                  >
                    <span className="h-px w-0 bg-[#B69A7A] transition-all duration-300 group-hover:w-3" />
                    <span className="transition-transform duration-300 group-hover:translate-x-1">
                      {item.name}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          
          <motion.div {...animation} transition={{ duration: 0.7, delay: 0.3 }} className="col-span-2 lg:col-span-1">
            <h3 className="mb-6 text-lg font-bold tracking-tight">
              {footer.contactHeading}
            </h3>

            <div className="space-y-5">

              
              {footer.contacts.map((contact, index) => {
                const Icon = contactIcons[contact.icon as keyof typeof contactIcons];
                return <a key={index} href={contact.href} target={contact.icon === "map" ? "_blank" : undefined} rel={contact.icon === "map" ? "noopener noreferrer" : undefined} className={`group flex gap-3 ${contact.icon === "map" ? "items-start" : "items-center"}`}>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-white transition-all duration-300 group-hover:border-[#B69A7A] group-hover:bg-[#B69A7A] group-hover:text-[#382C26]">
                  <Icon size={contact.icon === "map" ? 19 : 18} />
                </span>

                <span className={`${contact.icon === "map" ? "pt-1 " : ""}${contact.icon === "mail" ? "break-all " : ""}text-sm leading-6 text-white/90 transition-colors duration-300 group-hover:text-[#B69A7A]`}>
                  {contact.label}
                  {contact.secondLine && <><br />{contact.secondLine}</>}
                </span>
              </a>;
              })}
            </div>
          </motion.div>

          
          <motion.div {...animation} transition={{ duration: 0.7, delay: 0.4 }} className="col-span-2 lg:col-span-1">
            <h3 className="mb-6 text-lg font-bold tracking-tight">
              {footer.newsletterHeading}
            </h3>

            <p className="mb-7 max-w-[330px] text-sm leading-[1.8] text-white/85">
              {footer.newsletterDescription}
            </p>

            <form
              onSubmit={handleSubscribe}
              className="group relative flex h-[52px] w-full items-center overflow-hidden bg-white transition-all duration-300 focus-within:ring-2 focus-within:ring-[#B69A7A]/60"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setSubscribed(false);
                }}
                placeholder={footer.newsletterPlaceholder}
                required
                aria-label={footer.newsletterInputLabel}
                className="h-full min-w-0 flex-1 bg-transparent px-3 text-sm text-[#382C26] outline-none placeholder:text-[#555] sm:px-4"
              />

              <motion.button
                type="submit"
                whileHover={shouldReduceMotion ? {} : { x: 3 }}
                whileTap={{ scale: 0.9 }}
                aria-label={footer.newsletterButtonLabel}
                className="flex h-full w-12 shrink-0 items-center justify-center text-[#B69A7A] transition-colors duration-300 hover:text-[#382C26]"
              >
                {subscribed ? (
                  <FiCheck size={21} />
                ) : (
                  <FiArrowRight size={21} />
                )}
              </motion.button>
            </form>

            <p
              aria-live="polite"
              className="mt-3 min-h-5 text-xs text-[#B69A7A]"
            >
              {subscribed ? footer.newsletterSuccess : ""}
            </p>
          </motion.div>
        </div>

        
        <motion.div
          {...animation}
          className="relative flex min-h-[95px] flex-col items-center justify-center gap-3 border-t border-white/10 py-6 text-center"
        >
          <p className="text-sm tracking-wide text-white/90">
            {footer.copyright} 
            <a href="https://lestow.com/" target="_blank" rel="noopener noreferrer" className="text-[#B69A7A] transition-colors duration-300 hover:text-white">
              {footer.designBy}
            </a>
          </p>
        </motion.div>

      </div>
    </footer>
  );
}
