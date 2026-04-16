import "./Header.css";
import { Link } from "react-router-dom";
import { FaChevronDown, FaBars, FaTimes } from "react-icons/fa";
import { useState } from "react";
import logo from "../assets/logo/logo.webp";

export default function Header() {
  const [showPrograms, setShowPrograms] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false); // 🔥 NEW

  return (
    <header className="header">
      <div className="container">

        {/* LOGO */}
        <div className="logo">
          <img src={logo} alt="ETIHUKU" />
        </div>

        {/* NAV */}
        <nav className={`nav ${menuOpen ? "open" : ""}`}>

          <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
          <Link to="/about" onClick={() => setMenuOpen(false)}>About</Link>
          <Link to="/blog" onClick={() => setMenuOpen(false)}>Blog</Link>

          {/* SERVICES */}
          <div className="dropdown">
            <span>Services <FaChevronDown size={12} /></span>

            <div className="mega-menu">
              <div className="menu-box">
                <div className="icon">{"</>"}</div>
                <div>
                  <h4>Agile Software Delivery</h4>
                  <p>Software products and solutions</p>
                </div>
              </div>

              <div className="menu-box">
                <div className="icon">◎</div>
                <div>
                  <h4>Data Science</h4>
                  <p>Build predictive models</p>
                </div>
              </div>

              <div className="menu-box">
                <div className="icon">☁</div>
                <div>
                  <h4>Cloud Engineering</h4>
                  <p>Cloud-based solutions</p>
                </div>
              </div>

              <div className="menu-box">
                <div className="icon">🛡</div>
                <div>
                  <h4>Strategic Assurance</h4>
                  <p>Strategies are aligned and secure</p>
                </div>
              </div>

              <div className="menu-box">
                <div className="icon">✎</div>
                <div>
                  <h4>Product Design</h4>
                  <p>Design innovative products</p>
                </div>
              </div>
            </div>
          </div>

          {/* PROGRAMS */}
          <div className="dropdown">
            <span onClick={() => setShowPrograms(!showPrograms)}>
              Programs <FaChevronDown size={12} />
            </span>

            {showPrograms && (
              <div className="program-menu">
                <h4>JAC</h4>
                <p>
                  Just A Chance - Empowering 100,000
                  People across Africa
                </p>
              </div>
            )}
          </div>

          <Link to="/intelligence" onClick={() => setMenuOpen(false)}>
            Intelligence
          </Link>

        </nav>

        {/* BUTTON */}
        <div className="cta">
          <button>Contact Us</button>
        </div>

        {/*  HAMBURGER */}
        <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <FaTimes /> : <FaBars />}
        </div>

      </div>
    </header>
  );
}