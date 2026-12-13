
import { useEffect, useMemo, useState } from "react";
import {
  Download,
  TrendingUp,
  TrendingDown,
  Wallet,
  RefreshCw,
} from "lucide-react";

const API_URL = "http://localhost:5000/api/transactions";

const formatCurrency = (amount) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount || 0);

function Reports() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchTransactions = async () => {
    try {
      setLoading(true);
      setError("");

      const token = localStorage.getItem("token");

      const response = await fetch(API_URL, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to load reports");
      }

      setTransactions(
        Array.isArray(data.transactions)
          ? data.transactions
          : Array.isArray(data.data)
          ? data.data
          : []
      );
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  const totalIncome = transactions
    .filter((item) => item.type === "income")
    .reduce((sum, item) => sum + Number(item.amount || 0), 0);

  const totalExpense = transactions
    .filter((item) => item.type === "expense")
    .reduce((sum, item) => sum + Number(item.amount || 0), 0);

  const balance = totalIncome - totalExpense;

  // Monthly income and expenses for the last 6 months
  const monthlyData = useMemo(() => {
    const months = [];

    for (let i = 5; i >= 0; i--) {
      const date = new Date();
      date.setDate(1);
      date.setMonth(date.getMonth() - i);

      const month = date.getMonth();
      const year = date.getFullYear();

      const monthTransactions = transactions.filter((item) => {
        const transactionDate = new Date(item.date);

        return (
          transactionDate.getMonth() === month &&
          transactionDate.getFullYear() === year
        );
      });

      months.push({
        month: date.toLocaleString("en-IN", { month: "short" }),
        income: monthTransactions
          .filter((item) => item.type === "income")
          .reduce((sum, item) => sum + Number(item.amount || 0), 0),
        expense: monthTransactions
          .filter((item) => item.type === "expense")
          .reduce((sum, item) => sum + Number(item.amount || 0), 0),
      });
    }

    return months;
  }, [transactions]);

  // Category-wise expenses
  const categoryData = useMemo(() => {
    const categories = {};

    transactions
      .filter((item) => item.type === "expense")
      .forEach((item) => {
        const category = item.category || "Other";
        categories[category] =
          (categories[category] || 0) + Number(item.amount || 0);
      });

    return Object.entries(categories)
      .map(([name, amount]) => ({ name, amount }))
      .sort((a, b) => b.amount - a.amount);
  }, [transactions]);

  const maxMonthlyAmount = Math.max(
    ...monthlyData.map((item) => Math.max(item.income, item.expense)),
    1
  );

  const totalCategoryExpense = categoryData.reduce(
    (sum, item) => sum + item.amount,
    0
  );

  const colors = [
    "#6366f1",
    "#14b8a6",
    "#f59e0b",
    "#ec4899",
    "#8b5cf6",
    "#0ea5e9",
    "#ef4444",
  ];

  // CSV Export
  const exportCSV = () => {
    if (!transactions.length) return;

    const headers = [
      "Title",
      "Type",
      "Category",
      "Amount",
      "Date",
      "Description",
    ];

    const rows = transactions.map((item) => [
      item.title,
      item.type,
      item.category,
      item.amount,
      new Date(item.date).toLocaleDateString("en-IN"),
      item.description || "",
    ]);

    const csvContent = [
      headers,
      ...rows,
    ]
      .map((row) =>
        row
          .map((value) => `"${String(value ?? "").replace(/"/g, '""')}"`)
          .join(",")
      )
      .join("\n");

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "finance-report.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  if (loading) {
    return (
      <div className="p-8 text-center text-gray-500">
        Loading reports...
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white rounded-xl p-8 text-center">
        <p className="text-red-500 mb-4">{error}</p>
        <button
          onClick={fetchTransactions}
          className="px-5 py-2 bg-indigo-600 text-white rounded-lg"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-7">

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            Financial Reports
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Track your income, expenses and financial performance.
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={fetchTransactions}
            className="flex items-center gap-2 px-4 py-2 border rounded-lg text-gray-600 hover:bg-gray-50"
          >
            <RefreshCw size={17} />
            Refresh
          </button>

          <button
            onClick={exportCSV}
            disabled={!transactions.length}
            className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50"
          >
            <Download size={17} />
            Export CSV
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">

        <div className="bg-white rounded-xl border p-5">
          <div className="flex justify-between items-center">
            <p className="text-sm text-gray-500">Total Income</p>
            <TrendingUp className="text-green-500" />
          </div>
          <h2 className="text-2xl font-bold text-green-600 mt-4">
            {formatCurrency(totalIncome)}
          </h2>
        </div>

        <div className="bg-white rounded-xl border p-5">
          <div className="flex justify-between items-center">
            <p className="text-sm text-gray-500">Total Expenses</p>
            <TrendingDown className="text-red-500" />
          </div>
          <h2 className="text-2xl font-bold text-red-500 mt-4">
            {formatCurrency(totalExpense)}
          </h2>
        </div>

        <div className="bg-white rounded-xl border p-5">
          <div className="flex justify-between items-center">
            <p className="text-sm text-gray-500">Net Balance</p>
            <Wallet className="text-indigo-500" />
          </div>
          <h2 className="text-2xl font-bold text-indigo-600 mt-4">
            {formatCurrency(balance)}
          </h2>
        </div>

      </div>

      {/* Monthly Chart */}
      <div className="bg-white border rounded-xl p-6">
        <h2 className="text-lg font-semibold text-gray-800">
          Monthly Income vs Expenses
        </h2>

        <div className="flex gap-5 text-sm mt-4 mb-6">
          <span className="flex items-center gap-2 text-gray-600">
            <span className="w-3 h-3 rounded-sm bg-indigo-500"></span>
            Income
          </span>
          <span className="flex items-center gap-2 text-gray-600">
            <span className="w-3 h-3 rounded-sm bg-red-400"></span>
            Expenses
          </span>
        </div>

        <div className="flex items-end justify-around gap-3 h-56 border-b border-gray-200">
          {monthlyData.map((item) => (
            <div
              key={item.month}
              className="flex-1 flex flex-col items-center justify-end h-full gap-2"
            >
              <div className="flex items-end justify-center gap-1 w-full h-full">
                <div
                  title={`Income: ${formatCurrency(item.income)}`}
                  className="bg-indigo-500 w-5 sm:w-8 rounded-t-md"
                  style={{
                    height: `${(item.income / maxMonthlyAmount) * 85}%`,
                    minHeight: item.income ? "4px" : "0",
                  }}
                ></div>

                <div
                  title={`Expenses: ${formatCurrency(item.expense)}`}
                  className="bg-red-400 w-5 sm:w-8 rounded-t-md"
                  style={{
                    height: `${(item.expense / maxMonthlyAmount) * 85}%`,
                    minHeight: item.expense ? "4px" : "0",
                  }}
                ></div>
              </div>

              <span className="text-xs text-gray-500 pb-2">
                {item.month}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Category Chart */}
      <div className="bg-white border rounded-xl p-6">
        <h2 className="text-lg font-semibold text-gray-800 mb-5">
          Category-wise Expenses
        </h2>

        {categoryData.length === 0 ? (
          <p className="text-gray-500 text-sm">
            No expense data available yet.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">

            <div className="flex justify-center">
              <div
                className="w-52 h-52 rounded-full"
                style={{
                  background: `conic-gradient(${categoryData
                    .map((item, index) => {
                      const start =
                        categoryData
                          .slice(0, index)
                          .reduce((sum, value) => sum + value.amount, 0) /
                        totalCategoryExpense * 100;

                      const end =
                        (categoryData
                          .slice(0, index + 1)
                          .reduce((sum, value) => sum + value.amount, 0) /
                          totalCategoryExpense) * 100;

                      return `${colors[index % colors.length]} ${start}% ${end}%`;
                    })
                    .join(", ")})`,
                }}
              >
                <div className="w-28 h-28 bg-white rounded-full relative top-12 left-12 flex flex-col items-center justify-center">
                  <span className="text-xs text-gray-500">Expenses</span>
                  <span className="font-bold text-sm">
                    {formatCurrency(totalCategoryExpense)}
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              {categoryData.map((item, index) => (
                <div
                  key={item.name}
                  className="flex justify-between items-center gap-3"
                >
                  <div className="flex items-center gap-2">
                    <span
                      className="w-3 h-3 rounded-full"
                      style={{
                        backgroundColor: colors[index % colors.length],
                      }}
                    ></span>
                    <span className="text-sm text-gray-600">
                      {item.name}
                    </span>
                  </div>

                  <span className="text-sm font-semibold text-gray-800">
                    {formatCurrency(item.amount)}
                  </span>
                </div>
              ))}
            </div>

          </div>
        )}
      </div>

      {/* Transaction Report */}
      <div className="bg-white border rounded-xl overflow-hidden">
        <div className="p-5 border-b">
          <h2 className="text-lg font-semibold text-gray-800">
            Transaction Report
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            All your recorded transactions
          </p>
        </div>

        {transactions.length === 0 ? (
          <p className="p-6 text-center text-gray-500">
            No transactions found.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-gray-50 text-gray-500">
                <tr>
                  <th className="p-4">Title</th>
                  <th className="p-4">Category</th>
                  <th className="p-4">Date</th>
                  <th className="p-4">Type</th>
                  <th className="p-4 text-right">Amount</th>
                </tr>
              </thead>

              <tbody>
                {[...transactions]
                  .sort(
                    (a, b) =>
                      new Date(b.date) - new Date(a.date)
                  )
                  .map((item) => (
                    <tr
                      key={item._id}
                      className="border-t hover:bg-gray-50"
                    >
                      <td className="p-4 font-medium text-gray-800">
                        {item.title}
                      </td>
                      <td className="p-4 text-gray-600">
                        {item.category}
                      </td>
                      <td className="p-4 text-gray-600">
                        {new Date(item.date).toLocaleDateString("en-IN")}
                      </td>
                      <td className="p-4">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-medium ${
                            item.type === "income"
                              ? "bg-green-100 text-green-700"
                              : "bg-red-100 text-red-600"
                          }`}
                        >
                          {item.type}
                        </span>
                      </td>
                      <td
                        className={`p-4 text-right font-semibold ${
                          item.type === "income"
                            ? "text-green-600"
                            : "text-red-500"
                        }`}
                      >
                        {item.type === "income" ? "+" : "-"}
                        {formatCurrency(item.amount)}
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

    </div>
  );
}

export default Reports;
