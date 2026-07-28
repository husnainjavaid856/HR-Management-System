// HowItWorks.jsx
import { motion } from "framer-motion";
import { UserPlus, Building2, Users, BarChart3 } from "lucide-react";

import Container from "../common/Container";
import SectionTitle from "../common/SectionTitle";

const steps = [
  {
    id: "01",
    icon: UserPlus,
    title: "Create Your Account",
    description:
      "Sign up securely and choose your role as an Administrator or HR Manager to access your dashboard.",
  },
  {
    id: "02",
    icon: Building2,
    title: "Set Up Your Organization",
    description:
      "Add departments, job positions, company policies, and configure your organization's structure.",
  },
  {
    id: "03",
    icon: Users,
    title: "Manage Employees",
    description:
      "Add employees, monitor attendance, approve leave requests, process payroll, and assign roles.",
  },
  {
    id: "04",
    icon: BarChart3,
    title: "Track Performance",
    description:
      "Generate reports, analyze employee performance, and make data-driven HR decisions.",
  },
];

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-24 bg-slate-50 dark:bg-slate-900 transition-colors duration-300 scroll-mt-20" >
      <Container>
        <SectionTitle 
          subtitle="HOW IT WORKS"
          title="Manage Your Organization in Four Simple Steps"
          description="Our platform makes HR operations simple, efficient, and secure—from setting up your company to monitoring employee performance."
        />

        <div className="relative mt-20">
          {/* Desktop horizontal timeline */}
          <div className="hidden lg:block absolute top-7 left-0 right-0 h-1 bg-slate-200 dark:bg-slate-700" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 relative items-stretch">
            {steps.map((step, index) => {
              const Icon = step.icon;

              return (
                <motion.div key={step.id} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: index * 0.15 }} className="relative h-full" >
                  {/* Step Number */}
                  <div className="flex justify-center lg:justify-start relative z-10">
                    <div className="w-14 h-14 rounded-full bg-linear-to-r from-blue-600 to-cyan-500 text-white flex items-center justify-center font-bold text-lg shadow-lg">
                      {step.id}
                    </div>
                  </div>

                  {/* Card */}
                  <div className="mt-6 flex flex-col h-[calc(100%-3.5rem)] bg-white dark:bg-slate-950 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group text-center lg:text-left" >
                    <div className="w-16 h-16 rounded-2xl bg-linear-to-r from-blue-600 to-cyan-500 flex items-center justify-center text-white mb-6 mx-auto lg:mx-0  group-hover:scale-110 transition-transform duration-300">
                      <Icon size={30} />
                    </div>

                    <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                      {step.title}
                    </h3>

                    <p className="mt-4 flex-1 text-slate-600 dark:text-slate-400 leading-7">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
};

export default HowItWorks;