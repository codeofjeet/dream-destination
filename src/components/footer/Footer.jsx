import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaWhatsapp,
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaArrowUp,
} from "react-icons/fa";

import styles from "./Footer.module.css";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className={styles.footer}>
      {/* ================= MAIN FOOTER ================= */}

      <div className={styles.mainFooter}>
        <div className={styles.container}>
          <div className={styles.grid}>
            {/* ================= BRAND ================= */}

            <div className={styles.brand}>
              <a href="/" className={styles.logo}>
                <span className={styles.logoMain}>DREAM</span>

                <span className={styles.logoSub}>DESTINATION</span>

                <small>COMPLETE TRAVEL PLANNER</small>
              </a>

              <p className={styles.description}>
                Your complete travel planning partner for memorable journeys,
                convenient bookings and unforgettable travel experiences.
              </p>

              {/* Contact */}

              <div className={styles.contactInfo}>
                <a href="tel:+919414049999">
                  <FaPhoneAlt />

                  <span>+91-9414049999</span>
                </a>

                <a href="mailto:info@dreamdestinationtours.com">
                  <FaEnvelope />

                  <span>info@dreamdestinationtours.com</span>
                </a>

                <div>
                  <FaMapMarkerAlt />

                  <span>Ajmer, Rajasthan</span>
                </div>
              </div>
            </div>

            {/* ================= QUICK LINKS ================= */}

            <div className={styles.column}>
              <h3>Quick Links</h3>

              <ul>
                <li>
                  <a href="/">Home</a>
                </li>

                <li>
                  <a href="/about">About Us</a>
                </li>

                <li>
                  <a href="/destinations">Destinations</a>
                </li>

                <li>
                  <a href="/services">Services</a>
                </li>

                <li>
                  <a href="/packages">Packages</a>
                </li>

                <li>
                  <a href="/contact">Contact Us</a>
                </li>
              </ul>
            </div>

            {/* ================= SERVICES ================= */}

            <div className={styles.column}>
              <h3>Our Services</h3>

              <ul>
                <li>
                  <a href="/services">Visa Services</a>
                </li>

                <li>
                  <a href="/services">Flight Tickets</a>
                </li>

                <li>
                  <a href="/services">Train Tickets</a>
                </li>

                <li>
                  <a href="/services">Taxi Booking</a>
                </li>

                <li>
                  <a href="/services">Hotel Booking</a>
                </li>

                <li>
                  <a href="/services">Holiday Packages</a>
                </li>

                <li>
                  <a href="/services">Honeymoon Packages</a>
                </li>
              </ul>
            </div>

            {/* ================= DESTINATIONS ================= */}

            <div className={styles.column}>
              <h3>Destinations</h3>

              <ul>
                <li>
                  <a href="/destinations">Rajasthan</a>
                </li>

                <li>
                  <a href="/destinations">Kerala</a>
                </li>

                <li>
                  <a href="/destinations">Goa</a>
                </li>

                <li>
                  <a href="/destinations">Dubai</a>
                </li>

                <li>
                  <a href="/destinations">Bali</a>
                </li>

                <li>
                  <a href="/destinations">Thailand</a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* ================= SOCIAL / CTA BAR ================= */}

      <div className={styles.middleFooter}>
        <div className={styles.container}>
          <div className={styles.middleInner}>
            <div>
              <h3>Ready to start your journey?</h3>

              <p>Let's plan your next unforgettable trip.</p>
            </div>

            <div className={styles.actions}>
              <a
                href="https://wa.me/919214003131"
                target="_blank"
                rel="noreferrer"
                className={styles.whatsapp}
              >
                <FaWhatsapp />
                WhatsApp Us
              </a>

              <div className={styles.socials}>
                <a href="#" aria-label="Facebook">
                  <FaFacebookF />
                </a>

                <a href="#" aria-label="Instagram">
                  <FaInstagram />
                </a>

                <a href="#" aria-label="YouTube">
                  <FaYoutube />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ================= BOTTOM ================= */}

      <div className={styles.bottomFooter}>
        <div className={styles.container}>
          <div className={styles.bottomInner}>
            <p>
              © {new Date().getFullYear()} Dream Destination Tours. All Rights
              Reserved.
            </p>

            <div className={styles.legal}>
              <a href="#">Privacy Policy</a>

              <a href="#">Terms & Conditions</a>
            </div>

            {/* Back To Top */}

            <button
              type="button"
              className={styles.topButton}
              onClick={scrollToTop}
              aria-label="Back to top"
            >
              <FaArrowUp />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
