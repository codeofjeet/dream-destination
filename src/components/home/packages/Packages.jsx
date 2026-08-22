import { FaArrowRight } from "react-icons/fa";

import { packages } from "./packagesData";

import styles from "./Packages.module.css";

const Packages = () => {
  return (
    <section className={styles.packages}>
      <div className={styles.container}>
        {/* ================= HEADER ================= */}

        <div className={styles.sectionHeader}>
          <div>
            <span className={styles.eyebrow}>TRAVEL YOUR WAY</span>

            <h2>
              Explore Our
              <span>Travel Packages</span>
            </h2>
          </div>

          <p>
            Choose from a range of travel experiences or create a journey that
            is designed around your destination, interests and travel plans.
          </p>
        </div>

        {/* ================= PACKAGE GRID ================= */}

        <div className={styles.grid}>
          {packages.map((item) => (
            <article className={styles.card} key={item.id}>
              {/* Image */}

              <div className={styles.imageWrapper}>
                <img src={item.image} alt={item.title} loading="lazy" />

                <span className={styles.tag}>{item.tag}</span>
              </div>

              {/* Content */}

              <div className={styles.content}>
                <span className={styles.category}>{item.category}</span>

                <h3>{item.title}</h3>

                <p>{item.description}</p>

                <a href="/packages" className={styles.link}>
                  View Package
                  <FaArrowRight />
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* ================= CTA ================= */}

        <div className={styles.bottom}>
          <div>
            <h3>Can't find what you're looking for?</h3>

            <p>
              Let us help you create a journey according to your travel plans.
            </p>
          </div>

          <a href="/book-now" className={styles.cta}>
            Plan Your Trip
            <FaArrowRight />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Packages;
