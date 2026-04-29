import ProgressSteps from "../navigation/ProgressSteps";

export default function AppShell({ children }) {
  return (
    <div className="min-h-screen bg-hero">
      <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-4 py-6 sm:px-6 lg:px-8">
        <header className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-700">
              AgriFlow
            </p>
            <h1 className="text-3xl font-bold text-slate-900">Farmer-first market matching</h1>
          </div>
          <div className="rounded-2xl bg-white/80 px-4 py-3 text-sm text-slate-600 shadow-soft">
            Frontend MVP for produce, buyers, transport, and revenue planning
          </div>
        </header>
        <ProgressSteps />
        <main className="flex-1 py-6">{children}</main>
      </div>
    </div>
  );
}
