import { FaArrowRight } from "react-icons/fa";

import { services } from "./servicesData";

import styles from "./Services.module.css";

const Services = () => {
  return (
    <section className={styles.services}>
      <div className={styles.container}>
        {/* Section Header */}

        <div className={styles.sectionHeader}>
          <span className={styles.eyebrow}>TRAVEL MADE SIMPLE</span>

          <h2>
            Everything You Need
            <span>For Your Journey</span>
          </h2>

          <p>
            From booking your tickets to arranging hotels and complete holiday
            packages, Dream Destination helps make your travel planning simple
            and convenient.
          </p>
        </div>

        {/* Services Grid */}

        <div className={styles.grid}>
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <article className={styles.card} key={service.id}>
                <div className={styles.iconBox}>
                  <Icon />
                </div>

                <div className={styles.content}>
                  <h3>{service.title}</h3>

                  <p>{service.description}</p>

                  <a href="/contact" className={styles.link}>
                    Know More
                    <FaArrowRight />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
