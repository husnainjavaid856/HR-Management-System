import { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
} from "lucide-react";

import Button from "../components/common/Button";
import ThemeToggle from "../components/common/ThemeToggle";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <section className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-300">

      <div className="grid min-h-screen lg:grid-cols-2">

        {/* Left Side */}

        <div className="hidden lg:flex relative overflow-hidden items-center justify-center bg-gradient-to-br from-blue-600 via-cyan-500 to-indigo-700">

          <div className="absolute w-96 h-96 bg-white/10 rounded-full blur-3xl -top-24 -left-24"></div>

          <div className="absolute w-80 h-80 bg-white/10 rounded-full blur-3xl bottom-0 right-0"></div>

          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: .8 }}
            className="relative z-10 max-w-lg text-white px-10"
          >

            <div className="w-20 h-20 rounded-2xl bg-white text-blue-600 font-bold text-3xl flex items-center justify-center shadow-xl mb-8">
              HR
            </div>

            <h1 className="text-5xl font-bold leading-tight">
              Welcome Back
            </h1>

            <p className="mt-6 text-lg text-blue-100 leading-8">
              Manage employees, attendance, payroll,
              leave requests and performance from one
              secure HR Management platform.
            </p>

          </motion.div>

        </div>

        {/* Right Side */}

        <div className="flex items-center justify-center p-6">

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: .6 }}
            className="w-full max-w-md"
          >

            {/* Top */}

            <div className="flex items-center justify-between mb-10">

              <div className="flex items-center gap-3">

                <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-bold flex items-center justify-center">
                  HR
                </div>

                <div>

                  <h2 className="font-bold text-xl text-slate-900 dark:text-white">
                    HR Management
                  </h2>

                  <p className="text-sm text-slate-500">
                    Employee Portal
                  </p>

                </div>

              </div>

              <ThemeToggle />

            </div>

            {/* Heading */}

            <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
              Sign In
            </h2>

            <p className="mt-2 text-slate-500 dark:text-slate-400">
              Login to continue to your dashboard.
            </p>

            {/* Form */}

            <form className="mt-8 space-y-6">

              {/* Email */}

              <div>

                <label className="block mb-2 font-medium text-slate-700 dark:text-slate-300">
                  Email
                </label>

                <div className="relative">

                  <Mail
                    size={20}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-blue-500"
                  />

                </div>

              </div>

              {/* Password */}

              <div>

                <label className="block mb-2 font-medium text-slate-700 dark:text-slate-300">
                  Password
                </label>

                <div className="relative">

                  <Lock
                    size={20}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter password"
                    className="w-full pl-12 pr-12 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-blue-500"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500"
                  >
                    {showPassword ? (
                      <EyeOff size={20} />
                    ) : (
                      <Eye size={20} />
                    )}
                  </button>

                </div>

              </div>

              {/* Remember */}

              <div className="flex items-center justify-between">

                <label className="flex items-center gap-2 text-slate-600 dark:text-slate-400">

                  <input
                    type="checkbox"
                    className="accent-blue-600"
                  />

                  Remember me

                </label>

                <button
                  type="button"
                  className="text-blue-600 hover:underline"
                >
                  Forgot Password?
                </button>

              </div>

              {/* Button */}

              <Button className="w-full flex items-center justify-center gap-2">

                Login

                <ArrowRight size={18} />

              </Button>

            </form>

            {/* Divider */}

            <div className="flex items-center my-8">

              <div className="flex-1 h-px bg-slate-300 dark:bg-slate-700"></div>

              <span className="px-4 text-slate-500">
                OR
              </span>

              <div className="flex-1 h-px bg-slate-300 dark:bg-slate-700"></div>

            </div>

            {/* Google */}

            <button
              className="
              w-full
              py-3
              rounded-xl
              border
              border-slate-300
              dark:border-slate-700
              hover:bg-slate-100
              dark:hover:bg-slate-800
              transition
              "
            >
              Continue with Google
            </button>

          </motion.div>

        </div>

      </div>

    </section>
  );
};

export default Login;