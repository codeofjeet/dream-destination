import { FaMapMarkerAlt, FaArrowRight } from "react-icons/fa";

import styles from "./DestinationGrid.module.css";

const destinations = [
  {
    id: 1,
    name: "Rajasthan",
    category: "Domestic",
    image: "/images/destinations/rajasthan1.jpg",
    description:
      "Experience royal cities, colourful culture, forts, palaces and desert landscapes.",
  },
  {
    id: 2,
    name: "Kerala",
    category: "Domestic",
    image: "/images/destinations/kerala1.jpg",
    description:
      "Discover peaceful backwaters, lush landscapes, beaches and unique South Indian experiences.",
  },
  {
    id: 3,
    name: "Goa",
    category: "Domestic",
    image: "/images/destinations/goa1.jpg",
    description:
      "Enjoy beaches, relaxed holidays, local culture and memorable coastal experiences.",
  },
  {
    id: 4,
    name: "Kashmir",
    category: "Domestic",
    image: "/images/destinations/kashmir.jpg",
    description:
      "Explore beautiful valleys, mountains, lakes and scenic Himalayan landscapes.",
  },
  {
    id: 5,
    name: "Dubai",
    category: "International",
    image: "/images/destinations/dubai1.jpg",
    description:
      "Experience modern attractions, shopping, entertainment and unforgettable city views.",
  },
  {
    id: 6,
    name: "Bali",
    category: "International",
    image: "/images/destinations/bali1.jpg",
    description:
      "Discover tropical scenery, cultural experiences, beaches and relaxing escapes.",
  },
  {
    id: 7,
    name: "Thailand",
    category: "International",
    image: "/images/destinations/thailand1.jpg",
    description:
      "Enjoy tropical islands, vibrant cities, beautiful beaches and rich local culture.",
  },
  {
    id: 8,
    name: "Singapore",
    category: "International",
    image: "/images/destinations/singapore.jpg",
    description:
      "A modern destination combining attractions, entertainment, food and family experiences.",
  },
];

const DestinationGrid = () => {
  return (
    <>
      <section className={styles.destinations} id="destination-list">
        <div className={styles.container}>
          <div className={styles.header}>
            <span className={styles.eyebrow}>POPULAR DESTINATIONS</span>

            <h2>
              Choose Your
              <span>Next Escape</span>
            </h2>

            <p>
              Explore some of the destinations you can consider for your next
              holiday, family trip, honeymoon or international getaway.
            </p>
          </div>

          <div className={styles.grid}>
            {destinations.map((destination) => (
              <article className={styles.card} key={destination.id}>
                <div className={styles.imageWrapper}>
                  <img
                    src={destination.image}
                    alt={destination.name}
                    loading="lazy"
                  />

                  <span className={styles.category}>
                    {destination.category}
                  </span>
                </div>

                <div className={styles.content}>
                  <div className={styles.location}>
                    <FaMapMarkerAlt />

                    <span>{destination.category}</span>
                  </div>

                  <h3>{destination.name}</h3>

                  <p>{destination.description}</p>

                  <a href="/contact" className={styles.link}>
                    Plan A Trip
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

export default DestinationGrid;
