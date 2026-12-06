
import { Bell, Search, Wallet } from "lucide-react";

function Navbar() {
  return (
    <nav className="h-16 bg-white border-b border-gray-200 px-6 flex items-center justify-between">
      
      {/* Logo */}
      <div className="flex items-center gap-2">
        <div className="bg-indigo-600 p-2 rounded-lg">
          <Wallet size={22} className="text-white" />
        </div>

        <h1 className="text-xl font-bold text-gray-800">
          Finance<span className="text-indigo-600">Tracker</span>
        </h1>
      </div>

      {/* Search */}
      <div className="hidden md:flex items-center bg-gray-100 rounded-lg px-3 py-2 w-80">
        <Search size={18} className="text-gray-500" />

        <input
          type="text"
          placeholder="Search transactions..."
          className="bg-transparent outline-none px-2 w-full text-sm"
        />
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-5">
        <button className="relative text-gray-600 hover:text-indigo-600">
          <Bell size={21} />
          <span className="absolute -top-1 -right-1 bg-red-500 w-2 h-2 rounded-full"></span>
        </button>

        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-semibold">
            Y
          </div>

          <div className="hidden sm:block">
            <p className="text-sm font-semibold text-gray-800">My Account</p>
            <p className="text-xs text-gray-500">Personal</p>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
