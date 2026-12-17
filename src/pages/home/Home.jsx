
import { Link, useParams } from "react-router-dom";
import {
  ArrowRight,
  MessageCircle,
  Megaphone,
  Gamepad2,
  Leaf,
  Users,
} from "lucide-react";

function Home() {
  const { regionSlug } = useParams();

  // Menentukan awalan URL berdasarkan halaman.
  const basePath = regionSlug ? `/${regionSlug}` : "";

  const features = [
    {
      icon: <MessageCircle size={25} />,
      title: "Suara Warga",
      description:
        "Sampaikan kepedulian dan aspirasi untuk lingkungan tempat tinggal.",
      path: `${basePath}/citizen-voice`,
      color: "green",
    },
    {
      icon: <Megaphone size={25} />,
      title: "Imbauan Warga",
      description:
        "Bangun kesadaran bersama melalui imbauan yang positif dan bermanfaat.",
      path: `${basePath}/reminders`,
      color: "yellow",
    },
    {
      icon: <Gamepad2 size={25} />,
      title: "Game Simulasi",
      description:
        "Belajar memahami kehidupan bertetangga melalui permainan interaktif.",
      path: `${basePath}/game`,
      color: "terracotta",
    },
    {
      icon: <Leaf size={25} />,
      title: "Simulasi Dampak",
      description:
        "Kenali dampak kebiasaan sehari-hari terhadap lingkungan sekitar.",
      path: `${basePath}/simulation`,
      color: "sage",
    },
  ];

  return (
    <div className="home-page">

      {/* HERO */}
      <section className="hero-section">
        <div className="hero-content">
          <span className="hero-label">
            HIGH VALUE IN SOCIETY
          </span>

          <h1>
            Lingkungan Nyaman,
            <span> Dimulai dari Kita.</span>
          </h1>

          <p>
            Membangun kepedulian, kesadaran, dan keharmonisan
            dalam kehidupan bermasyarakat dimulai dari
            tindakan sederhana setiap hari.
          </p>

          <div className="hero-actions">
            <Link to={`${basePath}/ethics`} className="primary-button">
              Kenali HVIS <ArrowRight size={17} />
            </Link>

            <Link
              to={`${basePath}/citizen-voice`}
              className="secondary-button"
            >
              Sampaikan Aspirasi
            </Link>
          </div>

          <div className="hero-note">
            <Users size={17} />
            <span>Ruang bersama untuk komunitas yang lebih baik</span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-illustration">
            <div className="sun"></div>
            <div className="cloud cloud-one"></div>
            <div className="cloud cloud-two"></div>

            <div className="house house-one">
              <div className="roof"></div>
              <div className="house-body">
                <div className="window"></div>
                <div className="door"></div>
              </div>
            </div>

            <div className="house house-two">
              <div className="roof"></div>
              <div className="house-body">
                <div className="window"></div>
                <div className="door"></div>
              </div>
            </div>

            <div className="tree tree-one">
              <div></div>
              <span></span>
            </div>

            <div className="tree tree-two">
              <div></div>
              <span></span>
            </div>

            <div className="ground"></div>
            <div className="path"></div>
          </div>

          <div className="hero-floating-card">
            <span>🌱</span>
            <div>
              <strong>Mulai dari sekitar kita</strong>
              <small>Perubahan kecil, dampak bersama.</small>
            </div>
          </div>
        </div>
      </section>

      {/* PENGENALAN */}
      <section className="intro-section">
        <div className="section-heading">
          <span className="section-label">TENTANG HVIS</span>
          <h2>
            Satu lingkungan,
            <span> banyak kepedulian.</span>
          </h2>
          <p>
            HVIS hadir sebagai ruang digital bagi masyarakat
            untuk saling peduli, belajar, dan menciptakan
            lingkungan tempat tinggal yang lebih harmonis.
          </p>
        </div>

        <div className="intro-cards">
          <div className="intro-card intro-card-green">
            <span>01</span>
            <h3>Peduli terhadap Sesama</h3>
            <p>
              Menghargai suara, kebutuhan, dan kenyamanan
              setiap orang di lingkungan sekitar.
            </p>
          </div>

          <div className="intro-card intro-card-yellow">
            <span>02</span>
            <h3>Bijak dalam Bertindak</h3>
            <p>
              Memahami bahwa kebiasaan pribadi dapat
              memberikan dampak bagi orang lain.
            </p>
          </div>
        </div>
      </section>

      {/* FITUR */}
      <section className="features-section">
        <div className="features-heading">
          <div>
            <span className="section-label">JELAJAHI HVIS</span>
            <h2>Mulai dari hal sederhana.</h2>
            <p>
              Kenali berbagai cara untuk ikut membangun
              lingkungan yang lebih baik.
            </p>
          </div>

          <Link to={`${basePath}/ethics`} className="text-link">
            Jelajahi HVIS <ArrowRight size={16} />
          </Link>
        </div>

        <div className="feature-grid">
          {features.map((feature) => (
            <Link
              to={feature.path}
              className="feature-card"
              key={feature.title}
            >
              <div className={`feature-icon ${feature.color}`}>
                {feature.icon}
              </div>

              <h3>{feature.title}</h3>
              <p>{feature.description}</p>

              <span className="feature-link">
                Pelajari lebih lanjut <ArrowRight size={15} />
              </span>
            </Link>
          ))}
        </div>
      </section>

    </div>
  );
}

export default Home;
