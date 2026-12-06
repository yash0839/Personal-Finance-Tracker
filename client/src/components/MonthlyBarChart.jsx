import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

function MonthlyBarChart({ transactions }) {
  const monthlyData = Object.values(
    transactions.reduce((result, item) => {
      const date = new Date(item.date);

      if (Number.isNaN(date.getTime())) return result;

      const month = date.toLocaleString("en-IN", {
        month: "short",
        year: "numeric",
      });

      if (!result[month]) {
        result[month] = {
          month,
          income: 0,
          expenses: 0,
        };
      }

      if (item.type === "income") {
        result[month].income += Number(item.amount);
      } else if (item.type === "expense") {
        result[month].expenses += Number(item.amount);
      }

      return result;
    }, {})
  ).sort((a, b) => {
    return new Date(a.month) - new Date(b.month);
  });

  return (
    <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
      <h2 className="text-lg font-semibold mb-4">
        Monthly Income vs Expenses
      </h2>

      {monthlyData.length === 0 ? (
        <p className="text-gray-500 text-center py-10">
          No transaction data available yet.
        </p>
      ) : (
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={monthlyData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip formatter={(value) => `₹${value}`} />
            <Legend />
            <Bar dataKey="income" fill="#10b981" name="Income" />
            <Bar dataKey="expenses" fill="#ef4444" name="Expenses" />
          </BarChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}

export default MonthlyBarChart;

