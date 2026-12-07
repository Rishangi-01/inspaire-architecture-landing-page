"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, X } from "lucide-react";
import { siteContent } from "@/data";

export default function Navbar() {
  const navItems = siteContent.shared.navigation.items as Array<{
    name: string;
    href: string;
  }>;

  const logo = siteContent.shared.logo;
  const navigation = siteContent.shared.navigation;

  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState("");

  const getSectionId = (href: string) => {
    if (!href.startsWith("#")) return null;
    return href.substring(1);
  };

  useEffect(() => {
    const sectionIds = navItems
      .map((item) => getSectionId(item.href))
      .filter((id): id is string => Boolean(id));

    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visibleSections.length > 0) {
          setActiveSection(visibleSections[0].target.id);
        }
      },
      {
        root: null,
        rootMargin: "-25% 0px -60% 0px",
        threshold: [0, 0.1, 0.25, 0.5, 0.75, 1],
      },
    );

    sections.forEach((section) => observer.observe(section));

    const hash = window.location.hash.substring(1);

    if (hash && sectionIds.includes(hash)) {
      setActiveSection(hash);
    } else {
      const firstSection = sections.find(
        (section) => section.getBoundingClientRect().top >= 0,
      );

      setActiveSection(firstSection?.id || sections[0].id);
    }

    return () => observer.disconnect();
  }, [navItems]);

  const handleNavigation = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    if (!href.startsWith("#")) {
      setMobileOpen(false);
      setActiveDropdown(null);
      return;
    }

    const sectionId = href.substring(1);
    const section = document.getElementById(sectionId);

    if (!section) {
      setMobileOpen(false);
      return;
    }

    e.preventDefault();

    // Update active navigation
    setActiveSection(sectionId);

    // Close mobile menu
    setMobileOpen(false);
    setActiveDropdown(null);

    // Update URL hash
    window.history.pushState(null, "", href);

    // Scroll after the mobile menu starts closing
    requestAnimationFrame(() => {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
  };

  return (
    <motion.header
      initial={{ y: -90, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="fixed top-0 left-0 z-50 w-full"
    >
      <nav className="relative border-b border-white/10 bg-[#382C26]/95 backdrop-blur-md">
        <div className="mx-auto flex h-[78px] max-w-[1600px] items-center justify-between px-5 sm:px-8 lg:h-[78px] lg:px-12">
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

          <div className="hidden items-center gap-6 lg:flex xl:gap-8">
            {navItems.map((item, index) => {
              const sectionId = getSectionId(item.href);
              const isActive = sectionId ? activeSection === sectionId : false;

              return (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, y: -12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: 0.15 + index * 0.08,
                    duration: 0.5,
                  }}
                  className="group relative flex h-[94px] items-center"
                >
                  <Link
                    href={item.href}
                    onClick={(e) => handleNavigation(e, item.href)}
                    aria-current={isActive ? "location" : undefined}
                    className={`relative flex items-center gap-1.5 py-3 text-[14px] font-medium tracking-[1.5px] transition-colors duration-300 xl:text-[15px]
                      ${
                        isActive
                          ? "text-[#d8b88b]"
                          : "text-white/90 hover:text-[#d8b88b]"
                      }`}
                  >
                    {item.name}

                    <span
                      className={`absolute bottom-0 left-0 h-[2px] bg-[#c6a47d] transition-all duration-500 ease-out
                        ${isActive ? "w-full" : "w-0 group-hover:w-full"}`}
                    />
                  </Link>
                </motion.div>
              );
            })}

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.65, duration: 0.6 }}
            >
              <Link
                href={navigation.contactHref}
                className="group relative inline-flex items-center justify-center overflow-hidden border border-[#c6a47d] px-7 py-3 text-[13px] font-medium tracking-[1.6px] text-white transition-all duration-500 hover:text-[#292827]"
              >
                <span className="absolute inset-0 origin-left scale-x-0 bg-[#c6a47d] transition-transform duration-500 group-hover:scale-x-100" />

                <span className="relative z-10">{navigation.contactLabel}</span>
              </Link>
            </motion.div>
          </div>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={
              mobileOpen ? navigation.menuCloseLabel : navigation.menuOpenLabel
            }
            aria-expanded={mobileOpen}
            className="relative z-50 flex h-11 w-11 items-center justify-center border border-white/20 text-white transition-colors hover:border-[#c6a47d] hover:text-[#c6a47d] lg:hidden"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={mobileOpen ? "close" : "open"}
                initial={{ opacity: 0, rotate: -90 }}
                animate={{ opacity: 1, rotate: 0 }}
                exit={{ opacity: 0, rotate: 90 }}
                transition={{ duration: 0.2 }}
              >
                {mobileOpen ? <X size={23} /> : <Menu size={23} />}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{
                duration: 0.4,
                ease: "easeInOut",
              }}
              className="absolute left-0 top-full w-full overflow-hidden border-t border-white/10 bg-[#292827] shadow-2xl lg:hidden"
            >
              <div className="max-h-[calc(100vh-86px)] overflow-y-auto px-6 py-5 sm:px-10">
                {navItems.map((item, index) => {
                  const sectionId = getSectionId(item.href);
                  const isActive = sectionId
                    ? activeSection === sectionId
                    : false;

                  return (
                    <motion.div
                      key={item.name}
                      initial={{ opacity: 0, x: -15 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.06 }}
                      className="border-b border-white/10"
                    >
                      <div className="flex items-center justify-between">
                        <Link
                          href={item.href}
                          onClick={(e) => handleNavigation(e, item.href)}
                          className={`relative flex-1 py-4 text-[13px] tracking-[1.8px] transition-colors
                            ${
                              isActive
                                ? "text-[#d8b88b]"
                                : "text-white/90 hover:text-[#d8b88b]"
                            }`}
                        >
                          {item.name}

                          {isActive && (
                            <motion.span
                              layoutId="mobileActive"
                              className="absolute bottom-0 left-0 h-[2px] w-12 bg-[#c6a47d]"
                            />
                          )}
                        </Link>
                      </div>
                    </motion.div>
                  );
                })}

                <Link
                  href={navigation.mobileContactHref}
                  onClick={() => setMobileOpen(false)}
                  className="mt-6 flex w-full items-center justify-center border border-[#c6a47d] bg-[#c6a47d] px-6 py-4 text-[13px] tracking-[2px] text-[#292827] transition-all duration-300 hover:bg-transparent hover:text-[#d8b88b]"
                >
                  {navigation.mobileContactLabel}
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </motion.header>
  );
}
