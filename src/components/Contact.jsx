function Contact() {
  return (
    <section id="contact" className="section contact">
      <div className="container">
        <div className="section-head">
          <h2>Contact Us</h2>
          <p className="section-sub">Get in touch with our team.</p>
        </div>
        <div className="contact-details">
          <div className="contact-item">
            <div className="contact-icon">
              <span className="material-icons-round">email</span>
            </div>
            <div>
              <h3>Email</h3>
              <a href="mailto:hello@techolution.example" className="contact-link">
                hello@techolution.example
              </a>
            </div>
          </div>
          <div className="contact-item">
            <div className="contact-icon">
              <span className="material-icons-round">phone</span>
            </div>
            <div>
              <h3>Phone</h3>
              <a href="tel:+11234567890" className="contact-link">
                +1 (123) 456-7890
              </a>
            </div>
          </div>
          <div className="contact-item">
            <div className="contact-icon">
              <span className="material-icons-round">location_on</span>
            </div>
            <div>
              <h3>Office</h3>
              <p className="contact-text">
                123 Tech Street<br />
                San Francisco, CA 94107
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
