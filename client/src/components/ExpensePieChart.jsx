import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const COLORS = [
  "#6366f1",
  "#f59e0b",
  "#10b981",
  "#ef4444",
  "#8b5cf6",
  "#06b6d4",
];

function ExpensePieChart({ transactions }) {
  const categoryData = Object.values(
    transactions
      .filter((item) => item.type === "expense")
      .reduce((result, item) => {
        const category = item.category;

        if (!result[category]) {
          result[category] = { name: category, value: 0 };
        }

        result[category].value += Number(item.amount);
        return result;
      }, {})
  );

  return (
    <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
      <h2 className="text-lg font-semibold mb-4">
        Expenses by Category
      </h2>

      {categoryData.length === 0 ? (
        <p className="text-gray-500 text-center py-10">
          No expense data available yet.
        </p>
      ) : (
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={categoryData}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={100}
              label
            >
              {categoryData.map((entry, index) => (
                <Cell
                  key={entry.name}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>
            <Tooltip formatter={(value) => `₹${value}`} />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}

export default ExpensePieChart;
