
import { useFormik } from "formik";
import { Link } from "react-router-dom";
import AuthInput from "../components/AuthInput";
import AuthButton from "../components/AuthButton";
import AuthCard from "../components/AuthCard";

export default function ResetPassword() {
  const formik = useFormik({
    initialValues: {
      password: "",
      confirmPassword: "",
    },

    onSubmit: (values) => {
      console.log("Reset Password Values:", values);
    },
  });

  return (
    <AuthCard
      title="Reset Password"
      subtitle="Create a new password for your account."
    >
      <form onSubmit={formik.handleSubmit} className="space-y-5">

        <AuthInput
          label="New Password"
          name="password"
          type="password"
          placeholder="Enter new password"
          formik={formik}
        />

        <AuthInput
          label="Confirm New Password"
          name="confirmPassword"
          type="password"
          placeholder="Confirm new password"
          formik={formik}
        />

        <AuthButton>Reset Password</AuthButton>

      </form>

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
