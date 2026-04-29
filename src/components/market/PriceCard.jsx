import Card from "../ui/Card";

export default function PriceCard({ city, price, trend, note }) {
  return (
    <Card className="h-full">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-brand-700">
            {city}
          </p>
          <h3 className="mt-3 text-2xl font-bold text-slate-900">{price}</h3>
        </div>
        <span className="rounded-full bg-brand-100 px-3 py-1 text-sm font-semibold text-brand-700">
          {trend}
        </span>
      </div>
      <p className="mt-4 text-sm leading-6 text-slate-600">{note}</p>
    </Card>
  );
}
