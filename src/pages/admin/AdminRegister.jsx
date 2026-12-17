
import { useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../../lib/supabase";
import { Building2, Eye, EyeOff } from "lucide-react";

function AdminRegister() {
  const [form, setForm] = useState({
    communityName: "",
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");

    if (form.communityName.trim().length < 3) {
      setErrorMessage("Nama komunitas minimal 3 karakter.");
      return;
    }

    if (form.fullName.trim().length < 3) {
      setErrorMessage("Nama pengurus minimal 3 karakter.");
      return;
    }

    if (form.password.length < 8) {
      setErrorMessage("Password minimal 8 karakter.");
      return;
    }

    if (form.password !== form.confirmPassword) {
      setErrorMessage("Konfirmasi password tidak sesuai.");
      return;
    }

    setLoading(true);

    try {
      const { data, error } = await supabase.auth.signUp({
        email: form.email.trim(),
        password: form.password,
        options: {
            emailRedirectTo: `${window.location.origin}/admin/login`,
            data: {
            full_name: form.fullName.trim(),
            community_name: form.communityName.trim(),
            },
        },
        });

        if (error) throw error;

        // Deteksi email yang sudah terdaftar.
        if (data.user?.identities?.length === 0) {
        setErrorMessage(
            "Email ini sudah terdaftar. Silakan gunakan email lain atau login."
        );
        return;
        }

      if (error) throw error;

      setSuccessMessage(
        "Pendaftaran akun berhasil! Silakan periksa email kamu dan klik tautan verifikasi sebelum login."
      );

      setForm({
        communityName: "",
        fullName: "",
        email: "",
        password: "",
        confirmPassword: "",
      });
    } catch (error) {
      console.error("Registrasi gagal:", error);
      setErrorMessage(
        error.message || "Pendaftaran gagal. Silakan coba kembali."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#faf9f4] px-5 py-12">
      <div className="mx-auto max-w-xl rounded-3xl border border-[#e9e9df] bg-white p-7 shadow-sm md:p-10">
        <div className="mb-7 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#e9efe4] text-[#45634b]">
            <Building2 size={30} />
          </div>

          <h1 className="text-2xl font-bold text-[#294c35]">
            Daftar Komunitas HVIS
          </h1>

          <p className="mt-2 text-sm leading-6 text-[#788075]">
            Mulai bangun lingkungan yang lebih nyaman bersama HVIS.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="mb-2 block text-sm font-semibold text-[#3e5543]">
              Nama Komunitas
            </label>
            <input
              name="communityName"
              value={form.communityName}
              onChange={handleChange}
              placeholder="Contoh: Komplek Melati"
              required
              className="w-full rounded-xl border border-[#dfe4da] px-4 py-3 text-sm outline-none focus:border-[#789579]"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-[#3e5543]">
              Nama Pengurus
            </label>
            <input
              name="fullName"
              value={form.fullName}
              onChange={handleChange}
              placeholder="Masukkan nama lengkap"
              required
              className="w-full rounded-xl border border-[#dfe4da] px-4 py-3 text-sm outline-none focus:border-[#789579]"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-[#3e5543]">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="nama@email.com"
              required
              className="w-full rounded-xl border border-[#dfe4da] px-4 py-3 text-sm outline-none focus:border-[#789579]"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-[#3e5543]">
                Password
            </label>

            <div className="flex items-center rounded-xl border border-[#dfe4da] px-4 focus-within:border-[#789579]">
                    <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                    placeholder="Minimal 8 karakter"
                    minLength={8}
                    required
                    className="w-full bg-transparent py-3 text-sm outline-none"
                    />

                    <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="text-[#899287] hover:text-[#45634b]"
                    aria-label={showPassword ? "Sembunyikan password" : "Lihat password"}
                    >
                    {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                    </button>
                </div>
            </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-[#3e5543]">
                Konfirmasi Password
            </label>

            <div className="flex items-center rounded-xl border border-[#dfe4da] px-4 focus-within:border-[#789579]">
                <input
                type={showConfirmPassword ? "text" : "password"}
                name="confirmPassword"
                value={form.confirmPassword}
                onChange={handleChange}
                placeholder="Masukkan ulang password"
                minLength={8}
                required
                className="w-full bg-transparent py-3 text-sm outline-none"
                />

                <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="text-[#899287] hover:text-[#45634b]"
                aria-label={showConfirmPassword ? "Sembunyikan password" : "Lihat password"}
                >
                {showConfirmPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
            </div>
            </div>

          {errorMessage && (
            <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-600">
              {errorMessage}
            </div>
          )}

          {successMessage && (
            <div className="rounded-xl border border-green-200 bg-green-50 p-3 text-sm text-green-700">
              {successMessage}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-[#45634b] px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-[#304b36] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Memproses..." : "Daftar Komunitas"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-[#788075]">
          Sudah punya akun?{" "}
          <Link
            to="/admin/login"
            className="font-semibold text-[#45634b] hover:underline"
          >
            Login di sini
          </Link>
        </p>
      </div>
    </main>
  );
}

export default AdminRegister;
