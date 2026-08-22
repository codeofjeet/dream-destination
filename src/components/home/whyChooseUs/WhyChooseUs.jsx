import { FaCheck, FaArrowRight, FaCompass } from "react-icons/fa";

import styles from "./WhyChooseUs.module.css";

const benefits = [
  "Personalized Travel Planning",
  "Complete Travel Assistance",
  "Domestic & International Travel",
  "Convenient Booking Support",
  "Dedicated Customer Assistance",
  "Travel Solutions Under One Roof",
];

const WhyChooseUs = () => {
  return (
    <section className={styles.whyChoose}>
      <div className={styles.container}>
        {/* ================= IMAGE ================= */}

        <div className={styles.imageArea}>
          <div className={styles.imageWrapper}>
            <img
              src="/images/why-choose/travel.jpg"
              alt="Travel experience"
              loading="lazy"
            />
          </div>

          {/* Experience Badge */}

          <div className={styles.badge}>
            <FaCompass />

            <div>
              <strong>Dream</strong>
              <span>Your Journey Partner</span>
            </div>
          </div>
        </div>

        {/* ================= CONTENT ================= */}

        <div className={styles.content}>
          <span className={styles.eyebrow}>WHY CHOOSE US</span>

          <h2>
            Travel With Confidence,
            <span>Explore With Ease</span>
          </h2>

          <p className={styles.intro}>
            Planning a trip should be exciting, not complicated. Dream
            Destination brings travel planning and booking assistance together
            so you can focus on enjoying your journey.
          </p>

          {/* Benefits */}

          <div className={styles.benefits}>
            {benefits.map((benefit, index) => (
              <div className={styles.benefit} key={index}>
                <span className={styles.check}>
                  <FaCheck />
                </span>

                <span>{benefit}</span>
              </div>
            ))}
          </div>

          {/* CTA */}

          <a href="/contact" className={styles.button}>
            Start Planning Your Journey
            <FaArrowRight />
          </a>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
