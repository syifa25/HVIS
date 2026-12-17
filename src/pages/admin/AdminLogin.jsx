
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  LockKeyhole,
  Mail,
  ArrowLeft,
  CheckCircle2,
  Copy,
  ExternalLink,
  X,
  Eye,
  EyeOff,
} from "lucide-react";
import { supabase } from "../../lib/supabase";

function AdminLogin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [communityResult, setCommunityResult] = useState(null);
  const [copyMessage, setCopyMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false);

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

      const { data: admin, error: adminError } = await supabase
        .from("admins")
        .select("id")
        .eq("user_id", data.user.id)
        .maybeSingle();

      if (adminError) throw adminError;

      if (!admin) {
        const { data: registrationData, error: registrationError } =
          await supabase.functions.invoke(
            "complete-community-registration",
            { body: {} }
          );

        if (registrationError) {
          await supabase.auth.signOut();
          throw registrationError;
        }

        if (!registrationData?.success) {
          await supabase.auth.signOut();
          throw new Error(
            registrationData?.error || "Pendaftaran komunitas gagal."
          );
        }

        const community = registrationData.community;

        setCommunityResult({
          name: community.name,
          url: `${window.location.origin}${community.url}`,
        });

        return;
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

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(communityResult.url);
      setCopyMessage("Link berhasil disalin!");
    } catch (error) {
      console.error("Gagal menyalin link:", error);
      setCopyMessage("Gagal menyalin. Silakan salin link secara manual.");
    }
  };

  const handleContinue = () => {
    navigate("/admin/dashboard", { replace: true });
  };

  return (
    <>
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

              <div className="flex items-center rounded-xl border border-[#dfe4da] px-4 focus-within:border-[#789579]">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  placeholder="Masukkan password"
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

          <div className="mt-7 space-y-3 text-center">
            <p className="text-sm text-[#899287]">
              Belum punya akun?
              <Link
                to="/admin/register"
                className="ml-1 font-semibold text-[#45634b] hover:underline"
              >
                Daftarkan komunitas
              </Link>
            </p>

            <p className="text-xs leading-6 text-[#92988d]">
              Halaman khusus pengurus komunitas HVIS.
            </p>
          </div>
        </div>
      </div>

      {/* Modal keberhasilan registrasi */}
      {communityResult && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#1c2b20]/50 px-5 py-8 backdrop-blur-sm">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="success-title"
            className="relative w-full max-w-md rounded-3xl bg-white p-7 shadow-2xl sm:p-9"
          >
            <button
              type="button"
              onClick={handleContinue}
              aria-label="Tutup modal"
              className="absolute right-5 top-5 rounded-full p-2 text-[#92988d] transition hover:bg-[#f1f3ed] hover:text-[#45634b]"
            >
              <X size={20} />
            </button>

            <div className="mb-5 flex justify-center">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#e9efe4]">
                <CheckCircle2 size={43} className="text-[#45634b]" />
              </div>
            </div>

            <div className="mb-7 text-center">
              <h2
                id="success-title"
                className="text-2xl font-bold text-[#294c35]"
              >
                Komunitas Berhasil Dibuat!
              </h2>

              <p className="mt-3 text-sm leading-6 text-[#899287]">
                Komunitas <strong className="text-[#45634b]">{communityResult.name}</strong>{" "}
                sekarang sudah siap menggunakan HVIS.
              </p>
            </div>

            <div className="mb-5 rounded-2xl border border-[#e4e9df] bg-[#f7f8f4] p-4">
              <p className="mb-2 text-xs font-bold tracking-wider text-[#899287]">
                LINK KOMUNITAS
              </p>

              <p className="break-all text-sm font-medium leading-6 text-[#45634b]">
                {communityResult.url}
              </p>
            </div>

            {copyMessage && (
              <p className="mb-3 text-center text-xs text-[#45634b]">
                {copyMessage}
              </p>
            )}

            <div className="space-y-3">
              <button
                type="button"
                onClick={handleCopyLink}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#45634b] px-5 py-3.5 text-sm font-semibold text-[#45634b] transition hover:bg-[#f1f5ed]"
              >
                <Copy size={17} />
                Salin Link Komunitas
              </button>

              <button
                type="button"
                onClick={handleContinue}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#45634b] px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-[#304b36]"
              >
                Lanjutkan ke Dashboard
                <ExternalLink size={17} />
              </button>
            </div>

            <p className="mt-5 text-center text-xs leading-5 text-[#92988d]">
              Bagikan link komunitas kepada warga agar mereka dapat mengakses HVIS.
            </p>
          </div>
        </div>
      )}
    </>
  );
}

export default AdminLogin;
