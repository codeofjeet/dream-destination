import { FaSuitcaseRolling, FaArrowDown } from "react-icons/fa";

import styles from "./ServicesHero.module.css";

const ServicesHero = () => {
  return (
    <section className={styles.hero}>
      <div className={styles.overlay}></div>

      <div className={styles.container}>
        <div className={styles.content}>
          <span className={styles.eyebrow}>
            <FaSuitcaseRolling />
            TRAVEL SERVICES
          </span>

          <h1>
            Everything You Need
            <span>For Your Journey</span>
          </h1>

          <p>
            From booking your tickets to arranging hotels, transportation and
            holiday experiences, we help make your travel planning simple and
            convenient.
          </p>
        </div>
      </div>

      <a
        href="#services-list"
        className={styles.scrollButton}
        aria-label="Explore services"
      >
        <FaArrowDown />
      </a>
    </section>
  );
};

export default ServicesHero;
