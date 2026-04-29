import { createContext, useContext, useMemo, useState } from "react";

const initialProduce = {
  crop: "",
  quantity: "",
  location: "",
};

const AgriFlowContext = createContext(null);

export function AgriFlowProvider({ children }) {
  const [produce, setProduce] = useState(initialProduce);
  const [selectedBuyer, setSelectedBuyer] = useState(null);
  const [selectedTransport, setSelectedTransport] = useState(null);
  const [isConfirmed, setIsConfirmed] = useState(false);

  const estimatedRevenue =
    produce.quantity && selectedBuyer
      ? Number(produce.quantity) * selectedBuyer.pricePerKg
      : 0;

  const recommendation =
    produce.crop.toLowerCase() === "maize" && Number(produce.quantity) >= 1000
      ? "WAIT"
      : "SELL NOW";

  const resetFlow = () => {
    setProduce(initialProduce);
    setSelectedBuyer(null);
    setSelectedTransport(null);
    setIsConfirmed(false);
  };

  const value = useMemo(
    () => ({
      produce,
      setProduce,
      selectedBuyer,
      setSelectedBuyer,
      selectedTransport,
      setSelectedTransport,
      estimatedRevenue,
      recommendation,
      isConfirmed,
      setIsConfirmed,
      resetFlow,
    }),
    [produce, selectedBuyer, selectedTransport, estimatedRevenue, recommendation, isConfirmed]
  );

  return <AgriFlowContext.Provider value={value}>{children}</AgriFlowContext.Provider>;
}

export function useAgriFlow() {
  const context = useContext(AgriFlowContext);

  if (!context) {
    throw new Error("useAgriFlow must be used within AgriFlowProvider");
  }

  return context;
}
