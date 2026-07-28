import { motion } from "framer-motion";

const SectionTitle = ({ subtitle, title, description,}) => {
  return (
    <motion.div initial={{ opacity: 0, y: 35 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="max-w-3xl mx-auto text-center">
      {/* Subtitle */}
      <span className=" inline-flex items-center rounded-full border border-blue-200 dark:border-blue-900 bg-blue-50 dark:bg-blue-950/40 px-4 py-2 text-sm font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
        {subtitle}
      </span>
      {/* Title */}
      <h2
        className=" mt-6 text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white leading-tight " >
        {title}
      </h2>

      {/* Description */}

      <p className=" mt-6 text-lg leading-8 text-slate-600 dark:text-slate-400">
        {description}
      </p>
    </motion.div>
  );
};

export default SectionTitle;