import styles from "./ContactMap.module.css";

const ContactMap = () => {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.heading}>
          <span>FIND US</span>

          <h2>
            Visit Our
            <strong>Jaipur Office</strong>
          </h2>
        </div>

        <div className={styles.mapWrapper}>
          <iframe
            title="Dream Destination Jaipur Office Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3557.888681773684!2d75.7175012745044!3d26.907027760336973!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396db4a96664071d%3A0x16ef0f937783b66c!2sGandhi%20Path%20W%2C%20Bankers%20Colony%2C%20Lalarpura%2C%20Jaipur%20Nagar%20Nigam%20Area%2C%20Jaipur%2C%20Rajasthan%20302034!5e0!3m2!1sen!2sin!4v1796397610176!5m2!1sen!2sin"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </section>
  );
};

export default ContactMap;
