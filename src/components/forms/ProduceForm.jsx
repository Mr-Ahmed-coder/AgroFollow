import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAgriFlow } from "../../context/AgriFlowContext";
import Button from "../ui/Button";
import Card from "../ui/Card";
import FormField from "../ui/FormField";

export default function ProduceForm() {
  const navigate = useNavigate();
  const { produce, setProduce, setSelectedBuyer, setSelectedTransport, setIsConfirmed } = useAgriFlow();
  const [errors, setErrors] = useState({});

  const handleChange = (event) => {
    const { name, value } = event.target;
    setProduce((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const nextErrors = {};

    if (!produce.crop.trim()) nextErrors.crop = "Crop is required.";
    if (!produce.quantity || Number(produce.quantity) <= 0) {
      nextErrors.quantity = "Enter a valid quantity greater than zero.";
    }
    if (!produce.location.trim()) nextErrors.location = "Location is required.";

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) return;

    setSelectedBuyer(null);
    setSelectedTransport(null);
    setIsConfirmed(false);
    navigate("/insights");
  };

  return (
    <Card className="mx-auto max-w-3xl">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-slate-900">Add your produce</h2>
        <p className="mt-2 text-slate-600">
          Tell AgriFlow what you have so we can match you to buyers and transport.
        </p>
      </div>

      <form className="grid gap-5" onSubmit={handleSubmit} noValidate>
        <FormField label="Crop" error={errors.crop} name="crop">
          <input
            name="crop"
            value={produce.crop}
            onChange={handleChange}
            placeholder="e.g. Maize"
            className="rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-brand-500"
          />
        </FormField>

        <FormField label="Quantity (kg)" error={errors.quantity} name="quantity">
          <input
            name="quantity"
            type="number"
            min="1"
            value={produce.quantity}
            onChange={handleChange}
            placeholder="e.g. 1500"
            className="rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-brand-500"
          />
        </FormField>

        <FormField label="Location" error={errors.location} name="location">
          <input
            name="location"
            value={produce.location}
            onChange={handleChange}
            placeholder="e.g. Masaka"
            className="rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-brand-500"
          />
        </FormField>

        <div className="flex justify-end pt-2">
          <Button type="submit">Continue to Market Insights</Button>
        </div>
      </form>
    </Card>
  );
}
