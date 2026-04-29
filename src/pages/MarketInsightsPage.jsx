import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ResponsiveImage from "../components/media/ResponsiveImage";
import PriceCard from "../components/market/PriceCard";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import LoadingCard from "../components/ui/LoadingCard";
import { marketPrices } from "../data/marketPrices";
import { pageImages } from "../data/pageImages";

export default function MarketInsightsPage() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 700);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="grid gap-6">
      <Card className="p-3">
        <ResponsiveImage
          image={pageImages.insights}
          aspectClassName="aspect-[16/8] md:aspect-[16/7]"
          sizes="100vw"
        />
      </Card>
      <Card>
        <h2 className="text-2xl font-bold text-slate-900">Market insights</h2>
        <p className="mt-2 text-slate-600">
          Current static market snapshots show slightly improving buyer activity across the key
          cities.
        </p>
        <p className="mt-4 rounded-2xl bg-brand-50 px-4 py-3 text-sm font-medium text-brand-700">
          Trend message: Kampala currently offers the strongest price momentum, while Jinja and
          Mbale remain stable with moderate upside.
        </p>
      </Card>

      {isLoading ? (
        <LoadingCard message="Loading market cards..." />
      ) : (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {marketPrices.map((market) => (
            <PriceCard key={market.city} {...market} />
          ))}
        </div>
      )}

      <div className="flex justify-end">
        <Link to="/recommendation">
          <Button>Continue to Recommendation</Button>
        </Link>
      </div>
    </section>
  );
}
