import {
  FaPlane,
  FaPassport,
  FaHotel,
  FaTrain,
  FaTaxi,
  FaHeart,
  FaUmbrellaBeach,
  FaGem,
  FaArrowRight,
} from "react-icons/fa";

import styles from "./AboutExpertise.module.css";

const expertise = [
  {
    id: 1,
    icon: FaPlane,
    title: "Flight Tickets",
    text: "Assistance with domestic and international flight bookings.",
  },
  {
    id: 2,
    icon: FaPassport,
    title: "Visa Services",
    text: "Travel visa assistance for your planned destinations.",
  },
  {
    id: 3,
    icon: FaHotel,
    title: "Hotel Booking",
    text: "Find suitable accommodation for your travel plans.",
  },
  {
    id: 4,
    icon: FaTrain,
    title: "Train Tickets",
    text: "Convenient train ticket booking for your journey.",
  },
  {
    id: 5,
    icon: FaTaxi,
    title: "Taxi Booking",
    text: "Transportation and taxi arrangements for your trip.",
  },
  {
    id: 6,
    icon: FaHeart,
    title: "Honeymoon",
    text: "Romantic travel planning for memorable getaways.",
  },
  {
    id: 7,
    icon: FaUmbrellaBeach,
    title: "Holiday Packages",
    text: "Holiday experiences for families, couples and groups.",
  },
  {
    id: 8,
    icon: FaGem,
    title: "Destination Weddings",
    text: "Travel and accommodation planning for destination weddings.",
  },
];

const AboutExpertise = () => {
  return (
    <section className={styles.expertise}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>WHAT WE CAN HELP WITH</span>

          <h2>
            Travel Services For
            <span>Every Journey</span>
          </h2>

          <p>
            From getting there to finding the right place to stay, Dream
            Destination brings essential travel services together in one place.
          </p>
        </div>

        <div className={styles.grid}>
          {expertise.map((item) => {
            const Icon = item.icon;

            return (
              <article className={styles.card} key={item.id}>
                <div className={styles.icon}>
                  <Icon />
                </div>

                <h3>{item.title}</h3>

                <p>{item.text}</p>

                <span className={styles.number}>0{item.id}</span>
              </article>
            );
          })}
        </div>

        <div className={styles.bottom}>
          <p>Looking for something specific?</p>

          <a href="/services" className={styles.button}>
            Explore All Services
            <FaArrowRight />
          </a>
        </div>
      </div>
    </section>
  );
};

export default AboutExpertise;
