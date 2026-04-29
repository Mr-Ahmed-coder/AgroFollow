import { Navigate, Route, Routes } from "react-router-dom";
import AppShell from "./components/layout/AppShell";
import AddProducePage from "./pages/AddProducePage";
import BuyerMatchingPage from "./pages/BuyerMatchingPage";
import MarketInsightsPage from "./pages/MarketInsightsPage";
import RecommendationPage from "./pages/RecommendationPage";
import SummaryPage from "./pages/SummaryPage";
import TransportMatchingPage from "./pages/TransportMatchingPage";
import WelcomePage from "./pages/WelcomePage";

function App() {
  return (
    <AppShell>
      <Routes>
        <Route path="/" element={<WelcomePage />} />
        <Route path="/produce" element={<AddProducePage />} />
        <Route path="/insights" element={<MarketInsightsPage />} />
        <Route path="/recommendation" element={<RecommendationPage />} />
        <Route path="/buyers" element={<BuyerMatchingPage />} />
        <Route path="/transport" element={<TransportMatchingPage />} />
        <Route path="/summary" element={<SummaryPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AppShell>
  );
}

export default App;
