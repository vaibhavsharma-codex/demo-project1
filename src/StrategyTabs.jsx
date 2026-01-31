const tabs = [
  { id: "overview", label: "Overview" },
  { id: "performance", label: "Performance" },
  { id: "trades", label: "Trades" },
  { id: "positions", label: "Positions" },
  { id: "risk", label: "Risk" },
  { id: "backtest", label: "Backtest Details" },
];

const StrategyTabs = ({ activeTab, setActiveTab }) => {
  return (
    <div className="flex overflow-x-auto border-b bg-white rounded-t-xl">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => setActiveTab(tab.id)}
          className={`px-5 py-3 text-sm font-medium whitespace-nowrap
            ${
              activeTab === tab.id
                ? "border-b-2 border-emerald-500 text-emerald-600"
                : "text-gray-500"
            }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
};

export default StrategyTabs;
