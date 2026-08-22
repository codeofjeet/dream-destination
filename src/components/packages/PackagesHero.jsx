import { FaSuitcaseRolling, FaArrowDown } from "react-icons/fa";

import styles from "./PackagesHero.module.css";

const PackagesHero = () => {
  return (
    <section className={styles.hero}>
      <div className={styles.overlay}></div>

      <div className={styles.container}>
        <div className={styles.content}>
          <span className={styles.eyebrow}>
            <FaSuitcaseRolling />
            TRAVEL PACKAGES
          </span>

          <h1>
            Journeys Made
            <span>For You</span>
          </h1>

          <p>
            Discover thoughtfully planned travel packages for holidays, family
            trips, romantic getaways and memorable experiences across India and
            beyond.
          </p>
        </div>
      </div>

      <a
        href="#packages-list"
        className={styles.scrollButton}
        aria-label="Explore travel packages"
      >
        <FaArrowDown />
      </a>
    </section>
  );
};

export default PackagesHero;
