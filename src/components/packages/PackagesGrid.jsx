import { FaMapMarkerAlt, FaClock, FaArrowRight } from "react-icons/fa";

import styles from "./PackagesGrid.module.css";

const packages = [
  {
    id: 1,
    destination: "Rajasthan",
    type: "Domestic",
    duration: "5 Days / 4 Nights",
    image: "/images/packages/rajasthan-package.jpg",
    description:
      "Discover royal palaces, historic forts, colourful markets and the cultural charm of Rajasthan.",
    highlights: ["Jaipur", "Jodhpur", "Udaipur"],
  },

  {
    id: 2,
    destination: "Kerala",
    type: "Domestic",
    duration: "6 Days / 5 Nights",
    image: "/images/packages/kerala-package.jpg",
    description:
      "Experience peaceful backwaters, lush landscapes, beaches and the natural beauty of Kerala.",
    highlights: ["Munnar", "Thekkady", "Alleppey"],
  },

  {
    id: 3,
    destination: "Goa",
    type: "Domestic",
    duration: "4 Days / 3 Nights",
    image: "/images/packages/goa-package.jpg",
    description:
      "Enjoy a relaxing coastal escape with beaches, local experiences and memorable moments.",
    highlights: ["North Goa", "South Goa", "Beaches"],
  },

  {
    id: 4,
    destination: "Kashmir",
    type: "Domestic",
    duration: "6 Days / 5 Nights",
    image: "/images/packages/kashmir-package.jpg",
    description:
      "Explore beautiful valleys, lakes and mountain landscapes on an unforgettable Kashmir journey.",
    highlights: ["Srinagar", "Gulmarg", "Pahalgam"],
  },

  {
    id: 5,
    destination: "Dubai",
    type: "International",
    duration: "5 Days / 4 Nights",
    image: "/images/packages/dubai-package.jpg",
    description:
      "Experience modern attractions, desert adventures, shopping and the vibrant city of Dubai.",
    highlights: ["City Tour", "Desert Safari", "Burj Khalifa"],
  },

  {
    id: 6,
    destination: "Bali",
    type: "International",
    duration: "6 Days / 5 Nights",
    image: "/images/packages/bali-package.jpg",
    description:
      "Discover tropical scenery, cultural experiences, beautiful beaches and relaxing island life.",
    highlights: ["Ubud", "Kuta", "Temple Tour"],
  },
];

const PackagesGrid = () => {
  return (
    <section className={styles.packages} id="packages-list">
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>FEATURED PACKAGES</span>

          <h2>
            Find Your
            <span>Perfect Journey</span>
          </h2>

          <p>
            Explore some of our popular travel package ideas and contact us to
            plan a journey according to your requirements.
          </p>
        </div>

        <div className={styles.grid}>
          {packages.map((item) => (
            <article className={styles.card} key={item.id}>
              {/* IMAGE */}

              <div className={styles.imageWrapper}>
                <img
                  src={item.image}
                  alt={`${item.destination} travel package`}
                  loading="lazy"
                />

                <span className={styles.type}>{item.type}</span>
              </div>

              {/* CONTENT */}

              <div className={styles.content}>
                <div className={styles.meta}>
                  <span>
                    <FaMapMarkerAlt />
                    {item.destination}
                  </span>

                  <span>
                    <FaClock />
                    {item.duration}
                  </span>
                </div>

                <h3>{item.destination} Holiday Package</h3>

                <p>{item.description}</p>

                <div className={styles.highlights}>
                  {item.highlights.map((highlight) => (
                    <span key={highlight}>{highlight}</span>
                  ))}
                </div>

                <a href="/contact" className={styles.button}>
                  Enquire Now
                  <FaArrowRight />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PackagesGrid;
