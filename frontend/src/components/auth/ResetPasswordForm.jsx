import { useState } from "react";
import { Eye, EyeOff, Lock } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import Button from "../common/Button";

const ResetPasswordForm = () => {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    // Backend API later

    alert("Password changed successfully!");

    navigate("/login");
  };

  const getStrength = () => {
    if (password.length < 6)
      return {
        text: "Weak",
        color: "text-red-500",
      };

    if (password.length < 10)
      return {
        text: "Medium",
        color: "text-yellow-500",
      };

    return {
      text: "Strong",
      color: "text-green-500",
    };
  };

  const strength = getStrength();

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6"
    >
      {/* New Password */}

      <div>

        <label className="block mb-2 font-medium text-slate-700 dark:text-slate-300">
          New Password
        </label>

        <div className="relative">

          <Lock
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            type={showPassword ? "text" : "password"}
            placeholder="New Password"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
            required
            className="
            w-full
            pl-12
            pr-12
            py-3
            rounded-xl
            border
            border-slate-300
            dark:border-slate-700
            bg-white
            dark:bg-slate-900
            text-slate-900
            dark:text-white
            focus:ring-2
            focus:ring-blue-500
            outline-none
            "
          />

          <button
            type="button"
            onClick={() =>
              setShowPassword(!showPassword)
            }
            className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500"
          >
            {showPassword ? (
              <EyeOff size={20} />
            ) : (
              <Eye size={20} />
            )}
          </button>

        </div>

        <p className={`mt-2 text-sm ${strength.color}`}>
          Password Strength: {strength.text}
        </p>

      </div>

      {/* Confirm Password */}

      <div>

        <label className="block mb-2 font-medium text-slate-700 dark:text-slate-300">
          Confirm Password
        </label>

        <div className="relative">

          <Lock
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            type={showConfirm ? "text" : "password"}
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={(e) =>
              setConfirmPassword(e.target.value)
            }
            required
            className="
            w-full
            pl-12
            pr-12
            py-3
            rounded-xl
            border
            border-slate-300
            dark:border-slate-700
            bg-white
            dark:bg-slate-900
            text-slate-900
            dark:text-white
            focus:ring-2
            focus:ring-blue-500
            outline-none
            "
          />

          <button
            type="button"
            onClick={() =>
              setShowConfirm(!showConfirm)
            }
            className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500"
          >
            {showConfirm ? (
              <EyeOff size={20} />
            ) : (
              <Eye size={20} />
            )}
          </button>

        </div>

      </div>

      <Button
        type="submit"
        className="w-full justify-center"
      >
        Reset Password
      </Button>

      <Link
        to="/login"
        className="block text-center text-blue-600 hover:underline"
      >
        Back to Login
      </Link>

    </form>
  );
};

export default ResetPasswordForm;