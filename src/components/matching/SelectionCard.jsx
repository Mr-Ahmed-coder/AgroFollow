import Button from "../ui/Button";
import Card from "../ui/Card";

export default function SelectionCard({
  title,
  subtitle,
  detail,
  meta,
  buttonLabel,
  onSelect,
  isSelected,
}) {
  return (
    <Card className={isSelected ? "border-brand-500 ring-2 ring-brand-200" : ""}>
      <div className="flex h-full flex-col justify-between gap-5">
        <div>
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="text-xl font-bold text-slate-900">{title}</h3>
              <p className="mt-1 text-sm font-medium text-brand-700">{subtitle}</p>
            </div>
            {isSelected ? (
              <span className="rounded-full bg-brand-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-brand-700">
                Selected
              </span>
            ) : null}
          </div>
          <p className="mt-4 text-sm text-slate-600">{detail}</p>
        </div>
        <div className="flex items-center justify-between gap-4">
          <span className="text-sm font-semibold text-slate-700">{meta}</span>
          <Button onClick={onSelect} variant={isSelected ? "secondary" : "primary"}>
            {buttonLabel}
          </Button>
        </div>
      </div>
    </Card>
  );
}
