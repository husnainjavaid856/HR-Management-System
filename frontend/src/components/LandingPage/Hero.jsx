// Hero.jsx
import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";

import Container from "../common/Container";
import Button from "../common/Button";

const Hero = () => {
  return (
    <section id="home" className="relative min-h-[calc(100vh-80px)] flex items-center justify-center overflow-hidden scroll-mt-20 pt-24 pb-16" >
      <div className="absolute top-20 left-0 w-72 h-72 rounded-full bg-blue-500/10 blur-3xl" />
      <div className="absolute bottom-10 right-0 w-80 h-80 rounded-full bg-cyan-500/10 blur-3xl" />

      <Container>
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="max-w-4xl mx-auto text-center">
          {/* Heading */}
          <h1 className="font-extrabold leading-tight text-slate-900 dark:text-white text-4xl sm:text-4xl md:text-5xl xl:text-6xl">
            Modern HR Management Made Simple
            <span className="block mt-2 text-blue-600">Smarter & Faster</span>
          </h1>

          {/* Description */}
          <p className="mt-6 mx-auto max-w-2xl text-slate-600 dark:text-slate-400 text-base sm:text-lg md:text-xl leading-7 sm:leading-8">
            Streamline employee management, attendance, payroll, leave requests
            and performance tracking through one modern, secure and intelligent
            HR Management System.
          </p>

          {/* Buttons */}
          <div className="mt-10 flex flex-col sm:flex-row justify-center items-center gap-5">
            <Button className="w-full sm:w-auto flex items-center justify-center gap-2">
              Get Started
              <ArrowRight size={18} />
            </Button>

            <button type="button" className="w-full sm:w-auto px-7 py-3 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-all duration-300 flex items-center justify-center gap-2" >
              <Play size={18} />
              Live Demo
            </button>
          </div>
        </motion.div>
      </Container>
    </section>
  );
};

export default Hero;