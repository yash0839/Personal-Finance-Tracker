import { useEffect, useState } from "react";
import API from "../services/api";
import AddTransaction from "../components/AddTransaction";

function Transactions() {
  const [transactions, setTransactions] = useState([]);
  const [search, setSearch] = useState("");
  const [type, setType] = useState("");
  const [category, setCategory] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchTransactions = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/transactions", {
        params: {
          search: search || undefined,
          type: type || undefined,
          category: category || undefined,
        },
      });

      setTransactions(response.data.transactions);
    } catch (error) {
      setError(
        error.response?.data?.message ||
        "Failed to load transactions"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchTransactions();
    }, 300);

    return () => clearTimeout(timer);
  }, [search, type, category]);

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-IN");
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="mx-auto max-w-6xl">

        <h1 className="mb-6 text-3xl font-bold text-gray-800">
          Transactions
        </h1>

        {/* Search and Filters */}
        <div className="mb-6 grid gap-4 rounded-xl bg-white p-5 shadow-sm md:grid-cols-3">

          <input
            type="text"
            placeholder="Search transactions..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="rounded-lg border border-gray-300 p-3 outline-none focus:border-orange-500"
          />

          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="rounded-lg border border-gray-300 p-3"
          >
            <option value="">All Types</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="rounded-lg border border-gray-300 p-3"
          >
            <option value="">All Categories</option>
            <option value="Salary">Salary</option>
            <option value="Food">Food</option>
            <option value="Shopping">Shopping</option>
            <option value="Transport">Transport</option>
            <option value="Bills">Bills</option>
          </select>

        </div>

        {/* Transaction List */}
        <div className="overflow-x-auto rounded-xl bg-white shadow-sm">
<AddTransaction onSuccess={fetchTransactions} />
          {loading ? (
            <p className="p-6 text-center">Loading transactions...</p>
          ) : error ? (
            <p className="p-6 text-center text-red-500">{error}</p>
          ) : transactions.length === 0 ? (
            <p className="p-6 text-center text-gray-500">
              No transactions found.
            </p>
          ) : (
            <table className="w-full text-left">
              <thead className="bg-gray-50 text-gray-600">
                <tr>
                  <th className="p-4">Title</th>
                  <th className="p-4">Category</th>
                  <th className="p-4">Date</th>
                  <th className="p-4">Type</th>
                  <th className="p-4">Amount</th>
                </tr>
              </thead>

              <tbody>
                {transactions.map((item) => (
                  <tr key={item._id} className="border-t">
                    <td className="p-4 font-medium">
                      {item.title}
                    </td>

                    <td className="p-4">{item.category}</td>

                    <td className="p-4">
                      {formatDate(item.date)}
                    </td>

                    <td className="p-4">
                      <span
                        className={
                          item.type === "income"
                            ? "font-semibold text-green-600"
                            : "font-semibold text-red-500"
                        }
                      >
                        {item.type}
                      </span>
                    </td>

                    <td className="p-4 font-semibold">
                      ₹{Number(item.amount).toLocaleString("en-IN")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

        </div>
      </div>
    </div>
  );
}

export default Transactions;
