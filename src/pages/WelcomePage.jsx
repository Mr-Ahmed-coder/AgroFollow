import { Link } from "react-router-dom";
import ResponsiveImage from "../components/media/ResponsiveImage";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import { pageImages } from "../data/pageImages";

export default function WelcomePage() {
  return (
    <section className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
      <Card className="flex flex-col justify-between overflow-hidden bg-slate-900 text-white">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sun">
            Smarter farm-to-market decisions
          </p>
          <h2 className="mt-4 text-4xl font-bold leading-tight sm:text-5xl">
            Move produce faster, choose better buyers, and plan transport with confidence.
          </h2>
          <p className="mt-6 max-w-xl text-base leading-7 text-slate-300">
            AgriFlow helps farmers compare market prices, get a simple selling recommendation,
            match with buyers, and line up transport in one smooth workflow.
          </p>
        </div>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link to="/produce">
            <Button>Start Your Flow</Button>
          </Link>
          <Link to="/insights">
            <Button variant="secondary">Preview Market Insights</Button>
          </Link>
        </div>
      </Card>

      <div className="grid gap-6">
        <Card className="p-3">
          <ResponsiveImage
            image={pageImages.welcome}
            priority
            aspectClassName="aspect-[5/4] sm:aspect-[16/10]"
            sizes="(min-width: 1024px) 32vw, (min-width: 640px) 50vw, 100vw"
          />
        </Card>
        <Card>
          <h3 className="text-xl font-bold text-slate-900">What this MVP covers</h3>
          <div className="mt-4 grid gap-3 text-sm text-slate-600">
            <p>Produce capture with validation</p>
            <p>Static market insights for Kampala, Jinja, and Mbale</p>
            <p>Rule-based sell or wait recommendation</p>
            <p>Buyer and truck matching with summary confirmation</p>
          </div>
        </Card>
        <Card className="bg-brand-500 text-white">
          <h3 className="text-xl font-bold">Built for responsive use</h3>
          <p className="mt-3 text-sm leading-6 text-brand-50">
            Farmers, field agents, and coordinators can use the same interface from mobile,
            tablet, or desktop.
          </p>
        </Card>
      </div>
    </section>
  );
}
