import { Moon, Sun } from "lucide-react";
import useTheme from "../../hooks/useTheme";
const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();
  return (
    <button onClick={toggleTheme} aria-label="Toggle Theme" className=" h-11 w-11 rounded-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-yellow-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all duration-300 flex items-center justify-center">
      {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
    </button>
  );
};
export default ThemeToggle;