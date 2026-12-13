import { useEffect, useState } from "react";
import {
  Pencil, Trash2, ArrowDownCircle, ArrowUpCircle,
} from "lucide-react";

import API from "../services/api";
import EditTransaction from "./EditTransaction";

function TransactionList() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedTransaction, setSelectedTransaction] = useState(null);

  // Fetch all transactions
  const fetchTransactions = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/transactions");

      setTransactions(response.data.transactions || []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Failed to load transactions. Please check your login."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  // Delete transaction
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this transaction?"
    );

    if (!confirmDelete) return;

    try {
      await API.delete(`/transactions/${id}`);

      setTransactions((previous) =>
        previous.filter((item) => item._id !== id)
      );
    } catch (err) {
      alert(
        err.response?.data?.message ||
          "Failed to delete transaction."
      );
    }
  };

  // Open edit form
  const handleEdit = (transaction) => {
    setSelectedTransaction(transaction);
  };

  // Format date
  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  if (loading) {
    return (
      <p className="p-5 text-gray-500">
        Loading transactions...
      </p>
    );
  }

  if (error) {
    return (
      <div className="bg-white p-5 rounded-xl border border-gray-200">
        <p className="text-red-500">{error}</p>

        <button
          onClick={fetchTransactions}
          className="mt-3 text-indigo-600 font-medium"
        >
          Try again
        </button>
      </div>
    );
  }

  return (
    <>
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5">
        <div className="flex justify-between items-center mb-5">
          <div>
            <h2 className="text-lg font-bold text-gray-800">
              Recent Transactions
            </h2>

            <p className="text-sm text-gray-500">
              Your income and expenses
            </p>
          </div>

          <span className="text-sm text-gray-500">
            {transactions.length} records
          </span>
        </div>

        {transactions.length === 0 ? (
          <p className="text-center text-gray-500 py-10">
            No transactions found. Add your first transaction!
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b text-gray-500 text-sm">
                  <th className="py-3 px-3">Transaction</th>
                  <th className="py-3 px-3">Category</th>
                  <th className="py-3 px-3">Date</th>
                  <th className="py-3 px-3">Type</th>
                  <th className="py-3 px-3">Amount</th>
                  <th className="py-3 px-3">Actions</th>
                </tr>
              </thead>

              <tbody>
                {transactions.map((item) => (
                  <tr
                    key={item._id}
                    className="border-b last:border-0 hover:bg-gray-50"
                  >
                    <td className="py-4 px-3">
                      <div className="flex items-center gap-2">
                        {item.type === "income" ? (
                          <ArrowDownCircle
                            className="text-green-500"
                            size={20}
                          />
                        ) : (
                          <ArrowUpCircle
                            className="text-red-500"
                            size={20}
                          />
                        )}

                        <span className="font-medium text-gray-800">
                          {item.title}
                        </span>
                      </div>
                    </td>

                    <td className="py-4 px-3 text-gray-600">
                      {item.category}
                    </td>

                    <td className="py-4 px-3 text-gray-600">
                      {formatDate(item.date)}
                    </td>

                    <td className="py-4 px-3">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                          item.type === "income"
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {item.type}
                      </span>
                    </td>

                    <td
                      className={`py-4 px-3 font-semibold ${
                        item.type === "income"
                          ? "text-green-600"
                          : "text-red-600"
                      }`}
                    >
                      {item.type === "income" ? "+" : "-"}
                      ₹{Number(item.amount).toLocaleString("en-IN")}
                    </td>

                    <td className="py-4 px-3">
                      <div className="flex gap-3">
                        <button
                          onClick={() => handleEdit(item)}
                          className="text-indigo-600 hover:text-indigo-800"
                          title="Edit"
                        >
                          <Pencil size={18} />
                        </button>

                        <button
                          onClick={() => handleDelete(item._id)}
                          className="text-red-500 hover:text-red-700"
                          title="Delete"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Edit Transaction Modal */}
      <EditTransaction
        transaction={selectedTransaction}
        onClose={() => setSelectedTransaction(null)}
        onSuccess={fetchTransactions}
      />
    </>
  );
}

export default TransactionList;
