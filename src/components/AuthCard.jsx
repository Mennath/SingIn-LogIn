

export default function AuthCard({
  title,
  subtitle,
  children,
}) {
  return (
    
    <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg transition-all duration-500 hover:shadow-2xl">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold tracking-tight text-secondary">
          {title}
        </h1>

        <p className="mt-3 text-sm leading-relaxed text-muted">
          {subtitle}
        </p>
      </div>

      {children}
    </div>
  );
}
