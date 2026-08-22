import {
  FaRoute,
  FaUserCheck,
  FaHeadset,
  FaSlidersH,
  FaCheck,
} from "react-icons/fa";

import styles from "./PackageBenefits.module.css";

const benefits = [
  {
    id: 1,
    icon: FaRoute,
    title: "Planned Journeys",
    text: "Bring your destinations, activities and travel requirements together in one journey plan.",
  },
  {
    id: 2,
    icon: FaSlidersH,
    title: "Flexible Options",
    text: "Choose travel experiences and arrangements according to your plans and preferences.",
  },
  {
    id: 3,
    icon: FaUserCheck,
    title: "Personal Assistance",
    text: "Discuss your requirements and get assistance while planning your trip.",
  },
  {
    id: 4,
    icon: FaHeadset,
    title: "Travel Support",
    text: "Get help with the different arrangements involved in planning your journey.",
  },
];

const PackageBenefits = () => {
  return (
    <section className={styles.benefits}>
      <div className={styles.container}>
        <div className={styles.content}>
          <span className={styles.eyebrow}>WHY PLAN WITH US</span>

          <h2>
            More Than Just
            <span>A Package</span>
          </h2>

          <p>
            Every journey is different. Tell us what kind of experience you are
            looking for and we can help bring the important parts of your travel
            plan together.
          </p>

          <ul className={styles.checkList}>
            <li>
              <FaCheck />
              Destination-focused travel planning
            </li>

            <li>
              <FaCheck />
              Domestic and international options
            </li>

            <li>
              <FaCheck />
              Travel arrangements based on your requirements
            </li>

            <li>
              <FaCheck />
              Assistance with essential travel services
            </li>
          </ul>
        </div>

        <div className={styles.grid}>
          {benefits.map((item) => {
            const Icon = item.icon;

            return (
              <article className={styles.card} key={item.id}>
                <div className={styles.icon}>
                  <Icon />
                </div>

                <h3>{item.title}</h3>

                <p>{item.text}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default PackageBenefits;
