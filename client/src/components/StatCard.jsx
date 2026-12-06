function StatCard({ title, amount, icon, color }) {
  return (
    <div className="rounded-xl bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-500">{title}</p>

        <div className={`rounded-lg p-3 ${color}`}>
          {icon}
        </div>
      </div>

      <h2 className="mt-4 text-2xl font-bold text-gray-800">
        ₹{Number(amount || 0).toLocaleString("en-IN")}
      </h2>
    </div>
  );
}

export default StatCard;
