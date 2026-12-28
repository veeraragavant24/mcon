
import { useState, type FormEvent } from "react";
import { LockKeyhole, User, Eye, EyeOff, ShieldCheck } from "lucide-react";

interface AdminLoginProps {
  onLogin: () => void;
}

export default function AdminLogin({ onLogin }: AdminLoginProps) {
  const [userId, setUserId] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    if (!userId.trim() || !password) {
      setError("Please enter your User ID and Password.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: userId.trim(),
          password,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.token) {
        throw new Error(data.message || "Invalid User ID or Password.");
      }

      sessionStorage.setItem("mcon_admin_token", data.token);
      onLogin();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to login. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#F3F6FC] flex items-center justify-center px-5 py-12">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-3xl shadow-xl shadow-blue-950/10 overflow-hidden">
          <div className="bg-[#071A36] px-8 py-10 text-center">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 text-[#F0DDAA]">
              <ShieldCheck size={34} />
            </div>

            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-blue-200">
              Madha College of Nursing
            </p>

            <h1 className="mt-3 text-3xl font-bold text-white">
              Admin Login
            </h1>

            <p className="mt-2 text-sm text-blue-100/80">
              Secure administration portal
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6 p-8">
            <div>
              <label className="mb-2 block text-sm font-semibold text-[#071A36]">
                User ID
              </label>

              <div className="flex items-center rounded-xl border border-slate-200 bg-slate-50 px-4 focus-within:border-blue-600">
                <User size={19} className="text-slate-400" />

                <input
                  type="text"
                  value={userId}
                  onChange={(e) => setUserId(e.target.value)}
                  placeholder="Enter your User ID"
                  autoComplete="username"
                  className="w-full bg-transparent px-3 py-4 text-sm outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-[#071A36]">
                Password
              </label>

              <div className="flex items-center rounded-xl border border-slate-200 bg-slate-50 px-4 focus-within:border-blue-600">
                <LockKeyhole size={19} className="text-slate-400" />

                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  className="w-full bg-transparent px-3 py-4 text-sm outline-none"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-slate-400 hover:text-blue-700"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>
            </div>

            {error && (
              <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-[#0D4CC0] py-4 text-sm font-bold text-white shadow-lg shadow-blue-900/20 transition hover:bg-[#071A36] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Verifying..." : "Login to Dashboard"}
            </button>

            <p className="text-center text-xs text-slate-400">
              Authorized personnel only
            </p>
          </form>
        </div>

        <p className="mt-6 text-center text-xs text-slate-400">
          © {new Date().getFullYear()} Madha College of Nursing
        </p>
      </div>
    </main>
  );
}
