import {
  FaUser,
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaPaperPlane,
} from "react-icons/fa";

import styles from "./ContactForm.module.css";

const ContactForm = () => {
  const handleSubmit = (event) => {
    event.preventDefault();

    alert(
      "Thank you for contacting Dream Destination. We will get back to you soon.",
    );
  };

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.intro}>
          <span>SEND US A MESSAGE</span>

          <h2>
            Tell Us About
            <strong>Your Trip</strong>
          </h2>

          <p>
            Share your travel requirements with us. Whether you have already
            selected a destination or need help deciding, start the conversation
            here.
          </p>
        </div>

        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.row}>
            <div className={styles.field}>
              <label htmlFor="name">Your Name</label>

              <div className={styles.inputWrapper}>
                <FaUser />

                <input
                  id="name"
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  required
                />
              </div>
            </div>

            <div className={styles.field}>
              <label htmlFor="phone">Phone Number</label>

              <div className={styles.inputWrapper}>
                <FaPhoneAlt />

                <input
                  id="phone"
                  type="tel"
                  name="phone"
                  placeholder="Enter phone number"
                  required
                />
              </div>
            </div>
          </div>

          <div className={styles.field}>
            <label htmlFor="email">Email Address</label>

            <div className={styles.inputWrapper}>
              <FaEnvelope />

              <input
                id="email"
                type="email"
                name="email"
                placeholder="Enter email address"
              />
            </div>
          </div>

          <div className={styles.field}>
            <label htmlFor="destination">Preferred Destination</label>

            <div className={styles.inputWrapper}>
              <FaMapMarkerAlt />

              <input
                id="destination"
                type="text"
                name="destination"
                placeholder="Where would you like to go?"
              />
            </div>
          </div>

          <div className={styles.field}>
            <label htmlFor="message">Tell Us About Your Trip</label>

            <textarea
              id="message"
              name="message"
              rows="5"
              placeholder="Tell us your travel dates, number of travellers and requirements..."
              required
            ></textarea>
          </div>

          <button type="submit" className={styles.submit}>
            Send Enquiry
            <FaPaperPlane />
          </button>
        </form>
      </div>
    </section>
  );
};

export default ContactForm;
