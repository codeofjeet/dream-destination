import { FaGlobeAsia, FaArrowRight } from "react-icons/fa";

import styles from "./International.module.css";

const internationalDestinations = [
  {
    id: 1,
    name: "Dubai",
    image: "/images/destinations/dubai.jpg",
    description:
      "Experience modern attractions, luxury shopping, desert adventures and unforgettable city views.",
  },
  {
    id: 2,
    name: "Bali",
    image: "/images/destinations/bali.jpg",
    description:
      "Discover tropical beaches, beautiful landscapes, cultural experiences and peaceful escapes.",
  },
  {
    id: 3,
    name: "Thailand",
    image: "/images/destinations/thailand.jpg",
    description:
      "Enjoy tropical islands, beautiful beaches, vibrant cities and fascinating local culture.",
  },
  {
    id: 4,
    name: "Singapore",
    image: "/images/destinations/singapore.jpg",
    description:
      "Explore a modern destination filled with attractions, entertainment, food and family experiences.",
  },
  {
    id: 5,
    name: "Malaysia",
    image: "/images/destinations/malaysia.jpg",
    description:
      "Discover vibrant cities, tropical landscapes, cultural attractions and memorable experiences.",
  },
  {
    id: 6,
    name: "Maldives",
    image: "/images/destinations/maldives.jpg",
    description:
      "Enjoy crystal-clear waters, beautiful beaches and relaxing island experiences.",
  },
];

const International = () => {
  return (
    <>
      {/* ================= HERO ================= */}

      <section className={styles.hero}>
        <div className={styles.overlay}></div>

        <div className={styles.container}>
          <div className={styles.heroContent}>
            <span className={styles.eyebrow}>
              <FaGlobeAsia />
              INTERNATIONAL TRAVEL
            </span>

            <h1>
              Explore The
              <span>World</span>
            </h1>

            <p>
              Discover exciting international destinations and let Dream
              Destination help you plan your next journey beyond India.
            </p>
          </div>
        </div>
      </section>

      {/* ================= DESTINATIONS ================= */}

      <section className={styles.destinations}>
        <div className={styles.container}>
          <div className={styles.header}>
            <span className={styles.sectionLabel}>EXPLORE THE WORLD</span>

            <h2>
              Your Next
              <span>International Escape</span>
            </h2>

            <p>
              Discover destinations for holidays, family vacations, romantic
              getaways and memorable international journeys.
            </p>
          </div>

          <div className={styles.grid}>
            {internationalDestinations.map((destination) => (
              <article className={styles.card} key={destination.id}>
                <div className={styles.imageWrapper}>
                  <img
                    src={destination.image}
                    alt={destination.name}
                    loading="lazy"
                  />
                </div>

                <div className={styles.cardContent}>
                  <div className={styles.location}>
                    <FaGlobeAsia />
                    International
                  </div>

                  <h3>{destination.name}</h3>

                  <p>{destination.description}</p>

                  <a href="/contact" className={styles.link}>
                    Plan This Trip
                    <FaArrowRight />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default International;
