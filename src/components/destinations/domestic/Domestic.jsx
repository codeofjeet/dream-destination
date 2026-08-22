import { FaMapMarkerAlt, FaArrowRight } from "react-icons/fa";

import styles from "./Domestic.module.css";

const domesticDestinations = [
  {
    id: 1,
    name: "Rajasthan",
    image: "/images/destinations/rajasthan1.jpg",
    description:
      "Discover royal cities, magnificent forts, colourful markets, desert landscapes and the rich culture of Rajasthan.",
  },
  {
    id: 2,
    name: "Kerala",
    image: "/images/destinations/kerala1.jpg",
    description:
      "Experience peaceful backwaters, lush greenery, beautiful beaches and memorable South Indian journeys.",
  },
  {
    id: 3,
    name: "Goa",
    image: "/images/destinations/goa1.jpg",
    description:
      "Enjoy beautiful beaches, relaxed holidays, coastal experiences and vibrant local culture.",
  },
  {
    id: 4,
    name: "Kashmir",
    image: "/images/destinations/kashmir.jpg",
    description:
      "Explore scenic valleys, lakes, mountains and breathtaking Himalayan landscapes.",
  },
  {
    id: 5,
    name: "Himachal Pradesh",
    image: "/images/destinations/himachal.jpg",
    description:
      "Discover mountain towns, peaceful valleys and refreshing Himalayan landscapes.",
  },
  {
    id: 6,
    name: "Uttarakhand",
    image: "/images/destinations/uttarakhand.jpg",
    description:
      "Explore mountains, nature, peaceful surroundings and beautiful hill destinations.",
  },
];

const Domestic = () => {
  return (
    <>
      {/* ================= HERO ================= */}

      <section className={styles.hero}>
        <div className={styles.overlay}></div>

        <div className={styles.container}>
          <div className={styles.heroContent}>
            <span className={styles.eyebrow}>
              <FaMapMarkerAlt />
              DOMESTIC TRAVEL
            </span>

            <h1>
              Discover
              <span>India</span>
            </h1>

            <p>
              Explore incredible destinations across India, from royal heritage
              and mountain landscapes to peaceful beaches and tropical escapes.
            </p>
          </div>
        </div>
      </section>

      {/* ================= DESTINATIONS ================= */}

      <section className={styles.destinations}>
        <div className={styles.container}>
          <div className={styles.header}>
            <span className={styles.sectionLabel}>EXPLORE INDIA</span>

            <h2>
              India's Most
              <span>Beautiful Escapes</span>
            </h2>

            <p>
              Choose a destination and start planning your next domestic journey
              with Dream Destination.
            </p>
          </div>

          <div className={styles.grid}>
            {domesticDestinations.map((destination) => (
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
                    <FaMapMarkerAlt />
                    India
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

export default Domestic;
