
import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const pageContent = {
  ethics: {
    label: "EDUKASI WARGA",
    title: "Etika Bertamu & Bertetangga",
    description:
      "Pelajari sikap dan kebiasaan sederhana untuk menciptakan hubungan yang harmonis dengan tetangga.",
  },
  game: {
    label: "GAME EDUKASI",
    title: "Simulasi Kehidupan Bertetangga",
    description:
      "Belajar memahami situasi kehidupan bermasyarakat melalui permainan interaktif.",
  },
  simulation: {
    label: "SIMULASI DAMPAK",
    title: "Kenali Dampak Perilaku Kita",
    description:
      "Lihat bagaimana kebiasaan sehari-hari dapat memengaruhi kenyamanan lingkungan.",
  },
  reminders: {
    label: "INFORMASI KOMUNITAS",
    title: "Imbauan Warga",
    description:
      "Temukan pesan dan imbauan positif untuk membangun lingkungan yang lebih nyaman.",
  },
  "citizen-voice": {
    label: "RUANG ASPIRASI",
    title: "Suara Warga",
    description:
      "Sampaikan kepedulian dan aspirasi secara anonim untuk lingkungan tempat tinggal.",
  },
};

function FeaturePlaceholder() {
  const { feature } = useParams();
  const content = pageContent[feature];

  if (!content) {
    return (
      <section className="placeholder-page">
        <h1>Halaman tidak ditemukan</h1>
        <Link to="/">Kembali ke Beranda</Link>
      </section>
    );
  }

  return (
    <section className="placeholder-page">
      <span className="section-label">{content.label}</span>

      <h1>{content.title}</h1>

      <p>{content.description}</p>

      <div className="placeholder-notice">
        <span>🌱</span>
        <div>
          <strong>Halaman sedang disiapkan</strong>
          <p>
            Fitur ini akan segera hadir di HVIS.
            Nantikan pengembangannya!
          </p>
        </div>
      </div>

      <Link to="/" className="primary-button">
        <ArrowLeft size={16} />
        Kembali ke Beranda
      </Link>
    </section>
  );
}

export default FeaturePlaceholder;
