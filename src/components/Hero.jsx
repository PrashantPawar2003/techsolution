function Hero() {
  return (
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
}

export default Hero;
