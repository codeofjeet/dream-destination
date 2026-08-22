import styles from "./ContactMap.module.css";

const ContactMap = () => {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.heading}>
          <span>FIND US</span>

          <h2>
            Visit Our
            <strong>Ajmer Office</strong>
          </h2>
        </div>

        <div className={styles.mapWrapper}>
          <iframe
            title="Dream Destination Ajmer Office Location"
            src="https://www.google.com/maps?q=Office+No+16+Krishna+Complex+Pancholi+Chauraha+Pushkar+Road+Ajmer+Rajasthan+305001&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </section>
  );
};

export default ContactMap;
