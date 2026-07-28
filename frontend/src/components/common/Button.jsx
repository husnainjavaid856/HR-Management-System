const Button = ({ children, type = "button", onClick, className = "", variant = "primary",}) => {
  const baseClasses = "inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 font-semibold transition-all duration-300";
  const variants = {primary:"bg-blue-600 text-white hover:bg-blue-700 shadow-lg hover:shadow-blue-500/30 hover:-translate-y-0.5",
         secondary:"border border-slate-300 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white hover:bg-slate-100 dark:hover:bg-slate-800",
         outline:"border-2 border-blue-600 text-blue-600 dark:text-blue-400 hover:bg-blue-600 hover:text-white", };

  return (
    <button type={type} onClick={onClick} className={`${baseClasses} ${variants[variant]} ${className}`} >
      {children}
    </button>
  );
};

export default Button;