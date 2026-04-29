import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ResponsiveImage from "../components/media/ResponsiveImage";
import SelectionCard from "../components/matching/SelectionCard";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import LoadingCard from "../components/ui/LoadingCard";
import { useAgriFlow } from "../context/AgriFlowContext";
import { transporters } from "../data/transporters";
import { pageImages } from "../data/pageImages";

export default function TransportMatchingPage() {
  const { selectedTransport, setSelectedTransport } = useAgriFlow();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 700);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="grid gap-6">
      <Card className="p-3">
        <ResponsiveImage
          image={pageImages.transport}
          aspectClassName="aspect-[16/8] md:aspect-[16/7]"
          sizes="100vw"
        />
      </Card>
      <Card>
        <h2 className="text-2xl font-bold text-slate-900">Transport matching</h2>
        <p className="mt-2 text-slate-600">
          Choose a truck option based on route coverage, price, and pickup timing.
        </p>
      </Card>

      {isLoading ? (
        <LoadingCard message="Loading transport options..." />
      ) : (
        <div className="grid gap-6 lg:grid-cols-3">
          {transporters.map((truck) => (
            <SelectionCard
              key={truck.id}
              title={truck.name}
              subtitle={truck.route}
              detail={truck.eta}
              meta={truck.price}
              buttonLabel="Select Transport"
              isSelected={selectedTransport?.id === truck.id}
              onSelect={() => setSelectedTransport(truck)}
            />
          ))}
        </div>
      )}

      <div className="flex justify-end">
        <Link to="/summary">
          <Button disabled={!selectedTransport}>Continue to Summary</Button>
        </Link>
      </div>
    </section>
  );
}
