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
              Office No 16, Krishna Complex,
              <br />
              Pancholi Chauraha, Pushkar Road,
              <br />
              Ajmer, Rajasthan – 305001
            </p>

            <a
              href="https://www.google.com/maps/search/?api=1&query=Office+No+16+Krishna+Complex+Pancholi+Chauraha+Pushkar+Road+Ajmer+Rajasthan+305001"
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

            <a href="tel:+919214003131">+91-9214003131</a>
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
              href="https://wa.me/919214003131"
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
