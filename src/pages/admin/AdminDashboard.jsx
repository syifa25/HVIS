
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../../lib/supabase";

import {
  LayoutDashboard,
  MessageSquare,
  Megaphone,
  Clock3,
  CheckCircle2,
  XCircle,
  Search,
  Eye,
  Send,
  LogOut,
  Menu,
  X,
  Globe,
  Copy,
  Check,
} from "lucide-react";

function AdminDashboard() {
  const navigate = useNavigate();

  const [messages, setMessages] = useState([]);
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [search, setSearch] = useState("");
  const [reminderTitle, setReminderTitle] = useState("");
  const [reminderContent, setReminderContent] = useState("");
  const [publishedReminders, setPublishedReminders] = useState([]);
  const [activeTab, setActiveTab] = useState("messages");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [regionId, setRegionId] = useState(null);
  const [regionSlug, setRegionSlug] = useState("");
  const [adminId, setAdminId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [linkCopied, setLinkCopied] = useState(false);

  // Membuat link komunitas berdasarkan slug admin
  const communityUrl = regionSlug
    ? `${window.location.origin}/${regionSlug}`
    : "";

  // Menyalin link komunitas
  const handleCopyLink = async () => {
    if (!communityUrl) return;

    try {
      await navigator.clipboard.writeText(communityUrl);
      setLinkCopied(true);
    } catch (error) {
      console.error("Gagal menyalin link:", error);
      setErrorMessage("Gagal menyalin link website.");
    }
  };

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();

    if (error) {
      setErrorMessage("Gagal keluar dari akun. Silakan coba lagi.");
      return;
    }

    navigate("/admin/login", { replace: true });
  };

  useEffect(() => {
    const fetchDashboardData = async () => {
      setLoading(true);
      setErrorMessage("");

      try {
        // Ambil session admin yang sedang login
        const {
          data: { session },
          error: sessionError,
        } = await supabase.auth.getSession();

        if (sessionError) throw sessionError;

        if (!session) {
          navigate("/admin/login", { replace: true });
          return;
        }

        // Cari komunitas milik admin
        const { data: admin, error: adminError } = await supabase
          .from("admins")
          .select("region_id")
          .eq("user_id", session.user.id)
          .maybeSingle();

        if (adminError) throw adminError;

        if (!admin) {
          throw new Error("Data komunitas admin tidak ditemukan.");
        }

        setRegionId(admin.region_id);
        setAdminId(session.user.id);

        // Ambil slug komunitas milik admin
        const { data: region, error: regionError } = await supabase
          .from("regions")
          .select("slug")
          .eq("id", admin.region_id)
          .single();

        if (regionError) throw regionError;

        setRegionSlug(region.slug);

        // Ambil aspirasi warga
        const { data: messageData, error: messageError } = await supabase
          .from("citizen_messages")
          .select("*")
          .eq("region_id", admin.region_id)
          .order("created_at", { ascending: false });

        if (messageError) throw messageError;

        // Ambil imbauan yang sudah diterbitkan
        const { data: reminderData, error: reminderError } = await supabase
          .from("reminders")
          .select("*")
          .eq("region_id", admin.region_id)
          .eq("status", "published")
          .order("published_at", { ascending: false });

        if (reminderError) throw reminderError;

        setMessages(
          (messageData || []).map((item) => ({
            ...item,
            date: new Date(item.created_at).toLocaleDateString("id-ID", {
              day: "numeric",
              month: "long",
              year: "numeric",
            }),
          }))
        );

        setPublishedReminders(
          (reminderData || []).map((item) => ({
            ...item,
            date: new Date(
              item.published_at || item.created_at
            ).toLocaleDateString("id-ID", {
              day: "numeric",
              month: "long",
              year: "numeric",
            }),
          }))
        );
      } catch (error) {
        console.error("Gagal memuat dashboard:", error);
        setErrorMessage(error.message || "Gagal memuat data dashboard.");
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, [navigate]);

  const pendingCount = messages.filter(
    (item) => item.status === "pending"
  ).length;

  const processedCount = messages.filter(
    (item) => item.status === "processed"
  ).length;

  const filteredMessages = messages.filter((item) => {
    const keyword = search.toLowerCase();

    return (
      item.category.toLowerCase().includes(keyword) ||
      item.message.toLowerCase().includes(keyword) ||
      (item.location || "").toLowerCase().includes(keyword)
    );
  });

  const selectMessage = (item) => {
    setSelectedMessage(item);
    setReminderTitle("");
    setReminderContent("");
  };

  const publishReminder = async (e) => {
    e.preventDefault();

    if (
      !selectedMessage ||
      !reminderTitle.trim() ||
      !reminderContent.trim() ||
      !regionId ||
      !adminId
    ) {
      return;
    }

    setErrorMessage("");

    try {
      // Simpan imbauan ke database
      const { data: newReminder, error: insertError } = await supabase
        .from("reminders")
        .insert({
          region_id: regionId,
          citizen_message_id: selectedMessage.id,
          title: reminderTitle.trim(),
          content: reminderContent.trim(),
          category: selectedMessage.category,
          status: "published",
          created_by: adminId,
          published_at: new Date().toISOString(),
        })
        .select()
        .single();

      if (insertError) throw insertError;

      // Ubah status aspirasi menjadi processed
      const { error: updateError } = await supabase
        .from("citizen_messages")
        .update({ status: "processed" })
        .eq("id", selectedMessage.id)
        .eq("region_id", regionId);

      if (updateError) {
        // Batalkan imbauan jika aspirasi gagal diperbarui
        await supabase
          .from("reminders")
          .delete()
          .eq("id", newReminder.id);

        throw updateError;
      }

      const formattedReminder = {
        ...newReminder,
        date: new Date(newReminder.published_at).toLocaleDateString("id-ID", {
          day: "numeric",
          month: "long",
          year: "numeric",
        }),
      };

      setPublishedReminders((prev) => [formattedReminder, ...prev]);

      setMessages((prev) =>
        prev.map((item) =>
          item.id === selectedMessage.id
            ? { ...item, status: "processed" }
            : item
        )
      );

      setSelectedMessage(null);
      setReminderTitle("");
      setReminderContent("");
      setActiveTab("reminders");
    } catch (error) {
      console.error("Gagal menerbitkan imbauan:", error);
      setErrorMessage(error.message || "Gagal menerbitkan imbauan.");
    }
  };

  const rejectMessage = async (id) => {
    setErrorMessage("");

    try {
      const { error } = await supabase
        .from("citizen_messages")
        .update({ status: "rejected" })
        .eq("id", id)
        .eq("region_id", regionId);

      if (error) throw error;

      setMessages((prev) =>
        prev.map((item) =>
          item.id === id ? { ...item, status: "rejected" } : item
        )
      );

      setSelectedMessage(null);
    } catch (error) {
      console.error("Gagal menolak aspirasi:", error);
      setErrorMessage(error.message || "Gagal menolak aspirasi.");
    }
  };

  const navigation = [
    { id: "messages", label: "Aspirasi Masuk", icon: MessageSquare },
    { id: "reminders", label: "Imbauan Terbit", icon: Megaphone },
  ];

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f7f8f4]">
        <p className="text-sm text-[#45634b]">
          Memuat dashboard...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f7f8f4] text-[#344a38]">
      {/* MOBILE HEADER */}
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-[#e8ebdf] bg-white px-5 py-4 lg:hidden">
        <span className="text-xl font-bold text-[#45634b]">HVIS Admin</span>
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="rounded-lg p-2 hover:bg-[#eef1e7]"
          aria-label="Buka menu"
        >
          {sidebarOpen ? <X /> : <Menu />}
        </button>
      </header>

      <div className="flex min-h-screen">
        {/* SIDEBAR */}
        <aside
          className={`fixed inset-y-0 left-0 z-40 w-72 border-r border-[#e8ebdf] bg-white p-6 transition-transform lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${
            sidebarOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="mb-12">
            <h1 className="text-2xl font-bold text-[#45634b]">HVIS.</h1>
            <p className="mt-1 text-xs text-[#92988d]">
              Panel Pengurus Komunitas
            </p>
          </div>

          <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-[#a0a69b]">
            Menu Utama
          </p>

          <nav className="space-y-2">
            {navigation.map((item) => {
              const Icon = item.icon;

              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setSelectedMessage(null);
                    setSidebarOpen(false);
                  }}
                  className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-medium transition ${
                    activeTab === item.id
                      ? "bg-[#e9efe4] text-[#45634b]"
                      : "text-[#788075] hover:bg-[#f5f6f1]"
                  }`}
                >
                  <Icon size={19} />
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="absolute bottom-6 left-6 right-6">
            <div className="mb-5 rounded-xl bg-[#f3f5ef] p-4">
              <p className="text-sm font-semibold text-[#45634b]">
                Pengurus Komunitas
              </p>
              <p className="mt-1 text-xs text-[#92988d]">
                Admin HVIS
              </p>
            </div>

            <button
              onClick={() => navigate(`/${regionSlug}`)}
              disabled={!regionSlug}
              className="mb-2 flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm text-[#45634b] hover:bg-[#f5f6f1] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Globe size={18} />
              Kembali ke Website
            </button>

            <button
              onClick={handleLogout}
              className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm text-[#788075] hover:bg-[#f5f6f1]"
            >
              <LogOut size={18} />
              Keluar dari Dashboard
            </button>
          </div>
        </aside>

        {sidebarOpen && (
          <button
            aria-label="Tutup menu"
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 z-30 bg-black/30 lg:hidden"
          />
        )}

        {/* MAIN CONTENT */}
        <main className="min-w-0 flex-1 px-5 py-8 md:px-8 lg:px-10">
          <div className="mx-auto max-w-6xl">
            {errorMessage && (
              <div className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                {errorMessage}
              </div>
            )}

            <div className="mb-8">
              <p className="text-sm text-[#899287]">
                Dashboard /{" "}
                {activeTab === "messages"
                  ? "Aspirasi Masuk"
                  : "Imbauan Terbit"}
              </p>

              <h2 className="mt-2 text-2xl font-bold text-[#294c35] md:text-3xl">
                {activeTab === "messages"
                  ? "Kelola Aspirasi Warga"
                  : "Imbauan yang Diterbitkan"}
              </h2>

              <p className="mt-2 text-sm text-[#899287]">
                Tinjau masukan warga dan bangun lingkungan yang lebih baik.
              </p>
            </div>

            {/* COMMUNITY WEBSITE LINK */}
            <section className="mb-8 rounded-2xl border border-[#e8ebdf] bg-white p-5">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-[#e9efe4] p-3 text-[#45634b]">
                  <Globe size={22} />
                </div>

                <div>
                  <h3 className="font-bold text-[#294c35]">
                    Link Website Komunitas
                  </h3>
                  <p className="text-xs text-[#92988d]">
                    Bagikan link ini kepada warga komunitas.
                  </p>
                </div>
              </div>

              <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                <input
                  type="text"
                  readOnly
                  value={communityUrl}
                  className="min-w-0 flex-1 rounded-xl border border-[#e5e8df] bg-[#f7f8f4] px-4 py-3 text-sm"
                />

                <button
                  type="button"
                  onClick={handleCopyLink}
                  disabled={!communityUrl}
                  className="flex items-center justify-center gap-2 rounded-xl bg-[#45634b] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#304b36] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {linkCopied ? <Check size={17} /> : <Copy size={17} />}
                  {linkCopied ? "Tersalin!" : "Salin Link"}
                </button>
              </div>

              <p className="mt-3 text-xs text-[#92988d]">
                Link ini merupakan alamat website komunitas yang terhubung
                dengan akun pengurus.
              </p>
            </section>

            {/* STATISTICS */}
            <div className="mb-8 grid gap-4 sm:grid-cols-3">
              <StatCard
                icon={MessageSquare}
                label="Total Aspirasi"
                value={messages.length}
              />

              <StatCard
                icon={Clock3}
                label="Menunggu Ditinjau"
                value={pendingCount}
              />

              <StatCard
                icon={CheckCircle2}
                label="Sudah Diproses"
                value={processedCount}
              />
            </div>

            {activeTab === "messages" ? (
              <div className="grid items-start gap-6 xl:grid-cols-[1fr_0.9fr]">
                {/* MESSAGE LIST */}
                <section className="rounded-2xl border border-[#e8ebdf] bg-white p-5">
                  <div className="mb-5">
                    <h3 className="font-bold text-[#294c35]">
                      Daftar Aspirasi
                    </h3>
                    <p className="mt-1 text-xs text-[#92988d]">
                      Pesan warga bersifat privat.
                    </p>
                  </div>

                  <div className="relative mb-5">
                    <Search
                      size={17}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-[#92988d]"
                    />

                    <input
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      placeholder="Cari aspirasi..."
                      className="w-full rounded-xl border border-[#e5e8df] py-3 pl-10 pr-4 text-sm outline-none focus:border-[#789579]"
                    />
                  </div>

                  <div className="space-y-3">
                    {filteredMessages.length > 0 ? (
                      filteredMessages.map((item) => (
                        <button
                          key={item.id}
                          onClick={() => selectMessage(item)}
                          className={`w-full rounded-xl border p-4 text-left transition ${
                            selectedMessage?.id === item.id
                              ? "border-[#789579] bg-[#f3f6ef]"
                              : "border-[#edf0e8] hover:bg-[#fafbf8]"
                          }`}
                        >
                          <div className="mb-3 flex items-center justify-between gap-2">
                            <span className="rounded-full bg-[#e9efe4] px-3 py-1 text-xs font-medium text-[#45634b]">
                              {item.category}
                            </span>

                            <StatusLabel status={item.status} />
                          </div>

                          <p className="line-clamp-2 text-sm leading-6 text-[#58665a]">
                            {item.message}
                          </p>

                          <div className="mt-3 flex items-center justify-between text-xs text-[#92988d]">
                            <span>{item.location}</span>
                            <span>{item.date}</span>
                          </div>
                        </button>
                      ))
                    ) : (
                      <p className="py-10 text-center text-sm text-[#92988d]">
                        Tidak ada aspirasi ditemukan.
                      </p>
                    )}
                  </div>
                </section>

                {/* MESSAGE DETAIL & EDITOR */}
                <section className="rounded-2xl border border-[#e8ebdf] bg-white p-5">
                  {selectedMessage ? (
                    <>
                      <div className="mb-5 flex items-center justify-between">
                        <h3 className="font-bold text-[#294c35]">
                          Detail Aspirasi
                        </h3>
                        <Eye size={19} className="text-[#789579]" />
                      </div>

                      <div className="rounded-xl bg-[#f5f6f1] p-4">
                        <div className="mb-3 flex flex-wrap gap-2">
                          <span className="rounded-full bg-[#e4eadf] px-3 py-1 text-xs text-[#45634b]">
                            {selectedMessage.category}
                          </span>

                          <span className="text-xs text-[#92988d]">
                            {selectedMessage.date}
                          </span>
                        </div>

                        <p className="text-sm leading-7 text-[#58665a]">
                          {selectedMessage.message}
                        </p>

                        <p className="mt-3 text-xs text-[#92988d]">
                          Lokasi:{" "}
                          {selectedMessage.location || "Tidak disebutkan"}
                        </p>
                      </div>

                      {selectedMessage.status === "pending" ? (
                        <>
                          <div className="my-6">
                            <h3 className="font-bold text-[#294c35]">
                              Olah Menjadi Imbauan
                            </h3>

                            <p className="mt-1 text-xs leading-5 text-[#92988d]">
                              Tulis ulang sebagai pengingat umum. Jangan
                              menyalin pesan mentah atau menyebut identitas
                              seseorang.
                            </p>
                          </div>

                          <form onSubmit={publishReminder} className="space-y-4">
                            <div>
                              <label className="mb-2 block text-sm font-medium">
                                Judul Imbauan
                              </label>

                              <input
                                value={reminderTitle}
                                onChange={(e) =>
                                  setReminderTitle(e.target.value)
                                }
                                required
                                placeholder="Contoh: Mari Jaga Kenyamanan Bersama"
                                className="w-full rounded-xl border border-[#e5e8df] px-4 py-3 text-sm outline-none focus:border-[#789579]"
                              />
                            </div>

                            <div>
                              <label className="mb-2 block text-sm font-medium">
                                Isi Imbauan
                              </label>

                              <textarea
                                rows={5}
                                value={reminderContent}
                                onChange={(e) =>
                                  setReminderContent(e.target.value)
                                }
                                required
                                placeholder="Tuliskan imbauan dengan bahasa yang netral dan sopan..."
                                className="w-full resize-y rounded-xl border border-[#e5e8df] px-4 py-3 text-sm leading-6 outline-none focus:border-[#789579]"
                              />
                            </div>

                            <button
                              type="submit"
                              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#45634b] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#304b36]"
                            >
                              <Send size={17} />
                              Terbitkan Imbauan
                            </button>

                            <button
                              type="button"
                              onClick={() =>
                                rejectMessage(selectedMessage.id)
                              }
                              className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#eadcda] px-5 py-3 text-sm font-medium text-[#a45c52] hover:bg-[#fbf3f1]"
                            >
                              <XCircle size={17} />
                              Tolak Aspirasi
                            </button>
                          </form>
                        </>
                      ) : (
                        <div className="mt-5 rounded-xl bg-[#e9efe4] p-4 text-sm text-[#45634b]">
                          {selectedMessage.status === "rejected"
                            ? "Aspirasi ini telah ditolak."
                            : "Aspirasi ini sudah diproses."}
                        </div>
                      )}
                    </>
                  ) : (
                    <div className="flex min-h-[420px] flex-col items-center justify-center text-center">
                      <div className="rounded-2xl bg-[#eef1e7] p-5 text-[#789579]">
                        <MessageSquare size={32} />
                      </div>

                      <h3 className="mt-5 font-bold text-[#45634b]">
                        Pilih Aspirasi
                      </h3>

                      <p className="mt-2 max-w-xs text-sm leading-6 text-[#92988d]">
                        Pilih salah satu pesan di sebelah kiri untuk membaca
                        dan mengolahnya menjadi imbauan.
                      </p>
                    </div>
                  )}
                </section>
              </div>
            ) : (
              /* PUBLISHED REMINDERS */
              <section className="rounded-2xl border border-[#e8ebdf] bg-white p-5">
                <h3 className="mb-5 font-bold text-[#294c35]">
                  Imbauan yang Sudah Diterbitkan
                </h3>

                {publishedReminders.length > 0 ? (
                  <div className="grid gap-4 md:grid-cols-2">
                    {publishedReminders.map((item) => (
                      <article
                        key={item.id}
                        className="rounded-xl border border-[#e8ebdf] p-5"
                      >
                        <span className="rounded-full bg-[#e9efe4] px-3 py-1 text-xs text-[#45634b]">
                          {item.category}
                        </span>

                        <h4 className="mt-4 font-bold text-[#294c35]">
                          {item.title}
                        </h4>

                        <p className="mt-2 text-sm leading-6 text-[#737b70]">
                          {item.content}
                        </p>

                        <p className="mt-4 text-xs text-[#92988d]">
                          Diterbitkan: {item.date}
                        </p>
                      </article>
                    ))}
                  </div>
                ) : (
                  <div className="py-16 text-center">
                    <Megaphone
                      size={32}
                      className="mx-auto text-[#a4b48e]"
                    />

                    <h4 className="mt-4 font-semibold text-[#45634b]">
                      Belum Ada Imbauan Terbit
                    </h4>

                    <p className="mt-2 text-sm text-[#92988d]">
                      Imbauan yang diterbitkan akan muncul di sini.
                    </p>
                  </div>
                )}
              </section>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}

function StatCard({ icon: Icon, label, value }) {
  return (
    <div className="rounded-2xl border border-[#e8ebdf] bg-white p-5">
      <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-[#e9efe4] text-[#45634b]">
        <Icon size={20} />
      </div>

      <p className="text-sm text-[#92988d]">{label}</p>
      <p className="mt-1 text-2xl font-bold text-[#294c35]">{value}</p>
    </div>
  );
}

function StatusLabel({ status }) {
  const styles = {
    pending: "bg-[#f7f0df] text-[#987b42]",
    processed: "bg-[#e9efe4] text-[#45634b]",
    rejected: "bg-[#f8e9e7] text-[#a45c52]",
  };

  const labels = {
    pending: "Menunggu",
    processed: "Diproses",
    rejected: "Ditolak",
  };

  return (
    <span
      className={`rounded-full px-3 py-1 text-xs font-medium ${
        styles[status] || ""
      }`}
    >
      {labels[status] || status}
    </span>
  );
}

export default AdminDashboard;
