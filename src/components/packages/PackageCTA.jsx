import { FaPaperPlane, FaArrowRight } from "react-icons/fa";

import styles from "./PackageCTA.module.css";

const PackageCTA = () => {
  return (
    <section className={styles.cta}>
      <div className={styles.container}>
        <div className={styles.icon}>
          <FaPaperPlane />
        </div>

        <div className={styles.content}>
          <span className={styles.eyebrow}>READY TO TRAVEL?</span>

          <h2>
            Let's Plan Your
            <span>Next Journey</span>
          </h2>

          <p>
            Tell us your destination, travel dates and requirements. We'll help
            you explore the right options for your journey.
          </p>
        </div>

        <div className={styles.actions}>
          <a href="/contact" className={styles.primaryButton}>
            Start Planning
            <FaArrowRight />
          </a>

          <a href="/destinations" className={styles.secondaryButton}>
            Explore Destinations
          </a>
        </div>
      </div>
    </section>
  );
};

export default PackageCTA;
