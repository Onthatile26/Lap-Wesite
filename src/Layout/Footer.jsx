import "./Footer.css";
import logo from "../assets/logo/logo.webp";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram } from "react-icons/fa";
import { FiMail, FiPhone, FiMapPin } from "react-icons/fi";

export default function Footer() {
  return (
    <footer className="footer">

      {/* MAIN */}
      <div className="footer-container">

        {/* LEFT */}
        <div className="footer-col">
          <img src={logo} alt="Etihuku" className="footer-logo" />

          <p>
            End-to-end research and technology services driving innovation
            through strategic solutions.
          </p>

          <div className="socials">
            <FaFacebookF />
            <FaTwitter />
            <FaLinkedinIn />
            <FaInstagram />
          </div>
        </div>

        {/* ABOUT */}
        <div className="footer-col">
          <h4>About</h4>
          <span>› About Etihuku</span>
          <span>› Just A Chance</span>
          <span>› Careers</span>
          <span>› Privacy Policy</span>
          <span>› Blog</span>
        </div>

        {/* SERVICES */}
        <div className="footer-col">
          <h4>Services</h4>
          <span>› Agile Software Delivery</span>
          <span>› Cloud Engineering</span>
          <span>› Strategic Assurance</span>
          <span>› Data Science</span>
          <span>› Business Analytics</span>
          <span>› Product Design</span>
          <span>› AI & Machine Learning</span>
        </div>

        {/* CONTACT */}
        <div className="footer-col">
          <h4>Contact Us</h4>

          <div className="contact-item">
            <FiMail />
            <div>
              <span>Email</span>
              <p>info@etihuku.com</p>
            </div>
          </div>

          <div className="contact-item">
            <FiPhone />
            <div>
              <span>Phone</span>
              <p>+27 11 470 0724</p>
            </div>
          </div>

          <div className="contact-item">
            <FiMapPin />
            <div>
              <span>Address</span>
              <p>
                22 Magwa Crescent <br />
                Waterfall City, Midrand <br />
                Gauteng, South Africa
              </p>
            </div>
          </div>
        </div>

      </div>

      {/* NEWSLETTER */}
      <div className="newsletter">
        <div className="newsletter-content">

          <div>
            <h3>Stay Connected</h3>
            <p>
              Subscribe to our newsletter for updates on industry trends,
              insights, and our latest projects.
            </p>
          </div>

          <div className="newsletter-form">
            <input type="email" placeholder="Your email address" />
            <button>Subscribe</button>
          </div>

        </div>
      </div>

      {/* BOTTOM */}
      <div className="footer-bottom">
        <p>© 2026 Etihuku . All rights reserved.</p>
      </div>

    </footer>
  );
}