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

function Services() {
  return (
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
}

export default Services;
