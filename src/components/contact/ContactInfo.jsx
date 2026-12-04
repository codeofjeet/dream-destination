import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaWhatsapp,
  FaClock,
} from "react-icons/fa";

import styles from "./ContactInfo.module.css";

const ContactInfo = () => {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.heading}>
          <span>CONTACT INFORMATION</span>

          <h2>
            We're Here To
            <strong>Help You</strong>
          </h2>

          <p>
            Reach out to us for travel planning, bookings, destination
            information or any other assistance related to your journey.
          </p>
        </div>

        <div className={styles.grid}>
          {/* ADDRESS */}

          <div className={styles.card}>
            <div className={styles.icon}>
              <FaMapMarkerAlt />
            </div>

            <h3>Visit Our Office</h3>

            <p>
              Gandhipath West,
              <br />
              Vaishali Nagar,
              <br />
              Jaipur, Rajasthan – 302021
            </p>

            <a
              href="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3557.888681773684!2d75.7175012745044!3d26.907027760336973!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396db4a96664071d%3A0x16ef0f937783b66c!2sGandhi%20Path%20W%2C%20Bankers%20Colony%2C%20Lalarpura%2C%20Jaipur%20Nagar%20Nigam%20Area%2C%20Jaipur%2C%20Rajasthan%20302034!5e0!3m2!1sen!2sin!4v1796397610176!5m2!1sen!2sin"
              target="_blank"
              rel="noreferrer"
            >
              Get Directions
            </a>
          </div>

          {/* PHONE */}

          <div className={styles.card}>
            <div className={styles.icon}>
              <FaPhoneAlt />
            </div>

            <h3>Call Us</h3>

            <p>
              Speak with us about your travel plans, bookings and requirements.
            </p>

            <a href="tel:+911234567890">+91-1234567890</a>
          </div>

          {/* WHATSAPP */}

          <div className={styles.card}>
            <div className={styles.icon}>
              <FaWhatsapp />
            </div>

            <h3>WhatsApp</h3>

            <p>
              Send us a message and discuss your travel requirements directly.
            </p>

            <a
              href="https://wa.me/911234567890"
              target="_blank"
              rel="noreferrer"
            >
              Chat on WhatsApp
            </a>
          </div>

          {/* HOURS */}

          <div className={styles.card}>
            <div className={styles.icon}>
              <FaClock />
            </div>

            <h3>Working Hours</h3>

            <p>
              Monday – Saturday
              <br />
              6:00 AM – 6:00 PM
            </p>

            <span className={styles.status}>
              Available during working hours
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactInfo;
