import { useState } from "react";

import {
  FaPhoneAlt,
  FaBars,
  FaTimes,
  FaWhatsapp,
  FaChevronDown,
} from "react-icons/fa";

import styles from "./Header.module.css";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [destinationOpen, setDestinationOpen] = useState(false);

  return (
    <>
      {/* ================= TOP BAR ================= */}

      <div className={styles.topBar}>
        <div className={styles.topInner}>
          <div className={styles.topLeft}>
            <a href="tel:+919214003131">
              <FaPhoneAlt />
              <span>+91-9214003131</span>
            </a>

            <span className={styles.timing}>Mon - Sat: 6:00 AM - 6:00 PM</span>
          </div>

          <a
            href="https://wa.me/919214003131"
            target="_blank"
            rel="noreferrer"
            className={styles.whatsapp}
          >
            <FaWhatsapp />
            WhatsApp Us
          </a>
        </div>
      </div>

      {/* ================= STICKY NAVBAR ================= */}

      <div className={styles.navbar}>
        <div className={styles.navInner}>
          {/* LOGO */}

          <a href="/" className={styles.logo}>
            <span className={styles.logoMain}>DREAM</span>

            <span className={styles.logoSub}>DESTINATION</span>

            <small>COMPLETE TRAVEL PLANNER</small>
          </a>

          {/* ================= DESKTOP NAVIGATION ================= */}

          <nav className={styles.desktopNav}>
            <a href="/" className={styles.active}>
              Home
            </a>

            <a href="/about">About Us</a>

            {/* DESTINATIONS */}

            <div className={styles.dropdown}>
              <button type="button" className={styles.dropdownButton}>
                Destinations
                <FaChevronDown />
              </button>

              <div className={styles.dropdownMenu}>
                <a href="/destinations">All Destinations</a>

                <a href="/destinations/domestic">Domestic</a>

                <a href="/destinations/international">International</a>
              </div>
            </div>

            <a href="/services">Services</a>
            <a href="/packages">Packages</a>

            <a href="/contact">Contact</a>

            <a href="/book-now" className={styles.bookButton}>
              Plan Your Trip
            </a>
          </nav>

          {/* ================= MOBILE BUTTON ================= */}

          <button
            type="button"
            className={styles.mobileButton}
            onClick={() => {
              setMenuOpen(!menuOpen);
              setDestinationOpen(false);
            }}
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        {/* ================= MOBILE MENU ================= */}

        {menuOpen && (
          <nav className={styles.mobileNav}>
            <a href="/" onClick={() => setMenuOpen(false)}>
              Home
            </a>

            <a href="/about" onClick={() => setMenuOpen(false)}>
              About Us
            </a>

            <div className={styles.mobileDropdown}>
              <button
                type="button"
                className={styles.mobileDropdownButton}
                onClick={() => setDestinationOpen(!destinationOpen)}
                aria-expanded={destinationOpen}
              >
                <span>Destinations</span>

                <FaChevronDown
                  className={destinationOpen ? styles.chevronOpen : ""}
                />
              </button>

              {destinationOpen && (
                <div className={styles.mobileSubmenu}>
                  <a
                    href="/destinations"
                    onClick={() => {
                      setMenuOpen(false);
                      setDestinationOpen(false);
                    }}
                  >
                    All Destinations
                  </a>

                  <a
                    href="/destinations/domestic"
                    onClick={() => {
                      setMenuOpen(false);
                      setDestinationOpen(false);
                    }}
                  >
                    Domestic
                  </a>

                  <a
                    href="/destinations/international"
                    onClick={() => {
                      setMenuOpen(false);
                      setDestinationOpen(false);
                    }}
                  >
                    International
                  </a>
                </div>
              )}
            </div>

            <a href="/services" onClick={() => setMenuOpen(false)}>
              Services
            </a>

            <a href="/packages" onClick={() => setMenuOpen(false)}>
              Packages
            </a>

            <a href="/contact" onClick={() => setMenuOpen(false)}>
              Contact
            </a>

            <a
              href="/book-now"
              className={styles.mobileBookButton}
              onClick={() => setMenuOpen(false)}
            >
              Plan Your Trip
            </a>
          </nav>
        )}
      </div>
    </>
  );
};

export default Header;
