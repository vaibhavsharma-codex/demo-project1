const StrategyHeader = () => {
  return (
    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
      <div>
        <h1 className="text-2xl font-semibold text-gray-800">
          Stretus Momentum Starter
        </h1>
        <p className="text-sm text-gray-500">NFTY50</p>
      </div>

      <button className="bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-2 rounded-lg font-medium transition">
        Deploy
      </button>
    </div>
  );
};

export default StrategyHeader;
