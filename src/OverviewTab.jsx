const OverviewTab = () => {
  return (
    <div className="p-6 space-y-8">
      <div>
        <h2 className="text-lg font-semibold text-gray-800 mb-2">
          Strategy Explanation
        </h2>
        <p className="text-gray-600 text-sm leading-relaxed">
          This momentum strategy captures upward price movements by identifying
          breakouts above key resistance levels with volume confirmation. It
          enters positions when strong momentum signals are detected and uses
          trailing stops to protect profits while letting winners run.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <h3 className="font-semibold mb-3">Signal Logic</h3>
          <ul className="list-disc list-inside text-sm text-gray-600 space-y-2">
            <li>Price breakout above 20-day high</li>
            <li>Volume confirmation (2× average volume)</li>
            <li>RSI between 50–70</li>
            <li>Price above 50-day moving average</li>
            <li>Max 3 concurrent positions</li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold mb-3">Risk Controls</h3>
          <ul className="list-disc list-inside text-sm text-gray-600 space-y-2">
            <li>5% stop loss</li>
            <li>15% take profit (3:1 RR)</li>
            <li>Trailing stop after 8%</li>
            <li>2–3% position sizing</li>
            <li>9% portfolio heat limit</li>
          </ul>
        </div>
      </div>

      <p className="text-xs text-gray-400 italic">
        Strategy rules are fixed and executed automatically.
      </p>
    </div>
  );
};

export default OverviewTab;
