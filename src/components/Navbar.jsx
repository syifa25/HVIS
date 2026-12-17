import { Link, NavLink, useParams } from "react-router-dom";
import logo from "../assets/logo.png";

function Navbar() {
  const { regionSlug } = useParams();

  const basePath = regionSlug ? `/${regionSlug}` : "";

  const menus = [
    { name: "Beranda", path: basePath || "/" },
    { name: "Etika Bertetangga", path: `${basePath}/ethics` },
    { name: "Game Simulasi", path: `${basePath}/game` },
    { name: "Simulasi Dampak", path: `${basePath}/simulation` },
    { name: "Imbauan Warga", path: `${basePath}/reminders` },
  ];

  return (
    <header className="navbar">
      <div className="navbar-container">
        <Link to={basePath || "/"} className="navbar-logo">
          <img
            src={logo}
            alt="Logo HVIS"
            style={{
              width: "55px",
              height: "55px",
              objectFit: "contain",
              borderRadius: "8px",
            }}
          />

          <span>
            <strong>HVIS</strong>
            <small>High Value in Society</small>
          </span>
        </Link>

        <nav className="navbar-menu">
          {menus.map((menu) => (
            <NavLink
              key={menu.path}
              to={menu.path}
              end={menu.name === "Beranda"}
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              {menu.name}
            </NavLink>
          ))}
        </nav>

        <Link
          to={`${basePath}/citizen-voice`}
          className="navbar-button"
        >
          Suara Warga
        </Link>
      </div>
    </header>
  );
}

export default Navbar;
