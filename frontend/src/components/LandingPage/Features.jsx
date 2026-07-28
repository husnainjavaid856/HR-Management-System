import { motion } from "framer-motion";
import {Users, CalendarCheck, Wallet, BarChart3, ShieldCheck, Clock3} from "lucide-react";

import Container from "../common/Container";
import SectionTitle from "../common/SectionTitle";

const features = [
  {
    icon: Users,
    title: "Employee Management",
    description:
      "Maintain employee profiles, departments, roles, and organizational structure from one centralized dashboard.",
  },
  {
    icon: CalendarCheck,
    title: "Leave Management",
    description:
      "Employees can request leave while managers review, approve, or reject requests in real time.",
  },
  {
    icon: Clock3,
    title: "Attendance Tracking",
    description:
      "Track employee attendance, work hours, overtime, and late arrivals with accurate reports.",
  },
  {
    icon: Wallet,
    title: "Payroll Management",
    description:
      "Generate payroll, manage salaries, bonuses, deductions, and download payslips effortlessly.",
  },
  {
    icon: BarChart3,
    title: "Performance Analytics",
    description:
      "Monitor employee productivity with interactive dashboards, KPIs, and performance reports.",
  },
  {
    icon: ShieldCheck,
    title: "Secure Role Access",
    description:
      "Role-based authentication ensures Admins, HR Managers, and Employees access only authorized resources.",
  },
];

const Features = () => {
  return (
    <section id="features" className="py-24 bg-white dark:bg-slate-950 transition-colors duration-300 scroll-mt-20">
      <Container>
        <SectionTitle 
          subtitle="POWERFUL FEATURES"
          title="Everything You Need To Manage Your Workforce"
          description="Our HR Management System simplifies daily operations by bringing employee management, attendance, payroll, and analytics together in one secure platform."
        />

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 mt-16">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.div key={feature.title} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: index * 0.08 }}
                className="group rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-300" >
                {/* Icon */}
                <div className="w-16 h-16 rounded-2xl bg-linear-to-r from-blue-600 to-cyan-500 flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <Icon size={30} />
                </div>

                {/* Title */}
                <h3 className="mt-6 text-2xl font-bold text-slate-900 dark:text-white">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="mt-4 leading-7 text-slate-600 dark:text-slate-400">
                  {feature.description}
                </p>

              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
};

export default Features;