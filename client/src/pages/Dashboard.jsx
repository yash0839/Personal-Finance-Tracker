import { useEffect, useState } from "react";
import {
  Wallet,
  TrendingUp,
  TrendingDown,
  PiggyBank,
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

  // Fetch dashboard summary
  const fetchSummary = async () => {
    try {
      const response = await API.get("/transactions/summary");

      setSummary(response.data.summary);
    } catch (error) {
      console.error("Summary Error:", error);
    }
  };

  // Fetch all transactions
  const fetchTransactions = async () => {
    try {
      const response = await API.get("/transactions");
      setTransactions(response.data.transactions || []);
    } catch (error) {
      console.error("Failed to fetch transactions:", error);
    }
  };

  // Load dashboard data
  useEffect(() => {
    const loadDashboard = async () => {
      await Promise.all([
        fetchSummary(),
        fetchTransactions(),
      ]);
      setLoading(false);
    };

    loadDashboard();
  }, []);

  if (loading) {
    return <div className="p-8">Loading dashboard...</div>;
  }

  if (error) {
    return <div className="p-8 text-red-500">{error}</div>;
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="mx-auto max-w-7xl">
        <h1 className="text-3xl font-bold text-gray-800">
          Dashboard
        </h1>

        <p className="mt-2 mb-8 text-gray-500">
          Welcome back! Here's your financial overview.
        </p>

        {/* Summary Cards */}

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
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
        </div>

        {/* Savings Overview */}
        <div className="bg-white p-5 rounded-xl shadow-sm mt-6">
          <h2 className="text-lg font-semibold text-gray-800">
            Savings Overview
          </h2>

          <div className="flex justify-between mt-4">
            <span className="text-gray-500">Savings Rate</span>

            <span className="font-bold text-green-600">
              {summary.savingsRate}%
            </span>
          </div>

          <div className="w-full bg-gray-200 rounded-full h-3 mt-3">
            <div
              className="bg-green-500 h-3 rounded-full"
              style={{
                width: `${Math.max(
                  0,
                  Math.min(summary.savingsRate, 100)
                )}%`,
              }}
            />
          </div>

          <p className="text-sm text-gray-500 mt-3">
            Total transactions: {summary.totalTransactions}
          </p>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
          <ExpensePieChart transactions={transactions} />
          <MonthlyBarChart transactions={transactions} />
        </div>

      </div>
    </div>
  );
}

export default Dashboard;
