
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
  Megaphone,
  Search,
  CalendarDays,
  Sparkles,
  Heart,
  Info,
} from "lucide-react";
import { supabase } from "../../lib/supabase";

// Contoh data khusus untuk halaman preview.
// Data ini tidak berasal dari database komunitas.
const previewReminders = [
  {
    id: "preview-1",
    title: "Jaga Kebersihan Lingkungan Bersama",
    content:
      "Mari membiasakan diri membuang sampah pada tempatnya dan menjaga kebersihan area sekitar. Lingkungan yang bersih dimulai dari kepedulian setiap warga.",
    category: "Kebersihan",
    published_at: null,
  },
  {
    id: "preview-2",
    title: "Saling Menghargai Waktu Istirahat",
    content:
      "Hindari aktivitas yang menimbulkan suara berlebihan, terutama pada malam hari. Mari bersama menjaga kenyamanan dan ketenangan lingkungan.",
    category: "Ketertiban",
    published_at: null,
  },
  {
    id: "preview-3",
    title: "Bangun Hubungan Baik Antarwarga",
    content:
      "Saling menyapa, menghormati perbedaan, dan membantu tetangga merupakan langkah sederhana untuk menciptakan lingkungan yang harmonis.",
    category: "Hubungan Warga",
    published_at: null,
  },
];

function Reminders() {
  const { regionSlug } = useParams();
  const isPreview = !regionSlug;

  const [reminders, setReminders] = useState([]);
  const [activeCategory, setActiveCategory] = useState("Semua");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    let isMounted = true;

    const fetchReminders = async () => {
      setLoading(true);
      setErrorMessage("");

      // Halaman umum hanya menggunakan data demo.
      if (isPreview) {
        if (isMounted) {
          setReminders(previewReminders);
          setLoading(false);
        }
        return;
      }

      try {
        // Ambil komunitas berdasarkan slug URL.
        const { data: region, error: regionError } = await supabase
          .from("regions")
          .select("id")
          .eq("slug", regionSlug)
          .maybeSingle();

        if (regionError) throw regionError;

        if (!region) {
          throw new Error("Komunitas tidak ditemukan.");
        }

        // Ambil hanya imbauan yang sudah diterbitkan.
        const { data, error } = await supabase
          .from("reminders")
          .select("*")
          .eq("region_id", region.id)
          .eq("status", "published")
          .order("published_at", { ascending: false });

        if (error) throw error;

        if (isMounted) {
          setReminders(data || []);
        }
      } catch (error) {
        console.error("Gagal mengambil imbauan:", error);

        if (isMounted) {
          setReminders([]);
          setErrorMessage(
            error.message || "Gagal memuat imbauan."
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchReminders();

    return () => {
      isMounted = false;
    };
  }, [isPreview, regionSlug]);

  // Kategori berdasarkan data yang ditampilkan.
  const categories = [
    "Semua",
    ...new Set(
      reminders.map((item) => item.category).filter(Boolean)
    ),
  ];

  const filteredReminders = reminders.filter((item) => {
    const matchesCategory =
      activeCategory === "Semua" ||
      item.category === activeCategory;

    const keyword = search.toLowerCase();

    const matchesSearch =
      (item.title || "").toLowerCase().includes(keyword) ||
      (item.content || "").toLowerCase().includes(keyword);

    return matchesCategory && matchesSearch;
  });

  const formatDate = (date) => {
    if (!date) return "Contoh tampilan";

    return new Date(date).toLocaleDateString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  return (
    <main className="min-h-screen bg-[#faf9f4] pb-20">
      {/* HERO */}
      <section className="bg-[#eef1e7] px-5 py-16 text-center md:py-20">
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#dce6d3] text-[#45634b]">
          <Megaphone size={30} />
        </div>

        <span className="text-xs font-bold tracking-[0.2em] text-[#66806a]">
          INFORMASI KOMUNITAS
        </span>

        <h1 className="mx-auto mt-4 max-w-3xl text-3xl font-bold leading-tight text-[#294c35] md:text-5xl">
          Imbauan untuk Kita Semua.
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#68766a] md:text-base">
          Pengingat sederhana untuk membangun lingkungan
          yang nyaman, tertib, dan saling menghargai.
        </p>
      </section>

      {/* CONTENT */}
      <section className="mx-auto max-w-6xl px-5 py-12">
        {/* PREVIEW NOTICE */}
        {isPreview && (
          <div className="mb-6 flex items-start gap-3 rounded-xl border border-[#e8dfc8] bg-[#f7f0df] p-4">
            <Info
              size={20}
              className="mt-0.5 shrink-0 text-[#987b42]"
            />
            <p className="text-sm leading-6 text-[#82734f]">
              Kamu sedang melihat preview HVIS. Imbauan di bawah
              merupakan contoh tampilan, bukan data komunitas asli.
            </p>
          </div>
        )}

        {/* INTRO */}
        <div className="mb-8 flex items-start gap-3 rounded-2xl border border-[#e5e9df] bg-white p-5">
          <div className="rounded-xl bg-[#e9efe4] p-3 text-[#45634b]">
            <Heart size={22} />
          </div>

          <div>
            <h2 className="font-bold text-[#294c35]">
              Berawal dari Kepedulian
            </h2>

            <p className="mt-1 text-sm leading-6 text-[#788075]">
              Imbauan ini disusun oleh pengurus berdasarkan
              masukan dan kebutuhan lingkungan. Mari jadikan
              pengingat ini sebagai langkah kecil untuk
              hidup berdampingan dengan lebih baik.
            </p>
          </div>
        </div>

        {/* SEARCH */}
        <div className="mb-6">
          <div className="relative">
            <Search
              size={19}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#899287]"
            />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari imbauan..."
              className="w-full rounded-xl border border-[#e1e5dc] bg-white py-3.5 pl-12 pr-4 text-sm text-[#344a38] outline-none focus:border-[#789579] focus:ring-2 focus:ring-[#789579]/20"
            />
          </div>
        </div>

        {/* FILTER */}
        <div className="mb-8 flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`rounded-full px-5 py-2.5 text-sm font-medium transition ${
                activeCategory === category
                  ? "bg-[#45634b] text-white"
                  : "border border-[#dfe4da] bg-white text-[#657365] hover:bg-[#eef1e7]"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* LIST HEADER */}
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-xl font-bold text-[#294c35]">
            Imbauan Terbaru
          </h2>

          <span className="text-xs text-[#899287]">
            {filteredReminders.length} imbauan
          </span>
        </div>

        {/* LOADING */}
        {loading ? (
          <div className="rounded-2xl bg-white px-5 py-16 text-center">
            <p className="text-sm text-[#899287]">
              Memuat imbauan...
            </p>
          </div>
        ) : errorMessage ? (
          <div className="rounded-2xl border border-red-200 bg-red-50 px-5 py-10 text-center">
            <p className="text-sm text-red-600">
              {errorMessage}
            </p>
          </div>
        ) : filteredReminders.length > 0 ? (
          <div className="grid gap-5 md:grid-cols-2">
            {filteredReminders.map((item) => (
              <article
                key={item.id}
                className="rounded-2xl border border-[#e9e9df] bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="mb-5 flex items-center justify-between gap-3">
                  <span className="rounded-full bg-[#e9efe4] px-3 py-1.5 text-xs font-semibold text-[#45634b]">
                    {item.category}
                  </span>

                  <Sparkles
                    size={19}
                    className="shrink-0 text-[#a4b48e]"
                  />
                </div>

                <h3 className="text-lg font-bold leading-snug text-[#294c35]">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#737b70]">
                  {item.content}
                </p>

                <div className="mt-6 flex items-center gap-2 border-t border-[#f0f0e9] pt-4 text-xs text-[#92988d]">
                  <CalendarDays size={15} />
                  {formatDate(item.published_at || item.created_at)}
                </div>

                <p className="mt-3 text-xs font-medium text-[#66806a]">
                  {isPreview
                    ? "Contoh imbauan HVIS"
                    : "Diterbitkan oleh Pengurus Komunitas"}
                </p>
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-[#dfe4da] bg-white px-5 py-16 text-center">
            <Search
              size={30}
              className="mx-auto text-[#a4b48e]"
            />

            <h3 className="mt-4 font-semibold text-[#45634b]">
              Imbauan tidak ditemukan
            </h3>

            <p className="mt-2 text-sm text-[#899287]">
              {reminders.length === 0
                ? "Belum ada imbauan yang diterbitkan oleh pengurus."
                : "Coba gunakan kata kunci atau kategori lainnya."}
            </p>
          </div>
        )}
      </section>
    </main>
  );
}

export default Reminders;
