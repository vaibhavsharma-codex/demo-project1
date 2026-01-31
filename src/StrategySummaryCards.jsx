const Card = ({ label, value, color }) => (
  <div className="bg-white border rounded-xl p-5 shadow-sm">
    <p className="text-sm text-gray-500 mb-2">{label}</p>
    <p className={`text-lg font-semibold ${color}`}>{value}</p>
  </div>
);

const StrategySummaryCards = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      <Card
        label="Strategy Type"
        value="Momentum (Intraday)"
        color="text-indigo-600"
      />
      <Card
        label="Assets Traded"
        value="INFY (Equity)"
        color="text-amber-600"
      />
      <Card label="Timeframe" value="15-min" color="text-red-500" />
      <Card
        label="Execution Status"
        value="Live Deployed"
        color="text-emerald-600"
      />
    </div>
  );
};

export default StrategySummaryCards;
