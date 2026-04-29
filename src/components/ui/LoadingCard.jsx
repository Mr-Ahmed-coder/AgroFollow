import Card from "./Card";

export default function LoadingCard({ message = "Loading..." }) {
  return (
    <Card className="flex min-h-40 items-center justify-center">
      <div className="flex items-center gap-3 text-slate-600">
        <span className="h-3 w-3 animate-pulse rounded-full bg-brand-500" />
        <span className="text-sm font-medium">{message}</span>
      </div>
    </Card>
  );
}
