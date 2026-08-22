import { stats } from "./statsData";

import styles from "./Stats.module.css";

const Stats = () => {
  return (
    <section className={styles.stats}>
      <div className={styles.container}>
        {/* Header */}

        <div className={styles.header}>
          <span className={styles.eyebrow}>YOUR JOURNEY, OUR COMMITMENT</span>

          <h2>
            Travel Planning Backed
            <span>By Care & Experience</span>
          </h2>

          <p>
            From choosing the right destination to arranging the details of your
            journey, Dream Destination is here to make travel planning easier.
          </p>
        </div>

        {/* Statistics */}

        <div className={styles.grid}>
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div className={styles.stat} key={stat.id}>
                <div className={styles.icon}>
                  <Icon />
                </div>

                <strong>{stat.number}</strong>

                <span>{stat.label}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Stats;
