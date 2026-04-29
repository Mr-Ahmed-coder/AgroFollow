import { NavLink } from "react-router-dom";

const steps = [
  { label: "Welcome", path: "/" },
  { label: "Produce", path: "/produce" },
  { label: "Insights", path: "/insights" },
  { label: "Decision", path: "/recommendation" },
  { label: "Buyers", path: "/buyers" },
  { label: "Transport", path: "/transport" },
  { label: "Summary", path: "/summary" },
];

export default function ProgressSteps() {
  return (
    <nav className="overflow-x-auto rounded-3xl border border-white/60 bg-white/75 p-3 shadow-soft backdrop-blur">
      <div className="flex min-w-max gap-2">
        {steps.map((step) => (
          <NavLink
            key={step.path}
            to={step.path}
            className={({ isActive }) =>
              `rounded-2xl px-4 py-2 text-sm font-medium transition ${
                isActive
                  ? "bg-brand-500 text-white"
                  : "bg-brand-50 text-brand-700 hover:bg-brand-100"
              }`
            }
          >
            {step.label}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
