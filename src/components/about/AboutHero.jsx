import { FaCompass, FaArrowDown } from "react-icons/fa";

import styles from "./AboutHero.module.css";

const AboutHero = () => {
  return (
    <section className={styles.hero}>
      <div className={styles.overlay}></div>

      <div className={styles.container}>
        <div className={styles.content}>
          <span className={styles.eyebrow}>
            <FaCompass />
            ABOUT DREAM DESTINATION
          </span>

          <h1>
            Your Journey.
            <span>Our Passion.</span>
          </h1>

          <p>
            We help turn travel ideas into thoughtfully planned journeys, making
            it easier for you to discover places, arrange your travel and create
            memories along the way.
          </p>
        </div>
      </div>

      <a
        href="#about-intro"
        className={styles.scrollButton}
        aria-label="Scroll to About section"
      >
        <FaArrowDown />
      </a>
    </section>
  );
};

export default AboutHero;
