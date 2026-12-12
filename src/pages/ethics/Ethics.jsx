
import { Link } from "react-router-dom";
import {
  Home,
  Users,
  CheckCircle2,
  XCircle,
  Heart,
  ArrowRight,
} from "lucide-react";

const visitingTips = [
  {
    type: "do",
    title: "Memberi kabar sebelum datang",
    description: "Menghubungi tuan rumah terlebih dahulu agar mereka bisa mempersiapkan diri.",
  },
  {
    type: "do",
    title: "Menjaga sikap dan tutur kata",
    description: "Berbicara dengan sopan serta menghargai tuan rumah.",
  },
  {
    type: "do",
    title: "Memperhatikan waktu berkunjung",
    description: "Menghindari waktu istirahat atau waktu yang kurang tepat.",
  },
  {
    type: "dont",
    title: "Datang tanpa memperhatikan keadaan",
    description: "Memaksakan kunjungan ketika tuan rumah sedang sibuk atau beristirahat.",
  },
  {
    type: "dont",
    title: "Berada terlalu lama tanpa izin",
    description: "Mengabaikan waktu dan kenyamanan orang yang dikunjungi.",
  },
];

const neighborTips = [
  {
    type: "do",
    title: "Menghormati waktu istirahat",
    description: "Menjaga suara agar tidak mengganggu ketenangan tetangga.",
  },
  {
    type: "do",
    title: "Menjaga kebersihan lingkungan",
    description: "Membuang sampah pada tempatnya dan menjaga area bersama.",
  },
  {
    type: "do",
    title: "Menghargai ruang bersama",
    description: "Tidak menggunakan jalan atau fasilitas umum untuk kepentingan pribadi secara berlebihan.",
  },
  {
    type: "dont",
    title: "Membuat kebisingan berlebihan",
    description: "Memutar musik atau membuat suara keras tanpa mempertimbangkan warga sekitar.",
  },
  {
    type: "dont",
    title: "Mengganggu akses tetangga",
    description: "Memarkir kendaraan hingga menghalangi jalan atau akses rumah orang lain.",
  },
];

function EthicsCard({ item }) {
  const isGood = item.type === "do";

  return (
    <article className={`ethics-card ${isGood ? "good" : "bad"}`}>
      <div className="ethics-card-icon">
        {isGood ? (
          <CheckCircle2 size={21} />
        ) : (
          <XCircle size={21} />
        )}
      </div>

      <div>
        <h3>{item.title}</h3>
        <p>{item.description}</p>
      </div>
    </article>
  );
}

function EthicsSection({ icon, title, description, items }) {
  return (
    <section className="ethics-topic">
      <div className="ethics-topic-heading">
        <div className="ethics-topic-icon">{icon}</div>
        <div>
          <h2>{title}</h2>
          <p>{description}</p>
        </div>
      </div>

      <div className="ethics-list">
        {items.map((item, index) => (
          <EthicsCard key={index} item={item} />
        ))}
      </div>
    </section>
  );
}

function Ethics() {
  return (
    <div className="ethics-page">
      <section className="ethics-hero">
        <span className="section-label">EDUKASI KEHIDUPAN BERMASYARAKAT</span>

        <h1>
          Hidup Bertetangga,
          <span> Saling Menghargai.</span>
        </h1>

        <p>
          Lingkungan yang nyaman dimulai dari sikap sederhana.
          Belajar menghargai orang lain, menjaga kenyamanan bersama,
          dan membangun hubungan baik dengan tetangga.
        </p>

        <a href="#panduan-etika" className="primary-button">
          Pelajari Etika <ArrowRight size={17} />
        </a>
      </section>

      <section className="ethics-intro">
        <div className="ethics-intro-icon">
          <Heart size={30} />
        </div>
        <div>
          <h2>Kenyamanan adalah tanggung jawab bersama.</h2>
          <p>
            Setiap orang memiliki kebiasaan dan kebutuhan yang berbeda.
            Dengan saling menghormati, kita dapat menciptakan lingkungan
            tempat tinggal yang lebih harmonis.
          </p>
        </div>
      </section>

      <section id="panduan-etika" className="ethics-content">
        <div className="ethics-heading">
          <span className="section-label">PANDUAN SEHARI-HARI</span>
          <h2>Mulai dari perilaku sederhana.</h2>
          <p>
            Kenali kebiasaan yang dapat membantu menjaga hubungan
            baik dengan orang-orang di sekitar kita.
          </p>
        </div>

        <EthicsSection
          icon={<Home size={25} />}
          title="Etika Bertamu"
          description="Menghargai waktu, ruang, dan kenyamanan tuan rumah."
          items={visitingTips}
        />

        <EthicsSection
          icon={<Users size={25} />}
          title="Etika Bertetangga"
          description="Menjaga hubungan baik dan kenyamanan lingkungan bersama."
          items={neighborTips}
        />
      </section>

      <section className="ethics-cta">
        <span>🌱</span>
        <h2>Perubahan dimulai dari diri sendiri.</h2>
        <p>
          Mari ikut menciptakan lingkungan yang lebih peduli,
          nyaman, dan saling menghargai.
        </p>
        <Link to="/reminders" className="primary-button">
          Lihat Imbauan Warga <ArrowRight size={17} />
        </Link>
      </section>
    </div>
  );
}

export default Ethics;
