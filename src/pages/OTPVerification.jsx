
import { useFormik } from "formik";
import { Link } from "react-router-dom";
import AuthButton from "../components/AuthButton";
import AuthCard from "../components/AuthCard";

export default function OTPVerification() {
  const formik = useFormik({
    initialValues: {
      otp: "",
    },

    onSubmit: (values) => {
      console.log("OTP Values:", values);
    },
  });

  return (
    <AuthCard
      title="Verify Your Account"
      subtitle="Enter the 6-digit verification code to continue."
    >
      <form onSubmit={formik.handleSubmit} className="space-y-6">

        <div className="flex flex-col gap-3">
          <label
            htmlFor="otp"
            className="text-sm font-semibold text-secondary"
          >
            Verification Code
          </label>

          <input
            id="otp"
            name="otp"
            type="text"
            inputMode="numeric"
            maxLength={6}
            placeholder="000000"
            value={formik.values.otp}
            onChange={formik.handleChange}
            className="w-full rounded-input border border-border bg-surface px-4 py-4 text-center text-2xl font-bold tracking-widest text-secondary outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 placeholder:text-muted"
          />
        </div>

        <AuthButton>Verify Code</AuthButton>

      </form>

      <p className="mt-6 text-center text-sm text-muted">
        Didn't receive the code?{" "}
        <button
          type="button"
          className="font-semibold text-primary"
          onClick={() => console.log("Resend OTP")}
        >
          Resend Code
        </button>
      </p>

      <div className="mt-6 text-center">
        <Link
          to="/reset-password"
          className="text-sm font-semibold text-primary hover:text-primary-dark"
        >
          Continue to Reset Password
        </Link>
      </div>

    </AuthCard>
  );
}
