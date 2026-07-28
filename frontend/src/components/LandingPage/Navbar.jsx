import { useState, useEffect } from "react";
import { HiOutlineMenuAlt3, HiOutlineX } from "react-icons/hi";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";

import Container from "../common/Container";
import Button from "../common/Button";
import ThemeToggle from "../common/ThemeToggle";

const NAV_HEIGHT = 80; 

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "Features", href: "#features" },
  { name: "How It Works", href: "#how-it-works" },
  // { name: "Testimonials", href: "#testimonials" },
  { name: "FAQ", href: "#faq" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  // Navbar background on scroll
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Track active section, offset for fixed header height
  useEffect(() => {
    const sections = document.querySelectorAll("section[id]");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: `-${NAV_HEIGHT}px 0px -60% 0px`,
        threshold: 0,
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "auto";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isOpen]);

  // Close menu when resizing to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setIsOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Close menu on Escape
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${ scrolled? "bg-white/80 dark:bg-slate-950/80 backdrop-blur-2xl border-b border-slate-200 dark:border-slate-800 shadow-sm": "bg-transparent"}`} >
      <Container>
        <div className="h-20 flex items-center justify-between">
          {/* Logo */}
          <a href="#home" onClick={() => setIsOpen(false)} className="flex items-center gap-3 group">
            <div className="w-11 h-11 rounded-xl bg-linear-to-r from-blue-600 to-cyan-500 flex items-center justify-center text-white font-bold text-xl shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:rotate-3">
              HR
            </div>

            <div>
              <h1 className="text-lg font-bold text-slate-900 dark:text-white transition-colors duration-300">
                HR Management
              </h1>

              <p className="text-sm text-slate-500 dark:text-slate-400">
                Employee Portal
              </p>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.substring(1);

              return (
                <a key={link.name} href={link.href} aria-current={isActive ? "page" : undefined} className={`relative font-medium transition-all duration-300 group ${ isActive ? "text-blue-600 dark:text-blue-400" : "text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400" }`}>
                  {link.name}
                  <span
                    className={`absolute left-0 -bottom-1 h-0.5 bg-linear-to-r from-blue-600 to-cyan-500
                      transition-all duration-300 ${isActive ? "w-full" : "w-0 group-hover:w-full"}`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Right Side */}
          <div className="hidden lg:flex items-center gap-4">
            <ThemeToggle />
          <Link to="/login">
            <button
              type="button"
              className="font-medium text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-300"
            >
              Login
            </button>
            </Link>

            <Button>Get Started</Button>
          </div>

          {/* Mobile Menu Button */}
          <button type="button" aria-label="Toggle Menu" aria-expanded={isOpen} onClick={() => setIsOpen((prev) => !prev)} className="lg:hidden text-3xl text-slate-900 dark:text-white">
            <motion.div animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.25 }}>
              {isOpen ? <HiOutlineX /> : <HiOutlineMenuAlt3 />}
            </motion.div>
          </button>
        </div>
      </Container>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div initial={{ opacity: 0, y: -25 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -25 }} transition={{ duration: 0.25 }} className="lg:hidden bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 backdrop-blur-xl shadow-xl" >
            <Container>
              <div className="py-8 flex flex-col items-center text-center gap-4">
                {navLinks.map((link) => (
                  <a key={link.name} href={link.href} onClick={() => setIsOpen(false)}
                    className="w-full py-3 rounded-xl text-lg font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-300">
                    {link.name}
                  </a>
                ))}

                <div className="py-2">
                  <ThemeToggle />
                </div>
                <Link to="/login">
                <button type="button" onClick={() => setIsOpen(false)}  className="w-full py-3 rounded-xl text-lg font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-300">
                  Login
                </button>
                </Link>
                <Button className="w-full justify-center" onClick={() => setIsOpen(false)}>
                  Get Started
                </Button>
              </div>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;