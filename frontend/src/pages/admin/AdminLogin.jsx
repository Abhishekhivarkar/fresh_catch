import { useState } from "react";
import { Fish, LockKeyhole, Mail } from "lucide-react";
import { Link } from "react-router-dom";

function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    alert(
      "Admin authentication will be connected with the backend."
    );
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">

      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-7">

        <div className="flex justify-center mb-5">
          <div className="w-14 h-14 rounded-2xl bg-[#082f49] text-white flex items-center justify-center">
            <Fish size={30} />
          </div>
        </div>

        <div className="text-center mb-7">
          <h1 className="text-2xl font-extrabold text-[#082f49]">
            Admin Login
          </h1>

          <p className="text-sm text-slate-500 mt-2">
            Fresh Catch Fish Mart Management
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">

          <div>
            <label className="text-sm font-semibold text-slate-700">
              Email Address
            </label>

            <div className="flex items-center gap-2 border rounded-xl px-3 mt-2">
              <Mail size={18} className="text-slate-400" />

              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@example.com"
                className="w-full py-3 outline-none text-sm"
              />
            </div>
          </div>

          <div>
            <label className="text-sm font-semibold text-slate-700">
              Password
            </label>

            <div className="flex items-center gap-2 border rounded-xl px-3 mt-2">
              <LockKeyhole size={18} className="text-slate-400" />

              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full py-3 outline-none text-sm"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-[#082f49] hover:bg-teal-700 text-white py-3 rounded-xl font-semibold transition"
          >
            Login to Dashboard
          </button>

        </form>

        <div className="text-center mt-6">
          <Link
            to="/"
            className="text-sm text-teal-700 hover:underline"
          >
            ← Back to Website
          </Link>
        </div>

        <p className="text-xs text-center text-slate-400 mt-5">
          Authorized shop administrators only.
        </p>

      </div>
    </div>
  );
}

export default AdminLogin;