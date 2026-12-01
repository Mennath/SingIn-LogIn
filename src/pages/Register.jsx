
import { useFormik } from "formik";
import { Link } from "react-router-dom";
import AuthInput from "../components/AuthInput";
import AuthButton from "../components/AuthButton";
import AuthCard from "../components/AuthCard";

export default function Register() {
  const formik = useFormik({
    initialValues: {
      fullName: "",
      email: "",
      password: "",
      confirmPassword: "",
    },

    onSubmit: (values) => {
      console.log("Register Values:", values);
    },
  });

  return (
    <AuthCard
      title="Create Account"
      subtitle="Create your account and get started today."
    >
      <form onSubmit={formik.handleSubmit} className="space-y-4">

        <AuthInput
          label="Full Name"
          name="fullName"
          placeholder="Enter your full name"
          formik={formik}
        />

        <AuthInput
          label="Email Address"
          name="email"
          type="email"
          placeholder="Enter your email"
          formik={formik}
        />

        <AuthInput
          label="Password"
          name="password"
          type="password"
          placeholder="Create a password"
          formik={formik}
        />

        <AuthInput
          label="Confirm Password"
          name="confirmPassword"
          type="password"
          placeholder="Confirm your password"
          formik={formik}
        />

        <AuthButton>Create Account</AuthButton>

      </form>

      <p className="mt-6 text-center text-sm text-muted">
        Already have an account?{" "}
        <Link
          to="/login"
          className="font-semibold text-primary"
        >
          Login
        </Link>
      </p>
    </AuthCard>
  );
}
