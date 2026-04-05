export default function StatsBar({ balance }: { balance: number | null }) {
  return (
    <div className="grid grid-cols-3 gap-4">
      {[
        { label: "SOL Balance", value: balance !== null ? `${balance.toFixed(3)} SOL` : "—" },
        { label: "Network", value: "Devnet" },
        { label: "Standard", value: "Metaplex Core" },
      ].map((stat) => (
        <div key={stat.label} className="bg-gray-900 rounded-xl p-4 border border-gray-800">
          <p className="text-xs text-gray-500 mb-1">{stat.label}</p>
          <p className="text-lg font-semibold text-purple-300">{stat.value}</p>
        </div>
      ))}
    </div>
  );
}