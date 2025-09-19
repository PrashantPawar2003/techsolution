import { useState, useEffect } from 'react';

function Navbar() {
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
}

export default Navbar;
