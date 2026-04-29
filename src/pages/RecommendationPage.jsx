import { Link } from "react-router-dom";
import { useAgriFlow } from "../context/AgriFlowContext";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";

export default function RecommendationPage() {
  const { produce, recommendation } = useAgriFlow();
  const hasProduce = Boolean(produce.crop && produce.quantity && produce.location);

  return (
    <section className="mx-auto grid max-w-4xl gap-6">
      <Card className={recommendation === "WAIT" ? "bg-amber-50" : "bg-green-50"}>
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-brand-700">
          Recommendation
        </p>
        <h2 className="mt-4 text-4xl font-bold text-slate-900">{recommendation}</h2>
        <p className="mt-4 max-w-2xl text-slate-600">
          Rule logic: AgriFlow shows <strong>WAIT</strong> when the crop is maize and quantity is
          at least 1000 kg. All other produce entries return <strong>SELL NOW</strong>.
        </p>
      </Card>

      <Card>
        <h3 className="text-xl font-bold text-slate-900">Your current produce data</h3>
        {hasProduce ? (
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            <div>
              <p className="text-sm text-slate-500">Crop</p>
              <p className="font-semibold text-slate-900">{produce.crop}</p>
            </div>
            <div>
              <p className="text-sm text-slate-500">Quantity</p>
              <p className="font-semibold text-slate-900">{produce.quantity} kg</p>
            </div>
            <div>
              <p className="text-sm text-slate-500">Location</p>
              <p className="font-semibold text-slate-900">{produce.location}</p>
            </div>
          </div>
        ) : (
          <p className="mt-4 text-slate-600">
            No produce has been entered yet. You can still preview the workflow, but the summary
            will be more useful after adding produce details.
          </p>
        )}
      </Card>

      <div className="flex justify-end">
        <Link to="/buyers">
          <Button>Continue to Buyer Matching</Button>
        </Link>
      </div>
    </section>
  );
}
