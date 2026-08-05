import { Mail, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import Button from "../common/Button";
import { useNavigate } from "react-router-dom";

const ForgotPasswordForm = () => {
  const handleSubmit = (e) => {
    e.preventDefault();

    // API Call will be added later
    navigate("/verify-otp");
  };
  const navigate = useNavigate();

  return (
    <form onSubmit={handleSubmit} className="space-y-6">

      {/* Email */}

      <div>

        <label className="block mb-2 font-medium text-slate-700 dark:text-slate-300">
          Email Address
        </label>

        <div className="relative">

          <Mail
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            type="email"
            placeholder="Enter your email"
            required
            className="
            w-full
            pl-12
            pr-4
            py-3
            rounded-xl
            border
            border-slate-300
            dark:border-slate-700
            bg-white
            dark:bg-slate-900
            text-slate-900
            dark:text-white
            placeholder:text-slate-400
            outline-none
            focus:ring-2
            focus:ring-blue-500
            transition-all
            "
          />

        </div>

      </div>

      {/* Button */}

      <Button
        type="submit"
        className="w-full justify-center"
      >
        Send Verification Code
      </Button>

      {/* Back */}

      <Link
        to="/login"
        className="
        flex
        items-center
        justify-center
        gap-2
        text-blue-600
        hover:text-blue-700
        font-medium
        transition
        "
      >
        <ArrowLeft size={18} />
        Back to Login
      </Link>

    </form>
  );
};

export default ForgotPasswordForm;