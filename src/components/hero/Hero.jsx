import { FaArrowRight, FaCompass } from "react-icons/fa";
import styles from "./Hero.module.css";

const Hero = () => {
  return (
    <section className={styles.hero}>
      {/* Background Overlay */}
      <div className={styles.overlay}></div>

      {/* Hero Content */}
      <div className={styles.heroContent}>
        <div className={styles.content}>
          <span className={styles.eyebrow}>
            <FaCompass />
            DISCOVER THE WORLD
          </span>

          <h1>
            Your Journey
            <span>Begins Here</span>
          </h1>

          <p>
            Explore unforgettable destinations and create beautiful travel
            memories with Dream Destination, your complete travel planning
            partner.
          </p>

          <div className={styles.buttons}>
            <a href="/destinations" className={styles.primaryButton}>
              Explore Destinations
              <FaArrowRight />
            </a>

            <a href="/book-now" className={styles.secondaryButton}>
              Plan Your Trip
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Scroll Indicator */}

      <div className={styles.scrollIndicator}>
        <span></span>
        <small>Scroll to explore</small>
      </div>
    </section>
  );
};

export default Hero;
