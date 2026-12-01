
import { useFormik } from "formik";
import { Link } from "react-router-dom";
import AuthInput from "../components/AuthInput";
import AuthButton from "../components/AuthButton";
import AuthCard from "../components/AuthCard";

export default function Login() {
  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
      remember: false,
    },

    onSubmit: (values) => {
      console.log("Login Values:", values);
    },
  });

  return (
    <AuthCard
      title="Welcome Back"
      subtitle="Enter your details to access your account."
    >
      <form onSubmit={formik.handleSubmit} className="space-y-5">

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
          placeholder="Enter your password"
          formik={formik}
        />

        <div className="flex items-center justify-between gap-2 text-sm">
          <label className="flex items-center gap-2 text-muted">
            <input
              type="checkbox"
              name="remember"
              checked={formik.values.remember}
              onChange={formik.handleChange}
              className="accent-primary"
            />
            Remember me
          </label>

          <Link
            to="/forget-password"
            className="font-semibold text-primary hover:text-primary-dark"
          >
            Forgot Password?
          </Link>
        </div>

        <AuthButton>Login</AuthButton>

      </form>

      <p className="mt-8 text-center text-sm text-muted">
        Don't have an account?{" "}
        <Link
          to="/register"
          className="font-semibold text-primary hover:text-primary-dark"
        >
          Create Account
        </Link>
      </p>
    </AuthCard>
  );
}
