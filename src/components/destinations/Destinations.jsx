import { FaArrowRight, FaMapMarkerAlt } from "react-icons/fa";

import { destinations } from "./destinationsData";

import styles from "./Destinations.module.css";

const Destinations = () => {
  return (
    <section className={styles.destinations}>
      <div className={styles.container}>
        {/* Section Heading */}

        <div className={styles.sectionHeader}>
          <div>
            <span className={styles.eyebrow}>EXPLORE THE WORLD</span>

            <h2>
              Popular
              <span>Destinations</span>
            </h2>
          </div>

          <p>
            From India's beautiful landscapes to incredible international
            destinations, discover places that are waiting to become part of
            your next journey.
          </p>
        </div>

        {/* Destination Grid */}

        <div className={styles.grid}>
          {destinations.map((destination) => (
            <article className={styles.card} key={destination.id}>
              {/* Image */}

              <div className={styles.imageWrapper}>
                <img
                  src={destination.image}
                  alt={destination.name}
                  loading="lazy"
                />

                <div className={styles.imageOverlay}></div>

                <span className={styles.country}>{destination.country}</span>
              </div>

              {/* Content */}

              <div className={styles.cardContent}>
                <div className={styles.location}>
                  <FaMapMarkerAlt />

                  <span>{destination.name}</span>
                </div>

                <p>{destination.description}</p>

                <a href="/destinations" className={styles.exploreLink}>
                  Explore
                  <FaArrowRight />
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom CTA */}

        <div className={styles.bottomAction}>
          <a href="/destinations" className={styles.viewAll}>
            View All Destinations
            <FaArrowRight />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Destinations;
