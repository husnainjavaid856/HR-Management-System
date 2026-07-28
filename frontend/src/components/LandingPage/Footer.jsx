import { FaGithub, FaLinkedin, FaXTwitter } from "react-icons/fa6";
// import { FaFacebook } from "react-icons/fa6"; // re-add when Facebook link is ready
import { Mail, Phone, MapPin } from "lucide-react";

import Container from "../common/Container";

const quickLinks = ["Home", "Features", "How It Works", /* "Testimonials", */ "FAQ"];

const productLinks = [
  "Employee Management",
  "Attendance",
  "Leave Management",
  "Payroll",
  "Analytics",
];

const socialLinks = [
  { icon: FaGithub, label: "GitHub", href: "#" },
  { icon: FaLinkedin, label: "LinkedIn", href: "#" },
  // { icon: FaFacebook, label: "Facebook", href: "#" },
  { icon: FaXTwitter, label: "X (Twitter)", href: "#" },
];

const Footer = () => {
  return (
    <footer className="bg-slate-100 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 transition-colors duration-300">
      <Container>
        {/* Top Footer */}
        <div className="py-16 grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* Company */}
          <div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-linear-to-r from-blue-600 to-cyan-500 flex items-center justify-center text-white font-bold text-xl shadow-lg">
                HR
              </div>
              <div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                  HR Management
                </h2>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Employee Portal
                </p>
              </div>
            </div>

            <p className="mt-6 leading-7 text-slate-600 dark:text-slate-400">
              Simplify HR operations with one secure platform for employee
              management, attendance, payroll, leave requests, and performance
              tracking.
            </p>

            {/* Social Icons */}
            <div className="flex gap-4 mt-6">
              {socialLinks.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-11 h-11 rounded-full bg-white dark:bg-slate-900 border border-slate-200
                    dark:border-slate-700 flex items-center justify-center hover:bg-blue-600
                    hover:text-white transition-all duration-300"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-6">
              Quick Links
            </h3>
            <ul className="space-y-4">
              {quickLinks.map((item) => (
                <li key={item}>
                  <a 
                    href={`#${item.toLowerCase().replace(/\s+/g, "-")}`}
                    className="text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-300"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Product */}
          <div>
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-6">
              Product
            </h3>
            <ul className="space-y-4">
              {productLinks.map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-300"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-6">
              Contact Us
            </h3>
            <div className="space-y-5">
              <div className="flex items-start gap-3">
                <Mail className="text-blue-600 mt-1 shrink-0" size={20} />
                <p className="text-slate-600 dark:text-slate-400">
                  support@hrmanagement.com
                </p>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="text-blue-600 mt-1 shrink-0" size={20} />
                <p className="text-slate-600 dark:text-slate-400">
                  +1 (555) 123-4567
                </p>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="text-blue-600 mt-1 shrink-0" size={20} />
                <p className="text-slate-600 dark:text-slate-400">
                  New York, United States
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-slate-200 dark:border-slate-800 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 dark:text-slate-400 text-center md:text-left">
            © {new Date().getFullYear()} HR Management System. All rights reserved.
          </p>

          <div className="flex gap-6">
            <a href="#" className="text-slate-500 hover:text-blue-600 transition-all">
              Privacy Policy
            </a>
            <a href="#" className="text-slate-500 hover:text-blue-600 transition-all">
              Terms of Service
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;