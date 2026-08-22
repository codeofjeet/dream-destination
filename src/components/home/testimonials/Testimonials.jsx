import { FaStar, FaQuoteLeft, FaArrowRight } from "react-icons/fa";

import { testimonials } from "./testimonialsData";

import styles from "./Testimonials.module.css";

const Testimonials = () => {
  return (
    <section className={styles.testimonials}>
      <div className={styles.container}>
        {/* Section Header */}

        <div className={styles.sectionHeader}>
          <span className={styles.eyebrow}>TRAVELLER STORIES</span>

          <h2>
            What Our
            <span>Travellers Say</span>
          </h2>

          <p>
            Every journey creates a story. Here are some experiences from
            travellers who trusted Dream Destination with their travel plans.
          </p>
        </div>

        {/* Testimonials */}

        <div className={styles.grid}>
          {testimonials.map((testimonial) => (
            <article className={styles.card} key={testimonial.id}>
              <div className={styles.quoteIcon}>
                <FaQuoteLeft />
              </div>

              {/* Rating */}

              <div className={styles.rating}>
                {Array.from({ length: testimonial.rating }, (_, index) => (
                  <FaStar key={index} />
                ))}
              </div>

              {/* Message */}

              <p className={styles.message}>"{testimonial.message}"</p>

              {/* Customer */}

              <div className={styles.customer}>
                <div className={styles.avatar}>
                  {testimonial.name.charAt(0)}
                </div>

                <div>
                  <h3>{testimonial.name}</h3>

                  <span>{testimonial.location}</span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom Link */}

        <div className={styles.bottom}>
          <span>Have a travel experience to share?</span>

          <a href="/contact">
            Contact Us
            <FaArrowRight />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
