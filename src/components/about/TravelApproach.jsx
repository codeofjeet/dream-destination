import {
  FaSearchLocation,
  FaClipboardCheck,
  FaSuitcaseRolling,
} from "react-icons/fa";

import styles from "./TravelApproach.module.css";

const steps = [
  {
    id: 1,
    icon: FaSearchLocation,
    number: "01",
    title: "Understand Your Plans",
    text: "We start by understanding your destination, travel preferences and the kind of experience you are looking for.",
  },
  {
    id: 2,
    icon: FaClipboardCheck,
    number: "02",
    title: "Plan Your Journey",
    text: "We help organize the important travel arrangements so your journey is easier to plan and manage.",
  },
  {
    id: 3,
    icon: FaSuitcaseRolling,
    number: "03",
    title: "Enjoy Your Trip",
    text: "With the planning taken care of, you can concentrate on experiencing your destination and creating memories.",
  },
];

const TravelApproach = () => {
  return (
    <section className={styles.approach}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>OUR APPROACH</span>

          <h2>
            From Travel Idea
            <span>To Memorable Journey</span>
          </h2>

          <p>
            Good travel planning begins with understanding what you want from
            your journey. Our approach keeps the process simple and focused on
            your travel needs.
          </p>
        </div>

        <div className={styles.steps}>
          {steps.map((step) => {
            const Icon = step.icon;

            return (
              <article className={styles.step} key={step.id}>
                <div className={styles.number}>{step.number}</div>

                <div className={styles.icon}>
                  <Icon />
                </div>

                <h3>{step.title}</h3>

                <p>{step.text}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TravelApproach;
