
import { Outlet, Link } from "react-router-dom";

export default function AuthLayout() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-background lg:grid lg:grid-cols-2">

      {/* Animated Background */}
      <div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 animate-blob rounded-full bg-primary/20 blur-3xl" />

      <div className="pointer-events-none absolute -bottom-32 -right-32 h-96 w-96 animate-blob rounded-full bg-purple-400/20 blur-3xl [animation-delay:2s]" />

      {/* Left Side */}
      <div className="relative z-10 hidden items-center justify-center overflow-hidden bg-primary p-12 text-white lg:flex">

        <div className="absolute -right-20 -top-20 h-64 w-64 animate-float rounded-full border border-white/20" />

        <div className="absolute -bottom-20 -left-20 h-72 w-72 animate-float rounded-full border border-white/20 [animation-delay:1s]" />

        <div className="max-w-md animate-slide-up">

          <div className="mb-8 flex items-center gap-3">
            <div className="flex size-12 animate-float items-center justify-center rounded-card bg-white text-2xl font-bold text-primary">
              A
            </div>

            <span className="text-2xl font-bold">
              AuthFlow
            </span>
          </div>

          <h2 className="text-4xl font-bold leading-tight">
            Welcome to your new experience.
          </h2>

          <p className="mt-6 text-base leading-relaxed text-white/80">
            Manage your account securely with a simple
            and friendly authentication experience.
          </p>

          <div className="mt-12 rounded-card border border-white/20 bg-white/10 p-6 backdrop-blur-sm transition duration-500 hover:-translate-y-2 hover:bg-white/20">
            <p className="text-lg font-medium">
              "Simple, clean and easy to use."
            </p>

            <p className="mt-3 text-sm text-white/70">
              Your account experience starts here.
            </p>
          </div>

        </div>
      </div>

      {/* Right Side */}
      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-4 py-10 sm:px-8">

        <Link
          to="/login"
          className="mb-8 animate-fade-in text-xl font-bold text-primary transition hover:scale-110 lg:hidden"
        >
          AuthFlow
        </Link>

        <div className="w-full animate-slide-up">
          <Outlet />
        </div>

        <p className="mt-8 text-center text-xs text-muted">
          © 2026 AuthFlow. All rights reserved.
        </p>

      </div>
    </div>
  );
}
