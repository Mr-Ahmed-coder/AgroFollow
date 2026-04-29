import ResponsiveImage from "../components/media/ResponsiveImage";
import Card from "../components/ui/Card";
import { pageImages } from "../data/pageImages";
import ProduceForm from "../components/forms/ProduceForm";

export default function AddProducePage() {
  return (
    <section className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
      <ProduceForm />
      <Card className="p-3">
        <ResponsiveImage
          image={pageImages.produce}
          aspectClassName="aspect-[4/3] md:aspect-[16/10] xl:aspect-[3/4]"
          sizes="(min-width: 1280px) 34vw, (min-width: 768px) 50vw, 100vw"
        />
      </Card>
    </section>
  );
}
