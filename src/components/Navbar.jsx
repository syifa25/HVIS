import { Link, NavLink } from "react-router-dom";
import logo from "../assets/logo.png";

function Navbar() {
  const menus = [
    { name: "Beranda", path: "/" },
    { name: "Etika Bertetangga", path: "/ethics" },
    { name: "Game Simulasi", path: "/game" },
    { name: "Simulasi Dampak", path: "/simulation" },
    { name: "Imbauan Warga", path: "/reminders" },
  ];

  return (
    <header className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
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
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              {menu.name}
            </NavLink>
          ))}
        </nav>

        <Link to="/citizen-voice" className="navbar-button">
          Suara Warga
        </Link>
      </div>
    </header>
  );
}

export default Navbar;