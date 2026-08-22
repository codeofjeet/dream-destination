import { FaMapMarkerAlt, FaPhoneAlt } from "react-icons/fa";

import styles from "./ContactHero.module.css";

const ContactHero = () => {
  return (
    <section className={styles.hero}>
      <div className={styles.overlay}></div>

      <div className={styles.container}>
        <div className={styles.content}>
          <span className={styles.eyebrow}>GET IN TOUCH</span>

          <h1>
            Let's Plan Your
            <span>Next Journey</span>
          </h1>

          <p>
            Have a destination in mind or need help planning your trip? Get in
            touch with Dream Destination and let's start planning.
          </p>

          <div className={styles.quickInfo}>
            <a href="tel:+919214003131">
              <FaPhoneAlt />
              +91-9214003131
            </a>

            <span>
              <FaMapMarkerAlt />
              Ajmer, Rajasthan
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactHero;
