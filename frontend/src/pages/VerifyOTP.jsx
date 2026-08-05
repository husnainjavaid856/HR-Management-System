import AuthLayout from "../components/auth/AuthLayout";
import VerifyOTPForm from "../components/auth/VerifyOTPForm";

const VerifyOTP = () => {
  return (
    <AuthLayout
      title="Verify OTP"
      subtitle="Enter the 6-digit verification code sent to your email."
    >
      <VerifyOTPForm />
    </AuthLayout>
  );
};

export default VerifyOTP;