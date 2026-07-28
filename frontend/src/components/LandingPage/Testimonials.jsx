import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

import Container from "../common/Container";
import SectionTitle from "../common/SectionTitle";

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "HR Director",
    company: "TechNova Solutions",
    review:
      "This HR Management System transformed the way we manage employees. Attendance, payroll, and leave management are now streamlined in one platform.",
  },
  {
    name: "Michael Anderson",
    role: "Operations Manager",
    company: "FutureSoft Inc.",
    review:
      "The intuitive interface and real-time analytics have significantly improved our HR operations. It's secure, fast, and easy to use.",
  },
  {
    name: "Emily Davis",
    role: "CEO",
    company: "BrightWorks Ltd.",
    review:
      "Managing hundreds of employees has never been easier. The dashboard gives us complete visibility into workforce performance and productivity.",
  },
];

const Testimonials = () => {
  return (
    <section
      id="testimonials"
      className="py-24 bg-white dark:bg-slate-950 transition-colors duration-300"
    >
      <Container>
        <SectionTitle
          subtitle="TESTIMONIALS"
          title="What Our Clients Say"
          description="Trusted by businesses to simplify HR operations, improve productivity, and create a better employee experience."
        />

        <div className="grid gap-8 mt-16 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.15,
              }}
              className="
                relative
                rounded-3xl
                border
                border-slate-200
                dark:border-slate-800
                bg-slate-50
                dark:bg-slate-900
                p-8
                shadow-sm
                hover:shadow-2xl
                hover:-translate-y-2
                transition-all
                duration-300
              "
            >
              {/* Quote Icon */}

              <div className="absolute top-6 right-6 text-blue-600 dark:text-blue-400 opacity-20">
                <Quote size={42} />
              </div>

              {/* Stars */}

              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={18}
                    className="fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>

              {/* Review */}

              <p className="leading-8 text-slate-600 dark:text-slate-400">
                "{item.review}"
              </p>

              {/* User */}

              <div className="flex items-center gap-4 mt-8">
                {/* Avatar */}

                <div className="w-14 h-14 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 flex items-center justify-center text-white font-bold text-lg">
                  {item.name.charAt(0)}
                </div>

                <div>
                  <h4 className="font-semibold text-slate-900 dark:text-white">
                    {item.name}
                  </h4>

                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    {item.role}
                  </p>

                  <p className="text-sm text-blue-600 dark:text-blue-400">
                    {item.company}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Testimonials;