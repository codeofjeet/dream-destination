import { FaArrowRight, FaPhoneAlt } from "react-icons/fa";

import styles from "./CTA.module.css";

const CTA = () => {
  return (
    <section className={styles.cta}>
      {/* Background Overlay */}
      <div className={styles.overlay}></div>

      <div className={styles.container}>
        <div className={styles.content}>
          <span className={styles.eyebrow}>YOUR NEXT ADVENTURE AWAITS</span>

          <h2>
            Ready To Plan Your
            <span>Next Journey?</span>
          </h2>

          <p>
            Tell us where you want to go and let Dream Destination help you plan
            a memorable journey around your travel needs.
          </p>

          <div className={styles.buttons}>
            <a href="/book-now" className={styles.primaryButton}>
              Plan Your Trip
              <FaArrowRight />
            </a>

            <a href="tel:+911234567890" className={styles.phoneButton}>
              <FaPhoneAlt />
              +91-1234567890
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
