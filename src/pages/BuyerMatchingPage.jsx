import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ResponsiveImage from "../components/media/ResponsiveImage";
import SelectionCard from "../components/matching/SelectionCard";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import LoadingCard from "../components/ui/LoadingCard";
import { useAgriFlow } from "../context/AgriFlowContext";
import { buyers } from "../data/buyers";
import { pageImages } from "../data/pageImages";

export default function BuyerMatchingPage() {
  const { selectedBuyer, setSelectedBuyer } = useAgriFlow();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 700);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="grid gap-6">
      <Card className="p-3">
        <ResponsiveImage
          image={pageImages.buyers}
          aspectClassName="aspect-[16/8] md:aspect-[16/7]"
          sizes="100vw"
        />
      </Card>
      <Card>
        <h2 className="text-2xl font-bold text-slate-900">Buyer matching</h2>
        <p className="mt-2 text-slate-600">
          Compare buyers by offered rate and pick the best fit for your produce.
        </p>
      </Card>

      {isLoading ? (
        <LoadingCard message="Finding buyers..." />
      ) : (
        <div className="grid gap-6 lg:grid-cols-3">
          {buyers.map((buyer) => (
            <SelectionCard
              key={buyer.id}
              title={buyer.name}
              subtitle={buyer.market}
              detail={buyer.demand}
              meta={`UGX ${buyer.pricePerKg}/kg`}
              buttonLabel="Select Buyer"
              isSelected={selectedBuyer?.id === buyer.id}
              onSelect={() => setSelectedBuyer(buyer)}
            />
          ))}
        </div>
      )}

      <div className="flex justify-end">
        <Link to="/transport">
          <Button disabled={!selectedBuyer}>Continue to Transport</Button>
        </Link>
      </div>
    </section>
  );
}
