
import { useEffect, useState } from "react";
import {
  User,
  Lock,
  Wallet,
  Save,
  Eye,
  EyeOff,
  LogOut,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const API_URL = "http://localhost:5000/api/auth";

function Settings() {
  const navigate = useNavigate();

  const [profile, setProfile] = useState({
    name: "",
    email: "",
  });

  const [password, setPassword] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [currency, setCurrency] = useState(
    localStorage.getItem("currency") || "INR"
  );

  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Load profile from backend
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await fetch(`${API_URL}/profile`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Unable to load profile");
        }

        const user = data.user || data;

        setProfile({
          name: user.name || "",
          email: user.email || "",
        });
      } catch (err) {
        setError(err.message);
      }
    };

    fetchProfile();
  }, []);

  // Update profile
  const handleProfileUpdate = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");
    setLoading(true);

    try {
      const token = localStorage.getItem("token");

      const response = await fetch(`${API_URL}/profile`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(profile),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Profile update failed");
      }

      setMessage("Profile updated successfully!");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Change password
  const handlePasswordChange = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");

    if (password.newPassword !== password.confirmPassword) {
      setError("New password and confirm password do not match.");
      return;
    }

    if (password.newPassword.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }

    setLoading(true);

    try {
      const token = localStorage.getItem("token");

      const response = await fetch(`${API_URL}/change-password`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          currentPassword: password.currentPassword,
          newPassword: password.newPassword,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Password update failed");
      }

      setPassword({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });

      setMessage("Password changed successfully!");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Save currency preference
  const handleCurrencyChange = (value) => {
    setCurrency(value);
    localStorage.setItem("currency", value);
    setMessage("Currency preference saved!");
    setError("");
  };

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login", { replace: true });
  };

  return (
    <div className="max-w-5xl mx-auto space-y-7">

      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          Settings
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          Manage your account and preferences.
        </p>
      </div>

      {/* Messages */}
      {message && (
        <div className="bg-green-50 text-green-700 p-3 rounded-lg text-sm">
          {message}
        </div>
      )}

      {error && (
        <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm">
          {error}
        </div>
      )}

      {/* Profile Settings */}
      <section className="bg-white border rounded-xl p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-indigo-50 p-3 rounded-lg">
            <User className="text-indigo-600" />
          </div>

          <div>
            <h2 className="font-semibold text-gray-800">
              Profile Information
            </h2>
            <p className="text-sm text-gray-500">
              Update your personal information.
            </p>
          </div>
        </div>

        <form onSubmit={handleProfileUpdate} className="space-y-5">

          <div>
            <label className="block text-sm font-medium text-gray-600 mb-2">
              Full Name
            </label>

            <input
              type="text"
              value={profile.name}
              onChange={(e) =>
                setProfile({ ...profile, name: e.target.value })
              }
              required
              className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-600 mb-2">
              Email Address
            </label>

            <input
              type="email"
              value={profile.email}
              onChange={(e) =>
                setProfile({ ...profile, email: e.target.value })
              }
              required
              className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="flex items-center gap-2 bg-indigo-600 text-white px-5 py-3 rounded-lg hover:bg-indigo-700 disabled:opacity-50"
          >
            <Save size={17} />
            Save Profile
          </button>

        </form>
      </section>

      {/* Password Settings */}
      <section className="bg-white border rounded-xl p-6">

        <div className="flex items-center gap-3 mb-6">
          <div className="bg-orange-50 p-3 rounded-lg">
            <Lock className="text-orange-500" />
          </div>

          <div>
            <h2 className="font-semibold text-gray-800">
              Change Password
            </h2>
            <p className="text-sm text-gray-500">
              Keep your account secure.
            </p>
          </div>
        </div>

        <form onSubmit={handlePasswordChange} className="space-y-5">

          {[
            ["currentPassword", "Current Password"],
            ["newPassword", "New Password"],
            ["confirmPassword", "Confirm New Password"],
          ].map(([field, label]) => (
            <div key={field}>
              <label className="block text-sm font-medium text-gray-600 mb-2">
                {label}
              </label>

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password[field]}
                  onChange={(e) =>
                    setPassword({
                      ...password,
                      [field]: e.target.value,
                    })
                  }
                  required
                  className="w-full border rounded-lg px-4 py-3 pr-12 outline-none focus:ring-2 focus:ring-indigo-500"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-3.5 text-gray-500"
                >
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>
            </div>
          ))}

          <button
            type="submit"
            disabled={loading}
            className="bg-indigo-600 text-white px-5 py-3 rounded-lg hover:bg-indigo-700 disabled:opacity-50"
          >
            Update Password
          </button>

        </form>
      </section>

      {/* Currency Settings */}
      <section className="bg-white border rounded-xl p-6">

        <div className="flex items-center gap-3 mb-5">
          <div className="bg-green-50 p-3 rounded-lg">
            <Wallet className="text-green-600" />
          </div>

          <div>
            <h2 className="font-semibold text-gray-800">
              Currency Preference
            </h2>
            <p className="text-sm text-gray-500">
              Choose your preferred display currency.
            </p>
          </div>
        </div>

        <select
          value={currency}
          onChange={(e) => handleCurrencyChange(e.target.value)}
          className="w-full md:w-1/2 border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
        >
          <option value="INR">INR - Indian Rupee (₹)</option>
          <option value="USD">USD - US Dollar ($)</option>
          <option value="EUR">EUR - Euro (€)</option>
          <option value="GBP">GBP - British Pound (£)</option>
        </select>

      </section>

      {/* Logout */}
      <section className="bg-white border border-red-100 rounded-xl p-6">
        <h2 className="font-semibold text-gray-800 mb-2">
          Account Actions
        </h2>

        <p className="text-sm text-gray-500 mb-5">
          Sign out of your Personal Finance Tracker account.
        </p>

        <button
          onClick={handleLogout}
          className="flex items-center gap-2 bg-red-50 text-red-600 px-5 py-3 rounded-lg hover:bg-red-100"
        >
          <LogOut size={18} />
          Logout
        </button>
      </section>

    </div>
  );
}

export default Settings;
