import { Link } from "react-router-dom";

const AuthLayout = ({ title, subtitle, children }) => {
  return (
    <section className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 px-4">
      <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl shadow-xl p-8 border border-slate-200 dark:border-slate-800">
        <div className="text-center mb-8">
          <Link
            to="/"
            className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white text-2xl font-bold mb-5"
          >
            HR
          </Link>

          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            {title}
          </h1>

          <p className="mt-3 text-slate-600 dark:text-slate-400">
            {subtitle}
          </p>
        </div>

        {children}
      </div>
    </section>
  );
};

export default AuthLayout;