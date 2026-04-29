export default function Button({
  children,
  className = "",
  variant = "primary",
  ...props
}) {
  const variants = {
    primary:
      "bg-brand-500 text-white hover:bg-brand-600 focus-visible:outline-brand-600",
    secondary:
      "bg-white text-brand-700 ring-1 ring-brand-200 hover:bg-brand-50 focus-visible:outline-brand-600",
    ghost:
      "bg-transparent text-brand-700 hover:bg-brand-100 focus-visible:outline-brand-600",
  };

  return (
    <button
      className={`inline-flex items-center justify-center rounded-2xl px-5 py-3 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
