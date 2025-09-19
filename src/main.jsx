console.log('main.jsx is loading...');

// Use React from global scope
const { useState, useEffect } = React;

// Simple component to test if React is working
function TestComponent() {
  return <h1>Techolution – React is working!</h1>;
}

// Main App Component
const Navbar = function() {
  const { useState, useEffect } = React;
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 900) setOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const handleNavClick = (e, target) => {
    e.preventDefault();
    const el = document.querySelector(target);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setOpen(false);
    }
  };

  return (
    <header className="navbar">
      <div className="container nav-content">
        <div className="brand">
          <span className="logo-dot" aria-hidden>◦</span>
          <a href="#home" onClick={(e) => handleNavClick(e, '#home')}>Techolution</a>
        </div>
        <nav className={`nav-links ${open ? 'open' : ''}`} aria-label="Primary">
          <a href="#home" onClick={(e) => handleNavClick(e, '#home')}>Home</a>
          <a href="#about" onClick={(e) => handleNavClick(e, '#about')}>About Us</a>
          <a href="#services" onClick={(e) => handleNavClick(e, '#services')}>Services</a>
          <a href="#contact" onClick={(e) => handleNavClick(e, '#contact')}>Contact</a>
        </nav>
        <button 
          className={`hamburger ${open ? 'is-active' : ''}`} 
          aria-label="Toggle navigation" 
          aria-expanded={open} 
          onClick={() => setOpen(!open)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
};

const Hero = () => (
  <section id="home" className="section hero">
    <div className="container">
      <div className="hero-text">
        <h1>
          Consulting. Cloud. AI.
          <span className="accent"> Delivered.</span>
        </h1>
        <p>
          We help enterprises modernize with cloud-native engineering, AI-driven solutions, and human-centered design.
        </p>
        <div className="hero-cta">
          <a href="#services" className="btn btn-primary" onClick={(e) => { 
            e.preventDefault(); 
            document.querySelector('#services').scrollIntoView({ behavior: 'smooth' }); 
          }}>Explore Services</a>
          <a href="#contact" className="btn btn-secondary" onClick={(e) => { 
            e.preventDefault(); 
            document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' }); 
          }}>Contact Us</a>
        </div>
      </div>
    </div>
  </section>
);

const About = () => (
  <section id="about" className="section about">
    <div className="container">
      <div className="section-head">
        <h2>About Us</h2>
        <p className="section-sub">Driving digital transformation through innovation and expertise.</p>
      </div>
      <div className="about-grid">
        <div className="about-card">
          <h3>Our Mission</h3>
          <p>To empower businesses with cutting-edge technology solutions that drive growth, efficiency, and competitive advantage in the digital age.</p>
        </div>
        <div className="about-card">
          <h3>Our Values</h3>
          <ul>
            <li>Innovation at the core</li>
            <li>Client success first</li>
            <li>Integrity in all we do</li>
            <li>Continuous learning</li>
          </ul>
        </div>
        <div className="about-card">
          <h3>Why Choose Us</h3>
          <p>With years of experience and a team of certified experts, we deliver tailored solutions that align with your business objectives and drive measurable results.</p>
        </div>
      </div>
    </div>
  </section>
);

const serviceItems = [
  {
    title: 'IT Consulting',
    desc: 'Strategy, roadmaps, and operating models that unlock transformation and measurable ROI.',
    icon: 'business_center',
  },
  {
    title: 'Cloud & DevOps',
    desc: 'Cloud migration, platform engineering, SRE, IaC, and secure-by-default architectures.',
    icon: 'cloud',
  },
  {
    title: 'Data & AI',
    desc: 'ML platforms, generative AI use-cases, MLOps, and responsible AI governance.',
    icon: 'smart_toy',
  },
  {
    title: 'Application Modernization',
    desc: 'Microservices, APIs, event-driven systems, and UX modernization for legacy estates.',
    icon: 'settings_suggest',
  },
  {
    title: 'Digital Transformation',
    desc: 'Product strategy, design systems, and cross-functional delivery at enterprise scale.',
    icon: 'trending_up',
  },
  {
    title: 'Cybersecurity',
    desc: 'Zero trust, identity, data protection, and continuous compliance automation.',
    icon: 'security',
  },
];

const Services = () => (
  <section id="services" className="section services">
    <div className="container">
      <div className="section-head">
        <h2>Our Services</h2>
        <p className="section-sub">Comprehensive solutions for your digital transformation journey.</p>
      </div>
      <div className="card-grid">
        {serviceItems.map((s) => (
          <article key={s.title} className="card">
            <div className="card-icon" aria-hidden>
              <span className="material-icons-round">{s.icon}</span>
            </div>
            <h3>{s.title}</h3>
            <p>{s.desc}</p>
            <a 
              className="card-link" 
              href="#contact" 
              onClick={(e) => { 
                e.preventDefault(); 
                document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' }); 
              }}
            >
              Talk to an expert <span className="material-icons-round arrow-icon">arrow_forward</span>
            </a>
          </article>
        ))}
      </div>
    </div>
  </section>
);

const Contact = () => (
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

const Footer = () => {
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
          <p> {currentYear} Techolution. All rights reserved.</p>
          <div className="social-links">
            <a href="https://linkedin.com" aria-label="LinkedIn" target="_blank" rel="noopener noreferrer">
              <span className="material-icons-round">linkedin</span>
            </a>
            <a href="https://twitter.com" aria-label="Twitter" target="_blank" rel="noopener noreferrer">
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
};

// Main App Component
function App() {
  React.useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth';
  }, []);

  return (
    <React.Fragment>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Contact />
      </main>
      <Footer />
    </React.Fragment>
  );
}

// Render the app
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// If we get here, React is working
console.log('Rendering TestComponent');
