import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { LockKeyhole, Mail, ArrowLeft } from "lucide-react";
import { supabase } from "../../lib/supabase";

function AdminLogin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage("");

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) throw error;

      // Pastikan akun terdaftar sebagai admin.
      const { data: admin, error: adminError } = await supabase
        .from("admins")
        .select("id")
        .eq("user_id", data.user.id)
        .maybeSingle();

      if (adminError) throw adminError;

      if (!admin) {
        await supabase.auth.signOut();
        throw new Error("Akun ini tidak memiliki akses admin.");
      }

      navigate("/admin/dashboard", { replace: true });
    } catch (error) {
      console.error("Login admin gagal:", error);
      setErrorMessage(
        error.message || "Login gagal. Silakan coba kembali."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#f7f8f4] px-5 py-12">
      <div className="w-full max-w-md rounded-2xl border border-[#e8ebdf] bg-white p-8 shadow-sm">
        <Link
          to="/"
          className="mb-8 inline-flex items-center gap-2 text-sm text-[#899287] hover:text-[#45634b]"
        >
          <ArrowLeft size={17} />
          Kembali ke website
        </Link>

        <div className="mb-7 text-center">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#e9efe4] text-[#45634b]">
            <LockKeyhole size={30} />
          </div>

          <h1 className="text-2xl font-bold text-[#294c35]">
            HVIS Admin
          </h1>

          <p className="mt-2 text-sm text-[#899287]">
            Masuk untuk mengelola komunitas.
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="mb-2 block text-sm font-semibold text-[#3e5543]">
              Email
            </label>

            <div className="flex items-center gap-3 rounded-xl border border-[#dfe4da] px-4">
              <Mail size={18} className="text-[#899287]" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="admin@email.com"
                className="w-full bg-transparent py-3 text-sm outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-[#3e5543]">
              Password
            </label>

            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="Masukkan password"
              className="w-full rounded-xl border border-[#dfe4da] px-4 py-3 text-sm outline-none focus:border-[#789579]"
            />
          </div>

          {errorMessage && (
            <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-600">
              {errorMessage}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-[#45634b] px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-[#304b36] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Memeriksa akun..." : "Masuk sebagai Admin"}
          </button>
        </form>

        <p className="mt-7 text-center text-xs leading-6 text-[#92988d]">
          Halaman khusus pengurus komunitas HVIS.
        </p>
      </div>
    </div>
  );
}

export default AdminLogin;
