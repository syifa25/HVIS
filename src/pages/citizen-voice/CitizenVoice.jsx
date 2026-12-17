
import { supabase } from "../../lib/supabase";
import { useParams } from "react-router-dom";
import { useState } from "react";
import {
  MessageCircle,
  ShieldCheck,
  Send,
  CheckCircle2,
  Heart,
  Info,
} from "lucide-react";

function CitizenVoice() {
  const [form, setForm] = useState({
    category: "",
    location: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const { regionSlug } = useParams();
  const isPreview = !regionSlug;

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Halaman umum hanya untuk preview
    if (isPreview) return;

    if (!form.category || form.message.trim().length < 10) return;

    setIsSubmitting(true);
    setErrorMessage("");

    try {
      // Ambil ID komunitas berdasarkan slug
      const { data: region, error: regionError } = await supabase
        .from("regions")
        .select("id")
        .eq("slug", regionSlug)
        .single();

      if (regionError || !region) {
        throw new Error("Komunitas tidak ditemukan.");
      }

      // Kirim aspirasi melalui Edge Function
      const { data, error } = await supabase.functions.invoke(
        "submit-citizen-message",
        {
          body: {
            region_id: region.id,
            category: form.category,
            location: form.location.trim() || null,
            message: form.message.trim(),
          },
        }
      );

      if (error) throw error;

      if (!data?.success) {
        throw new Error(data?.error || "Pesan gagal dikirim.");
      }

      setSubmitted(true);

      setForm({
        category: "",
        location: "",
        message: "",
      });
    } catch (error) {
      console.error("Gagal mengirim aspirasi:", error);

      setErrorMessage(
        error.message || "Terjadi kesalahan. Silakan coba kembali."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#faf9f4] pb-20">
      {/* HERO */}
      <section className="bg-[#eef1e7] px-5 py-16 text-center md:py-20">
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#dce6d3] text-[#45634b]">
          <MessageCircle size={30} />
        </div>

        <span className="text-xs font-bold tracking-[0.2em] text-[#66806a]">
          RUANG ASPIRASI WARGA
        </span>

        <h1 className="mx-auto mt-4 max-w-3xl text-3xl font-bold leading-tight text-[#294c35] md:text-5xl">
          Setiap Suara Punya Arti.
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#68766a] md:text-base">
          Punya keresahan atau masukan tentang lingkungan sekitar?
          Sampaikan melalui HVIS. Kepedulian kecil dapat menjadi
          awal perubahan yang lebih baik.
        </p>
      </section>

      {/* FORM CONTENT */}
      <section className="mx-auto grid max-w-6xl gap-8 px-5 py-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
        {/* INFORMATION */}
        <div className="space-y-5">
          <div className="rounded-2xl bg-[#e9efe4] p-6">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-white text-[#45634b]">
              <ShieldCheck size={25} />
            </div>

            <h2 className="text-lg font-bold text-[#294c35]">
              Ruang Aman untuk Bersuara
            </h2>

            <p className="mt-3 text-sm leading-7 text-[#657365]">
              Kamu tidak perlu mengisi nama atau nomor telepon.
              Aspirasi akan ditinjau oleh pengurus sebelum
              diolah menjadi imbauan umum.
            </p>
          </div>

          <div className="rounded-2xl border border-[#e8e6dc] bg-white p-6">
            <div className="flex items-center gap-3 text-[#45634b]">
              <Heart size={21} />
              <h3 className="font-semibold">Sampaikan dengan Bijak</h3>
            </div>

            <ul className="mt-4 space-y-3 text-sm leading-6 text-[#737b70]">
              <li>• Ceritakan masalah dengan jelas dan jujur.</li>
              <li>• Hindari menyebut nama atau identitas pribadi orang lain.</li>
              <li>• Gunakan bahasa yang sopan dan saling menghargai.</li>
              <li>• Fokus pada situasi, bukan menyerang seseorang.</li>
            </ul>
          </div>

          <div className="flex gap-3 rounded-xl border border-[#e8dfc8] bg-[#f7f0df] p-4">
            <Info className="mt-0.5 shrink-0 text-[#987b42]" size={19} />

            <p className="text-xs leading-6 text-[#82734f]">
              Pesan yang kamu kirim bersifat pribadi dan tidak
              otomatis ditampilkan kepada warga lain.
            </p>
          </div>
        </div>

        {/* FORM */}
        <div className="rounded-2xl border border-[#e9e9df] bg-white p-6 shadow-sm md:p-8">
          {isPreview && (
            <div className="mb-6 rounded-xl border border-[#e8dfc8] bg-[#f7f0df] p-4 text-sm leading-6 text-[#82734f]">
              Ini adalah tampilan preview HVIS. Pengiriman aspirasi
              hanya tersedia melalui halaman komunitas masing-masing.
            </div>
          )}

          {submitted ? (
            <div className="py-12 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#e9efe4] text-[#45634b]">
                <CheckCircle2 size={34} />
              </div>

              <h2 className="mt-5 text-2xl font-bold text-[#294c35]">
                Terima Kasih Sudah Bersuara!
              </h2>

              <p className="mx-auto mt-3 max-w-sm text-sm leading-7 text-[#778176]">
                Aspirasi kamu berhasil disimpan dan akan ditinjau
                oleh pengurus komunitas. Terima kasih sudah peduli!
              </p>

              <button
                onClick={() => setSubmitted(false)}
                className="mt-7 rounded-xl bg-[#45634b] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#304b36]"
              >
                Kirim Masukan Lain
              </button>
            </div>
          ) : (
            <>
              <div className="mb-7">
                <span className="text-xs font-bold tracking-widest text-[#789078]">
                  ASPIRASI KOMUNITAS
                </span>

                <h2 className="mt-2 text-2xl font-bold text-[#294c35]">
                  Sampaikan Suaramu
                </h2>

                <p className="mt-2 text-sm text-[#858b80]">
                  Ceritakan hal yang ingin kamu sampaikan.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label
                    htmlFor="category"
                    className="mb-2 block text-sm font-semibold text-[#3e5543]"
                  >
                    Kategori Masukan
                  </label>

                  <select
                    id="category"
                    name="category"
                    value={form.category}
                    onChange={handleChange}
                    disabled={isPreview}
                    required
                    className="w-full rounded-xl border border-[#dfe4da] bg-[#fdfdfb] px-4 py-3 text-sm text-[#344a38] outline-none focus:border-[#789579] focus:ring-2 focus:ring-[#789579]/20 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <option value="">Pilih kategori</option>
                    <option value="Kebersihan">Kebersihan Lingkungan</option>
                    <option value="Ketertiban">Ketertiban Lingkungan</option>
                    <option value="Kebisingan">Kebisingan</option>
                    <option value="Hubungan Warga">Hubungan Antarwarga</option>
                    <option value="Fasilitas Umum">Fasilitas Umum</option>
                    <option value="Lainnya">Lainnya</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="location"
                    className="mb-2 block text-sm font-semibold text-[#3e5543]"
                  >
                    Lokasi Kejadian{" "}
                    <span className="font-normal text-[#999]">
                      (Opsional)
                    </span>
                  </label>

                  <input
                    id="location"
                    name="location"
                    type="text"
                    value={form.location}
                    onChange={handleChange}
                    disabled={isPreview}
                    placeholder="Contoh: sekitar jalan utama"
                    className="w-full rounded-xl border border-[#dfe4da] bg-[#fdfdfb] px-4 py-3 text-sm outline-none focus:border-[#789579] focus:ring-2 focus:ring-[#789579]/20 disabled:cursor-not-allowed disabled:opacity-60"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="mb-2 block text-sm font-semibold text-[#3e5543]"
                  >
                    Pesan atau Masukan
                  </label>

                  <textarea
                    id="message"
                    name="message"
                    rows={6}
                    value={form.message}
                    onChange={handleChange}
                    disabled={isPreview}
                    required
                    minLength={10}
                    placeholder="Ceritakan keresahan atau masukanmu di sini..."
                    className="w-full resize-y rounded-xl border border-[#dfe4da] bg-[#fdfdfb] px-4 py-3 text-sm leading-6 outline-none focus:border-[#789579] focus:ring-2 focus:ring-[#789579]/20 disabled:cursor-not-allowed disabled:opacity-60"
                  />

                  <p className="mt-2 text-xs text-[#999]">
                    Minimal 10 karakter.
                  </p>
                </div>

                {errorMessage && (
                  <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-600">
                    {errorMessage}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isPreview || isSubmitting}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#45634b] px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-[#304b36] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isPreview
                    ? "Preview Saja"
                    : isSubmitting
                      ? "Mengirim Aspirasi..."
                      : "Kirim Aspirasi"}

                  {!isPreview && !isSubmitting && <Send size={17} />}
                </button>
              </form>
            </>
          )}
        </div>
      </section>
    </div>
  );
}

export default CitizenVoice;
