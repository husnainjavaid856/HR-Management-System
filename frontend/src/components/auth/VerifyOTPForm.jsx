import { useRef, useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Button from "../common/Button";
import { useNavigate } from "react-router-dom";

const VerifyOTPForm = () => {
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [timer, setTimer] = useState(60);

  const inputs = useRef([]);

  useEffect(() => {
    if (timer === 0) return;

    const interval = setInterval(() => {
      setTimer((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [timer]);

  const handleChange = (value, index) => {
    if (!/^\d?$/.test(value)) return;

    const newOTP = [...otp];
    newOTP[index] = value;
    setOtp(newOTP);

    if (value && index < 5) {
      inputs.current[index + 1].focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (
      e.key === "Backspace" &&
      !otp[index] &&
      index > 0
    ) {
      inputs.current[index - 1].focus();
    }
  };
const navigate = useNavigate();
  const handlePaste = (e) => {
    const paste = e.clipboardData
      .getData("text")
      .slice(0, 6)
      .split("");

    const updated = [...otp];

    paste.forEach((digit, index) => {
      if (/^\d$/.test(digit)) {
        updated[index] = digit;
      }
    });

    setOtp(updated);

    const next =
      Math.min(paste.length, 5);

    inputs.current[next].focus();

    e.preventDefault();
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    navigate("/reset-password");
  };

  const resendOTP = () => {
    setTimer(60);
    console.log("OTP Resent");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-8"
    >
      <div
        className="flex justify-between gap-3"
        onPaste={handlePaste}
      >
        {otp.map((digit, index) => (
          <input
            key={index}
            ref={(el) => (inputs.current[index] = el)}
            value={digit}
            onChange={(e) =>
              handleChange(e.target.value, index)
            }
            onKeyDown={(e) =>
              handleKeyDown(e, index)
            }
            maxLength={1}
            className="
            w-14
            h-14
            rounded-xl
            border
            border-slate-300
            dark:border-slate-700
            bg-white
            dark:bg-slate-900
            text-center
            text-xl
            font-bold
            text-slate-900
            dark:text-white
            focus:ring-2
            focus:ring-blue-500
            outline-none
            transition
            "
          />
        ))}
      </div>

      <Button
        type="submit"
        className="w-full justify-center"
      >
        Verify Code
      </Button>

      <div className="text-center">
        {timer > 0 ? (
          <p className="text-slate-500">
            Resend code in{" "}
            <span className="font-semibold text-blue-600">
              {timer}s
            </span>
          </p>
        ) : (
          <button
            type="button"
            onClick={resendOTP}
            className="font-semibold text-blue-600 hover:underline"
          >
            Resend Code
          </button>
        )}
      </div>

      <Link
        to="/login"
        className="
        block
        text-center
        font-medium
        text-blue-600
        hover:underline
        "
      >
        Back to Login
      </Link>
    </form>
  );
};

export default VerifyOTPForm;