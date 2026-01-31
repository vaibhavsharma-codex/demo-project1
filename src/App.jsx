import './App.css'
import { useState } from "react";
import StrategyHeader from "./StrategyHeader";
import StrategySummaryCards from "./StrategySummaryCards";
import StrategyTabs from "./StrategyTabs";
import OverviewTab from "./OverviewTab";

  const App = () => {
  const [activeTab, setActiveTab] = useState("overview");

  const renderActiveTab = () => {
    switch (activeTab) {
      case "overview":
        return <OverviewTab />;
      case "performance":
        return <div className="p-6">Performance Content (coming)</div>;
      case "trades":
        return <div className="p-6">Trades Content (coming)</div>;
      case "positions":
        return <div className="p-6">Positions Content (coming)</div>;
      case "risk":
        return <div className="p-6">Risk Content (coming)</div>;
      case "backtest":
        return <div className="p-6">Backtest Details (coming)</div>;
      default:
        return null;
    }
  };

  return (
    <div className="flex-1 bg-gray-50 min-h-screen p-4 md:p-8">
      <StrategyHeader />
      <StrategySummaryCards />
      <StrategyTabs activeTab={activeTab} setActiveTab={setActiveTab} />
      <div className="bg-white rounded-xl shadow-sm border mt-6">
        {renderActiveTab()}
      </div>
    </div>
  );
};

export default App;

