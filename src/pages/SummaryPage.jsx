import { useState } from "react";
import { Link } from "react-router-dom";
import ResponsiveImage from "../components/media/ResponsiveImage";
import { useAgriFlow } from "../context/AgriFlowContext";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import { pageImages } from "../data/pageImages";

export default function SummaryPage() {
  const {
    produce,
    selectedBuyer,
    selectedTransport,
    estimatedRevenue,
    isConfirmed,
    setIsConfirmed,
    resetFlow,
  } = useAgriFlow();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleConfirm = () => {
    setIsSubmitting(true);

    setTimeout(() => {
      setIsConfirmed(true);
      setIsSubmitting(false);
    }, 900);
  };

  return (
    <section className="mx-auto grid max-w-5xl gap-6">
      <Card className="p-3">
        <ResponsiveImage
          image={pageImages.summary}
          aspectClassName="aspect-[16/8] md:aspect-[16/7]"
          sizes="100vw"
        />
      </Card>
      <Card>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Summary</h2>
            <p className="mt-2 text-slate-600">
              Review the selected buyer and transport before final confirmation.
            </p>
          </div>
          {isConfirmed ? (
            <span className="rounded-full bg-brand-100 px-4 py-2 text-sm font-semibold text-brand-700">
              Confirmed
            </span>
          ) : null}
        </div>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <h3 className="text-lg font-bold text-slate-900">Produce details</h3>
          <div className="mt-4 grid gap-4 text-sm sm:grid-cols-2">
            <div>
              <p className="text-slate-500">Crop</p>
              <p className="font-semibold text-slate-900">{produce.crop || "Not provided"}</p>
            </div>
            <div>
              <p className="text-slate-500">Quantity</p>
              <p className="font-semibold text-slate-900">
                {produce.quantity ? `${produce.quantity} kg` : "Not provided"}
              </p>
            </div>
            <div>
              <p className="text-slate-500">Location</p>
              <p className="font-semibold text-slate-900">{produce.location || "Not provided"}</p>
            </div>
            <div>
              <p className="text-slate-500">Estimated revenue</p>
              <p className="font-semibold text-slate-900">
                {estimatedRevenue ? `UGX ${estimatedRevenue.toLocaleString()}` : "UGX 0"}
              </p>
            </div>
          </div>
        </Card>

        <Card>
          <h3 className="text-lg font-bold text-slate-900">Selected partners</h3>
          <div className="mt-4 grid gap-4 text-sm">
            <div>
              <p className="text-slate-500">Buyer</p>
              <p className="font-semibold text-slate-900">
                {selectedBuyer
                  ? `${selectedBuyer.name} (${selectedBuyer.market})`
                  : "No buyer selected"}
              </p>
            </div>
            <div>
              <p className="text-slate-500">Buyer price</p>
              <p className="font-semibold text-slate-900">
                {selectedBuyer ? `UGX ${selectedBuyer.pricePerKg}/kg` : "Not selected"}
              </p>
            </div>
            <div>
              <p className="text-slate-500">Transport</p>
              <p className="font-semibold text-slate-900">
                {selectedTransport ? selectedTransport.name : "No transport selected"}
              </p>
            </div>
            <div>
              <p className="text-slate-500">Route and price</p>
              <p className="font-semibold text-slate-900">
                {selectedTransport
                  ? `${selectedTransport.route} | ${selectedTransport.price}`
                  : "Not selected"}
              </p>
            </div>
          </div>
        </Card>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
        <Button variant="secondary" onClick={resetFlow}>
          Reset Flow
        </Button>
        <Link to="/produce">
          <Button variant="ghost">Edit Produce</Button>
        </Link>
        <Button
          onClick={handleConfirm}
          disabled={!selectedBuyer || !selectedTransport || isSubmitting}
        >
          {isSubmitting ? "Confirming..." : "Confirm Match"}
        </Button>
      </div>
    </section>
  );
}
