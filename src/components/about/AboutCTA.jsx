import { FaArrowRight, FaCompass } from "react-icons/fa";

import styles from "./AboutCTA.module.css";

const AboutCTA = () => {
  return (
    <section className={styles.cta}>
      <div className={styles.container}>
        <div className={styles.icon}>
          <FaCompass />
        </div>

        <div className={styles.content}>
          <span className={styles.eyebrow}>YOUR JOURNEY STARTS HERE</span>

          <h2>
            Have A Destination
            <span>In Mind?</span>
          </h2>

          <p>
            Whether you already know where you want to go or need help choosing
            your next destination, let's turn your travel plans into a memorable
            journey.
          </p>
        </div>

        <div className={styles.actions}>
          <a href="/book-now" className={styles.primaryButton}>
            Plan Your Trip
            <FaArrowRight />
          </a>

          <a href="/contact" className={styles.secondaryButton}>
            Contact Us
          </a>
        </div>
      </div>
    </section>
  );
};

export default AboutCTA;
