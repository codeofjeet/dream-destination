import { FaGlobeAsia, FaArrowDown } from "react-icons/fa";

import styles from "./DestinationsHero.module.css";

const DestinationsHero = () => {
  return (
    <section className={styles.hero}>
      <div className={styles.overlay}></div>

      <div className={styles.container}>
        <div className={styles.content}>
          <span className={styles.eyebrow}>
            <FaGlobeAsia />
            EXPLORE THE WORLD
          </span>

          <h1>
            Places Worth
            <span>Discovering</span>
          </h1>

          <p>
            From colourful Indian destinations to exciting international
            getaways, discover places that can become part of your next journey.
          </p>
        </div>
      </div>

      <a
        href="#destination-list"
        className={styles.scrollButton}
        aria-label="Explore destinations"
      >
        <FaArrowDown />
      </a>
    </section>
  );
};

export default DestinationsHero;
