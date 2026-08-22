import {
  FaPlane,
  FaPassport,
  FaTrain,
  FaHotel,
  FaTaxi,
  FaUmbrellaBeach,
  FaHeart,
  FaHeadset,
  FaArrowRight,
} from "react-icons/fa";

import styles from "./ServicesGrid.module.css";

const services = [
  {
    id: 1,
    icon: FaPlane,
    title: "Flight Tickets",
    text: "Plan your domestic and international flights according to your travel requirements.",
  },
  {
    id: 2,
    icon: FaPassport,
    title: "Visa Services",
    text: "Get assistance with the visa process for your planned international journey.",
  },
  {
    id: 3,
    icon: FaTrain,
    title: "Train Tickets",
    text: "Convenient train ticket booking for your travel plans across India.",
  },
  {
    id: 4,
    icon: FaHotel,
    title: "Hotel Booking",
    text: "Find comfortable accommodation options suited to your destination and plans.",
  },
  {
    id: 5,
    icon: FaTaxi,
    title: "Taxi Booking",
    text: "Arrange convenient transportation for transfers and local travel.",
  },
  {
    id: 6,
    icon: FaUmbrellaBeach,
    title: "Holiday Packages",
    text: "Plan enjoyable holiday experiences for families, couples and groups.",
  },
  {
    id: 7,
    icon: FaHeart,
    title: "Honeymoon Packages",
    text: "Create memorable romantic journeys with carefully planned travel experiences.",
  },
  {
    id: 8,
    icon: FaHeadset,
    title: "Travel Assistance",
    text: "Get support with your travel planning from the beginning of your journey.",
  },
];

const ServicesGrid = () => {
  return (
    <section className={styles.services} id="services-list">
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>WHAT WE OFFER</span>

          <h2>
            Travel Services
            <span>Made Simple</span>
          </h2>

          <p>
            Explore our range of travel services designed to make different
            parts of your journey easier to plan.
          </p>
        </div>

        <div className={styles.grid}>
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <article className={styles.card} key={service.id}>
                <div className={styles.icon}>
                  <Icon />
                </div>

                <span className={styles.number}>0{service.id}</span>

                <h3>{service.title}</h3>

                <p>{service.text}</p>

                <a href="/contact" className={styles.link}>
                  Enquire Now
                  <FaArrowRight />
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesGrid;
