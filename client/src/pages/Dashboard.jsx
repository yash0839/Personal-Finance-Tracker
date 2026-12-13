import { useEffect, useState } from "react";
import {
  Wallet,
  TrendingUp,
  TrendingDown,
  PiggyBank,
  Receipt,
} from "lucide-react";

import API from "../services/api";
import StatCard from "../components/StatCard";
import ExpensePieChart from "../components/ExpensePieChart";
import MonthlyBarChart from "../components/MonthlyBarChart";

function Dashboard() {
  const [summary, setSummary] = useState({
    totalIncome: 0,
    totalExpenses: 0,
    balance: 0,
    savings: 0,
    savingsRate: 0,
    totalTransactions: 0,
  });

  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const formatCurrency = (amount) =>
    `₹${Number(amount || 0).toLocaleString("en-IN", {
      maximumFractionDigits: 2,
    })}`;

  const fetchSummary = async () => {
    const response = await API.get("/transactions/summary");

    setSummary((previous) => ({
      ...previous,
      ...response.data.summary,
    }));
  };

  const fetchTransactions = async () => {
    const response = await API.get("/transactions");
    setTransactions(response.data.transactions || []);
  };

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        setLoading(true);
        setError("");

        const results = await Promise.allSettled([
          fetchSummary(),
          fetchTransactions(),
        ]);

        const failedRequest = results.find(
          (result) => result.status === "rejected"
        );

        if (failedRequest) {
          console.error("Dashboard API Error:", failedRequest.reason);

          setError(
            failedRequest.reason?.response?.data?.message ||
              "Some dashboard data could not be loaded."
          );
        }
      } catch (error) {
        console.error("Dashboard Error:", error);
        setError("Failed to load dashboard.");
      } finally {
        setLoading(false);
      }
    };

    loadDashboard();
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-indigo-100 border-t-indigo-600" />
          <p className="mt-4 text-sm font-medium text-gray-500">
            Loading your dashboard...
          </p>
        </div>
      </div>
    );
  }

  const savingsRate = Math.max(
    0,
    Math.min(Number(summary.savingsRate) || 0, 100)
  );

  return (
    <div className="w-full min-w-0 space-y-6">
      {/* Page Heading */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
            Dashboard
          </h1>
          <p className="mt-1 text-sm text-gray-500 sm:text-base">
            Welcome back! Here's your financial overview.
          </p>
        </div>

        <span className="rounded-full bg-indigo-50 px-4 py-2 text-xs font-semibold text-indigo-700">
          Personal Finance
        </span>
      </div>

      {/* Error Message */}
      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      )}

      {/* Summary Cards */}
      <section className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Balance"
          amount={summary.balance}
          icon={<Wallet size={22} />}
          color="bg-blue-100 text-blue-600"
        />

        <StatCard
          title="Total Income"
          amount={summary.totalIncome}
          icon={<TrendingUp size={22} />}
          color="bg-green-100 text-green-600"
        />

        <StatCard
          title="Total Expenses"
          amount={summary.totalExpenses}
          icon={<TrendingDown size={22} />}
          color="bg-red-100 text-red-600"
        />

        <StatCard
          title="Savings"
          amount={summary.savings}
          icon={<PiggyBank size={22} />}
          color="bg-orange-100 text-orange-600"
        />
      </section>

      {/* Savings Overview */}
      <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-bold text-gray-900">
              Savings Overview
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Track how much of your income you are saving.
            </p>
          </div>

          <div className="rounded-xl bg-green-50 px-4 py-2 text-right">
            <p className="text-xs text-green-700">Savings Rate</p>
            <p className="text-xl font-bold text-green-600">
              {Number(summary.savingsRate || 0).toFixed(2)}%
            </p>
          </div>
        </div>

        <div className="mt-5 h-3 w-full overflow-hidden rounded-full bg-gray-100">
          <div
            className="h-full rounded-full bg-gradient-to-r from-green-400 to-emerald-600 transition-all duration-700"
            style={{ width: `${savingsRate}%` }}
          />
        </div>

        <div className="mt-4 flex flex-wrap justify-between gap-2 text-sm text-gray-500">
          <span>
            Total Transactions:{" "}
            <strong className="text-gray-800">
              {summary.totalTransactions || 0}
            </strong>
          </span>

          <span>
            Savings:{" "}
            <strong className="text-gray-800">
              {formatCurrency(summary.savings)}
            </strong>
          </span>
        </div>
      </section>

      {/* Charts */}
      <section className="grid min-w-0 grid-cols-1 gap-5 xl:grid-cols-2">
        <div className="min-w-0 overflow-hidden rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:p-5">
          <ExpensePieChart transactions={transactions} />
        </div>

        <div className="min-w-0 overflow-hidden rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:p-5">
          <MonthlyBarChart transactions={transactions} />
        </div>
      </section>

      {/* Recent Transactions */}
      <section className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-gray-100 px-5 py-5 sm:px-6">
          <div>
            <h2 className="text-lg font-bold text-gray-900">
              Recent Transactions
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Your latest five transactions
            </p>
          </div>

          <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600">
            <Receipt size={21} />
          </div>
        </div>

        {transactions.length === 0 ? (
          <div className="px-5 py-12 text-center">
            <Receipt className="mx-auto text-gray-300" size={36} />
            <p className="mt-3 font-medium text-gray-700">
              No transactions found
            </p>
            <p className="mt-1 text-sm text-gray-500">
              Add your first transaction to see it here.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] text-left">
              <thead className="bg-gray-50">
                <tr className="text-xs uppercase tracking-wider text-gray-500">
                  <th className="px-6 py-4 font-semibold">Title</th>
                  <th className="px-6 py-4 font-semibold">Category</th>
                  <th className="px-6 py-4 font-semibold">Date</th>
                  <th className="px-6 py-4 text-right font-semibold">
                    Amount
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {transactions.slice(0, 5).map((item) => (
                  <tr
                    key={item._id}
                    className="transition-colors hover:bg-gray-50"
                  >
                    <td className="px-6 py-4">
                      <span className="font-semibold text-gray-800">
                        {item.title}
                      </span>
                    </td>

                    <td className="px-6 py-4">
                      <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-600">
                        {item.category}
                      </span>
                    </td>

                    <td className="px-6 py-4 text-sm text-gray-500">
                      {item.date
                        ? new Date(item.date).toLocaleDateString("en-IN")
                        : "-"}
                    </td>

                    <td
                      className={`px-6 py-4 text-right font-bold ${
                        item.type === "income"
                          ? "text-green-600"
                          : "text-red-600"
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
      </section>
    </div>
  );
}

export default Dashboard;