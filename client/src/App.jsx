
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import TransactionList from "./components/TransactionList";

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="flex">
        <Sidebar />

        <main className="flex-1 p-8 min-w-0">
          <h1 className="text-2xl font-bold text-gray-800 mb-6">
            Transactions
          </h1>

          <TransactionList />
        </main>
      </div>
    </div>
  );
}

export default App;
