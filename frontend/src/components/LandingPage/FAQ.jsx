import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

import Container from "../common/Container";
import SectionTitle from "../common/SectionTitle";

const faqs = [
  {
    question: "Who can use this HR Management System?",
    answer:
      "The platform is designed for organizations of all sizes. Administrators, HR Managers, and Employees each have dedicated dashboards with role-based access.",
  },
  {
    question: "Can employees apply for leave online?",
    answer:
      "Yes. Employees can submit leave requests, track their request status, and receive approval or rejection notifications directly from HR Managers.",
  },
  {
    question: "Is employee information secure?",
    answer:
      "Absolutely. The system uses secure authentication, encrypted passwords, and role-based authorization to protect sensitive employee data.",
  },
  {
    question: "Does the system include payroll management?",
    answer:
      "Yes. HR Managers can generate payroll, manage salaries, bonuses, deductions, and provide downloadable payslips for employees.",
  },
  {
    question: "Can I track attendance and performance?",
    answer:
      "Yes. The platform provides attendance tracking, work-hour monitoring, performance analytics, and detailed reports through an interactive dashboard.",
  },
  {
    question: "Is the application mobile responsive?",
    answer:
      "Yes. The entire application is fully responsive and optimized for desktop, tablet, and mobile devices.",
  },
];

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section
      id="faq"
      className="py-24 bg-slate-50 dark:bg-slate-900 transition-colors duration-300 scroll-mt-20"
    >
      <Container>
        <SectionTitle
          subtitle="FREQUENTLY ASKED QUESTIONS"
          title="Have Questions? We've Got Answers"
          description="Everything you need to know about our HR Management System before getting started."
        />

        <div className="max-w-4xl mx-auto mt-16 space-y-5">
          {faqs.map((faq, index) => {
            const isOpen = activeIndex === index;
            const panelId = `faq-panel-${index}`;
            const buttonId = `faq-button-${index}`;

            return (
              <motion.div key={faq.question} layout transition={{ duration: 0.3 }} className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 overflow-hidden shadow-sm hover:shadow-lg transition-all" >

                <button id={buttonId} type="button" onClick={() => toggleFAQ(index)} aria-expanded={isOpen} aria-controls={panelId} className="w-full flex items-center justify-between gap-4 p-6 text-left" >
                  <h3 className="text-lg md:text-xl font-semibold text-slate-900 dark:text-white">
                    {faq.question}
                  </h3>

                  <motion.div animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.25 }} className="text-blue-600 dark:text-blue-400 shrink-0" >
                    {isOpen ? <Minus size={24} /> : <Plus size={24} />}
                  </motion.div>
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div id={panelId} role="region" aria-labelledby={buttonId} initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }} >
                      <div className="px-6 pb-6">
                        <p className="leading-8 text-slate-600 dark:text-slate-400">
                          {faq.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
};

export default FAQ;