const Section = ({ id, children, className = "", background = "white",}) => {
  const backgrounds = {
    white: "bg-white dark:bg-slate-950",
    gray: "bg-slate-50 dark:bg-slate-900",
    transparent: "bg-transparent",
  };

  return (
    <section id={id} className={` py-24 transition-colors duration-300 ${backgrounds[background]} ${className}`}>
      {children}
    </section>
  );
};

export default Section;