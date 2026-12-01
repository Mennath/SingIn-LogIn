
import { useFormik } from "formik";
import { Link } from "react-router-dom";
import AuthInput from "../components/AuthInput";
import AuthButton from "../components/AuthButton";
import AuthCard from "../components/AuthCard";

export default function ForgetPassword() {
  const formik = useFormik({
    initialValues: {
      email: "",
    },

    onSubmit: (values) => {
      console.log("Forget Password Values:", values);
    },
  });

  return (
    <AuthCard
      title="Forgot Password?"
      subtitle="Enter your email address and follow the next steps to reset your password."
    >
      <form onSubmit={formik.handleSubmit} className="space-y-6">

        <AuthInput
          label="Email Address"
          name="email"
          type="email"
          placeholder="Enter your registered email"
          formik={formik}
        />

        <AuthButton>Send Reset Code</AuthButton>

      </form>

      <div className="mt-6 text-center">
        <Link
          to="/verify-otp"
          className="text-sm font-semibold text-primary hover:text-primary-dark"
        >
          Continue to OTP Verification
        </Link>
      </div>

      <p className="mt-6 text-center text-sm text-muted">
        Remember your password?{" "}
        <Link
          to="/login"
          className="font-semibold text-primary"
        >
          Back to Login
        </Link>
      </p>
    </AuthCard>
  );
}
