import AuthLayout from "../components/auth/AuthLayout";
import ResetPasswordForm from "../components/auth/ResetPasswordForm";

const ResetPassword = () => {
  return (
    <AuthLayout
      title="Reset Password"
      subtitle="Create a strong password to secure your account."
    >
      <ResetPasswordForm />
    </AuthLayout>
  );
};

export default ResetPassword;