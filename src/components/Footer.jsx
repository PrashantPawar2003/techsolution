function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-brand">
            <div className="brand">
              <span className="logo-dot" aria-hidden>◦</span>
              <span>Techolution</span>
            </div>
            <p className="footer-text">
              Empowering businesses through innovative technology solutions.
            </p>
          </div>
          <div className="footer-links">
            <div className="footer-links-group">
              <h4>Company</h4>
              <a href="#about">About Us</a>
              <a href="#services">Services</a>
              <a href="#contact">Contact</a>
            </div>
            <div className="footer-links-group">
              <h4>Legal</h4>
              <a href="#privacy">Privacy Policy</a>
              <a href="#terms">Terms of Service</a>
              <a href="#cookies">Cookie Policy</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© {currentYear} Techolution. All rights reserved.</p>
          <div className="social-links">
            <a href="https://linkedin.com" aria-label="LinkedIn" target="_blank" rel="noopener noreferrer">
              <span className="material-icons-round">linkedin</span>
            </a>
            <a href="https://twitter.com" aria-label="Twitter" target ="_blank" rel="noopener noreferrer">
              <span className="material-icons-round">twitter</span>
            </a>
            <a href="https://github.com" aria-label="GitHub" target="_blank" rel="noopener noreferrer">
              <span className="material-icons-round">code</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
