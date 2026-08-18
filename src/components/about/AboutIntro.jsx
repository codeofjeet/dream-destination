import { FaGlobeAsia, FaRoute, FaHeart, FaCheckCircle } from "react-icons/fa";

import styles from "./AboutIntro.module.css";

const AboutIntro = () => {
  return (
    <section className={styles.intro} id="about-intro">
      <div className={styles.container}>
        {/* Image */}

        <div className={styles.imageArea}>
          <div className={styles.mainImage}>
            <img
              src="/images/about/about-story.jpg"
              alt="Travel planning experience"
              loading="lazy"
            />
          </div>

          <div className={styles.smallImage}>
            <img
              src="/images/about/about-travel.jpg"
              alt="Beautiful travel destination"
              loading="lazy"
            />
          </div>
        </div>

        {/* Content */}

        <div className={styles.content}>
          <span className={styles.eyebrow}>WHO WE ARE</span>

          <h2>
            Making Travel
            <span>Simple & Memorable</span>
          </h2>

          <p>
            Dream Destination is a complete travel planning partner based in
            Ajmer, Rajasthan. We help travellers plan and arrange different
            parts of their journey, from transportation and accommodation to
            holiday and honeymoon experiences.
          </p>

          <p>
            Whether you are planning a trip within India or looking forward to
            exploring an international destination, our goal is to make the
            planning process convenient, clear and enjoyable.
          </p>

          {/* Highlights */}

          <div className={styles.highlights}>
            <div className={styles.highlight}>
              <FaGlobeAsia />

              <div>
                <h3>Explore More</h3>

                <p>Discover destinations and travel experiences.</p>
              </div>
            </div>

            <div className={styles.highlight}>
              <FaRoute />

              <div>
                <h3>Plan Better</h3>

                <p>Organize your journey around your needs.</p>
              </div>
            </div>

            <div className={styles.highlight}>
              <FaHeart />

              <div>
                <h3>Travel Happily</h3>

                <p>Focus on enjoying your journey.</p>
              </div>
            </div>

            <div className={styles.highlight}>
              <FaCheckCircle />

              <div>
                <h3>Travel Assistance</h3>

                <p>Get support throughout your planning.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutIntro;
