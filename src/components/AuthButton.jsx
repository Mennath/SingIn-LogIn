
export default function AuthButton({
  children,
  type = "submit",
}) {
  return (
    <button
      type={type}
      className="w-full rounded-lg bg-primary px-4 py-3 font-semibold text-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02] hover:shadow-xl active:scale-95"
    >
      {children}
    </button>
  );
}
