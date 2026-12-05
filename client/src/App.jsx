function App() {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="mx-auto max-w-4xl rounded-2xl bg-white p-8 shadow-lg">
        <h1 className="text-3xl font-bold text-orange-500">
          Personal Finance Tracker
        </h1>

        <p className="mt-3 text-gray-600">
          Manage your income, expenses and budget in one place.
        </p>

        <button className="mt-6 rounded-lg bg-orange-500 px-6 py-3 font-semibold text-white hover:bg-orange-600">
          Get Started
        </button>
      </div>
    </div>
  );
}

export default App;