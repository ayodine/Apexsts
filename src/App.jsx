import React, { useState, useEffect, useRef } from 'react';

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    service: 'Industrial Supply & Distribution',
    message: ''
  });

  // Handle header background transition on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Handle intersection observer for scroll reveal animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    const revealElements = document.querySelectorAll('.reveal');
    revealElements.forEach((el) => observer.observe(el));

    return () => {
      revealElements.forEach((el) => observer.unobserve(el));
    };
  }, []);

  // Handle form change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.id]: e.target.value
    });
  };

  // Submit quote request via mailto link
  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, company, email, phone, service, message } = formData;
    
    const subject = encodeURIComponent(`Quote Request — ${company.trim() || name.trim() || 'New Enquiry'}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\n` +
      `Company: ${company.trim()}\n` +
      `Email: ${email.trim()}\n` +
      `Phone: ${phone.trim()}\n` +
      `Service Required: ${service}\n\n` +
      `Details:\n${message.trim()}`
    );
    
    window.location.href = `mailto:contact@apexsupplytech.com?subject=${subject}&body=${body}`;
  };

  return (
    <>
      {/* HEADER */}
      <header id="hdr" className={scrolled ? 'scrolled' : ''}>
        <div className="wrap nav">
          <a href="#home" className="brand" aria-label="APEX Supply and Technical Services Home">
            <img src="/Apex-logo.svg" className="logo-img" alt="APEX Logo" />
          </a>
          <nav className={`menu ${menuOpen ? 'open' : ''}`} id="menu">
            <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
            <a href="#about" onClick={() => setMenuOpen(false)}>About Us</a>
            <a href="#services" onClick={() => setMenuOpen(false)}>Services</a>
            <a href="#industries" onClick={() => setMenuOpen(false)}>Industries</a>
            <a href="#why" onClick={() => setMenuOpen(false)}>Why Choose Us</a>
            <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
            <a href="#contact" className="btn btn-primary" onClick={() => setMenuOpen(false)}>Request a Quote</a>
          </nav>
          <button 
            className={`hamburger ${menuOpen ? 'open' : ''}`} 
            id="burger" 
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </header>

      {/* HERO */}
      <section className="hero" id="home">
        <div className="wrap hero-grid">
          <div>
            <span className="eyebrow reveal">Industrial Solutions · Nigeria</span>
            <h1 className="reveal d1">
              Industrial Supply, <em>Engineering Solutions</em> &amp; Technical Services You Can Trust
            </h1>
            <p className="lead reveal d2">
              APEX Supply and Technical Services Ltd delivers industrial materials, engineering equipment, technical support, manpower solutions, construction services, facility management, and industrial consultancy to organizations across Nigeria.
            </p>
            <div className="hero-cta reveal d3">
              <a href="#contact" className="btn btn-primary btn-lg">
                Get a Quote
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M13 6l6 6-6 6"/>
                </svg>
              </a>
              <a href="#services" className="btn btn-ghost btn-lg">Our Services</a>
            </div>
          </div>
          <div className="hero-panel reveal d3">
            <div className="hero-stats">
              <span className="panel-tag">Capabilities</span>
              <div className="row">
                <span className="tick">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 6 9 17l-5-5"/>
                  </svg>
                </span>
                <span>Industrial Supply Solutions</span>
              </div>
              <div className="row">
                <span className="tick">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 6 9 17l-5-5"/>
                  </svg>
                </span>
                <span>Engineering &amp; Technical Services</span>
              </div>
              <div className="row">
                <span className="tick">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 6 9 17l-5-5"/>
                  </svg>
                </span>
                <span>Procurement &amp; Logistics</span>
              </div>
              <div className="row">
                <span className="tick">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 6 9 17l-5-5"/>
                  </svg>
                </span>
                <span>Construction &amp; Facility Management</span>
              </div>
              <div className="row">
                <span className="tick">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 6 9 17l-5-5"/>
                  </svg>
                </span>
                <span>Manpower &amp; Outsourcing Solutions</span>
              </div>
            </div>
          </div>
        </div>
        <div className="hero-marquee">
          <div className="marquee-track">
            <span>Industrial Supply</span><span>Engineering Services</span><span>Procurement</span><span>Fabrication</span><span>Construction</span><span>Facility Management</span><span>Logistics</span>
            <span>Industrial Supply</span><span>Engineering Services</span><span>Procurement</span><span>Fabrication</span><span>Construction</span><span>Facility Management</span><span>Logistics</span>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="sec about" id="about">
        <div className="wrap about-grid">
          <div className="about-visual reveal">
            <img src="/engineering_plant_top.png" alt="Aerial view of an engineering plant" className="about-img" />
            <div className="badge">
              <div className="b">
                <div className="n">9+</div>
                <div className="l">Service Divisions</div>
              </div>
              <div className="b">
                <div className="n">6</div>
                <div className="l">Industries Served</div>
              </div>
              <div className="b">
                <div className="n">NG</div>
                <div className="l">Nationwide Reach</div>
              </div>
            </div>
          </div>
          <div className="about-text">
            <span className="eyebrow reveal">About The Company</span>
            <h2 className="reveal d1" style={{ fontSize: 'clamp(1.9rem, 3.4vw, 2.8rem)', textTransform: 'uppercase', margin: '18px 0 28px' }}>
              A Dependable Partner For Industrial Operations
            </h2>
            <p className="reveal d2">
              APEX Supply and Technical Services Ltd is a Nigerian company dedicated to providing <strong>industrial supply solutions</strong>, engineering support services, technical consultancy, procurement, construction, logistics, and facility management services.
            </p>
            <p className="reveal d2">
              We partner with industries, organizations, and businesses to deliver reliable products, skilled manpower, technical expertise, and innovative solutions that improve operational efficiency and project success.
            </p>
            <p className="reveal d3">
              Our commitment to <strong>quality, professionalism, and timely delivery</strong> has positioned us as a dependable partner for industrial and commercial operations throughout Nigeria.
            </p>
            <div className="about-points reveal d4">
              <span className="chip">Quality Assured</span>
              <span className="chip">Timely Delivery</span>
              <span className="chip">End-to-End Solutions</span>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="sec services" id="services">
        <div className="wrap">
          <div className="sec-head reveal">
            <span className="sec-num">02 — What We Do</span>
            <div style={{ marginTop: '14px' }}>
              <span className="eyebrow">Our Services</span>
            </div>
            <h2>Comprehensive Industrial &amp; Engineering Solutions</h2>
          </div>
          <div className="svc-grid">
            {/* 01 */}
            <div className="svc reveal">
              <div className="top">
                <div className="ic">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
                    <path d="m3.3 7 8.7 5 8.7-5M12 22V12"/>
                  </svg>
                </div>
                <span className="no">01</span>
              </div>
              <h3>Industrial Supply &amp; Distribution</h3>
              <ul>
                <li>Industrial materials</li>
                <li>Engineering equipment</li>
                <li>Mechanical components</li>
                <li>Electrical materials</li>
                <li>Spare parts &amp; consumables</li>
              </ul>
            </div>
            {/* 02 */}
            <div className="svc reveal d1">
              <div className="top">
                <div className="ic">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
                  </svg>
                </div>
                <span className="no">02</span>
              </div>
              <h3>Technical &amp; Engineering Services</h3>
              <ul>
                <li>Equipment installation</li>
                <li>Preventive maintenance</li>
                <li>Corrective maintenance &amp; repairs</li>
                <li>Technical inspections</li>
                <li>Engineering support services</li>
              </ul>
            </div>
            {/* 03 */}
            <div className="svc reveal d2">
              <div className="top">
                <div className="ic">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="11" cy="11" r="8"/>
                    <path d="m21 21-4.3-4.3"/>
                  </svg>
                </div>
                <span className="no">03</span>
              </div>
              <h3>Procurement &amp; Industrial Sourcing</h3>
              <ul>
                <li>Engineering tools</li>
                <li>Industrial machinery</li>
                <li>Technical equipment</li>
                <li>Safety materials</li>
                <li>Specialized industrial products</li>
              </ul>
            </div>
            {/* 04 */}
            <div className="svc reveal">
              <div className="top">
                <div className="ic">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/>
                    <circle cx="9" cy="7" r="4"/>
                    <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>
                  </svg>
                </div>
                <span className="no">04</span>
              </div>
              <h3>Manpower &amp; Outsourcing</h3>
              <ul>
                <li>Technical personnel</li>
                <li>Skilled labor</li>
                <li>Engineering professionals</li>
                <li>Industrial support teams</li>
                <li>Project-based staffing</li>
              </ul>
            </div>
            {/* 05 */}
            <div className="svc reveal d1">
              <div className="top">
                <div className="ic">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 3v18h18"/>
                    <path d="m7 14 4-4 3 3 5-6"/>
                  </svg>
                </div>
                <span className="no">05</span>
              </div>
              <h3>Industrial Projects &amp; Consultancy</h3>
              <ul>
                <li>Industrial project execution</li>
                <li>Technical consultancy</li>
                <li>Engineering solutions</li>
                <li>Operational improvement strategies</li>
                <li>Project management support</li>
              </ul>
            </div>
            {/* 06 */}
            <div className="svc reveal d2">
              <div className="top">
                <div className="ic">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/>
                    <path d="M15 18H9M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.62l-3.48-4.35A1 1 0 0 0 17.52 8H14"/>
                    <circle cx="7" cy="18" r="2"/>
                    <circle cx="17" cy="18" r="2"/>
                  </svg>
                </div>
                <span className="no">06</span>
              </div>
              <h3>Logistics &amp; Support Services</h3>
              <ul>
                <li>Industrial logistics</li>
                <li>Material handling support</li>
                <li>Procurement logistics</li>
                <li>Supply chain coordination</li>
                <li>Operational support services</li>
              </ul>
            </div>
            {/* 07 */}
            <div className="svc reveal">
              <div className="top">
                <div className="ic">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M2 20h20M4 20V8l5 3V8l5 3V6l6 4v10"/>
                  </svg>
                </div>
                <span className="no">07</span>
              </div>
              <h3>Manufacturing &amp; Fabrication</h3>
              <ul>
                <li>Production of industrial materials</li>
                <li>Fabrication services</li>
                <li>Component manufacturing</li>
                <li>Equipment assembly</li>
                <li>Industrial processing solutions</li>
              </ul>
            </div>
            {/* 08 */}
            <div className="svc reveal d1">
              <div className="top">
                <div className="ic">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 21h18M5 21V7l8-4v18M19 21V11l-6-4"/>
                    <path d="M9 9v.01M9 12v.01M9 15v.01M9 18v.01"/>
                  </svg>
                </div>
                <span className="no">08</span>
              </div>
              <h3>Construction &amp; Real Estate</h3>
              <ul>
                <li>Property development</li>
                <li>Construction projects</li>
                <li>Renovation works</li>
                <li>Industrial facility construction</li>
                <li>Commercial property solutions</li>
              </ul>
            </div>
            {/* 09 */}
            <div className="svc reveal d2">
              <div className="top">
                <div className="ic">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
                  </svg>
                </div>
                <span className="no">09</span>
              </div>
              <h3>Facility Management</h3>
              <ul>
                <li>Facility maintenance</li>
                <li>Building management</li>
                <li>Technical facility support</li>
                <li>Property management</li>
                <li>Operational maintenance services</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* INDUSTRIES */}
      <section className="sec industries" id="industries">
        <div className="wrap">
          <div className="sec-head reveal">
            <span className="sec-num">03 — Sectors</span>
            <div style={{ marginTop: '14px' }}>
              <span className="eyebrow" style={{ color: 'var(--brand-gold)' }}>Industries We Serve</span>
            </div>
            <h2>Supporting Diverse Industries</h2>
          </div>
          <div className="ind-grid">
            <div className="ind reveal">
              <span className="num">01</span>
              <div className="ic">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2 22V11l5-3 5 3v11M12 22V8l5-3 5 3v14M2 22h20M6 14v.01M9 17v.01"/>
                </svg>
              </div>
              <h3>Oil &amp; Gas</h3>
              <p>Reliable supply and technical support solutions for upstream and downstream operations.</p>
            </div>
            <div className="ind reveal d1">
              <span className="num">02</span>
              <div className="ic">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2 20h20V9l-6 3V9l-6 3V6L4 9v11z"/>
                  <path d="M6 20v-4M10 20v-4M14 20v-4M18 20v-4"/>
                </svg>
              </div>
              <h3>Manufacturing</h3>
              <p>Equipment supply, maintenance, and production support services.</p>
            </div>
            <div className="ind reveal d2">
              <span className="num">03</span>
              <div className="ic">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 21h18M6 21V8l6-4 6 4v13"/>
                  <path d="M10 21v-5h4v5"/>
                </svg>
              </div>
              <h3>Construction</h3>
              <p>Engineering materials, project support, and technical manpower solutions.</p>
            </div>
            <div className="ind reveal">
              <span className="num">04</span>
              <div className="ic">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 21V7l9-4 9 4v14"/>
                  <path d="M9 9h.01M9 13h.01M9 17h.01M15 9h.01M15 13h.01M15 17h.01"/>
                </svg>
              </div>
              <h3>Commercial Facilities</h3>
              <p>Facility management and operational maintenance services.</p>
            </div>
            <div className="ind reveal d1">
              <span className="num">05</span>
              <div className="ic">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 21h18M5 21V11l7-5 7 5v10"/>
                  <path d="M9 21v-6h6v6M12 3v3"/>
                </svg>
              </div>
              <h3>Government &amp; Public Sector</h3>
              <p>Procurement, logistics, and technical support solutions.</p>
            </div>
            <div className="ind reveal d2">
              <span className="num">06</span>
              <div className="ic">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z"/>
                  <path d="M5 12a7 7 0 0 0 14 0M12 19v3"/>
                </svg>
              </div>
              <h3>Industrial Plants</h3>
              <p>Engineering support, spare parts supply, maintenance, and technical consultancy.</p>
            </div>
          </div>
        </div>
      </section>

      {/* WHY */}
      <section className="sec why" id="why">
        <div className="wrap">
          <div className="sec-head reveal">
            <span className="sec-num">04 — The Difference</span>
            <div style={{ marginTop: '14px' }}>
              <span className="eyebrow">Why Choose Us</span>
            </div>
            <h2>Why Businesses Choose APEX</h2>
          </div>
          <div className="why-grid">
            <div className="why-item reveal">
              <div className="ic">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2 4 5v6c0 5 3.4 8.5 8 10 4.6-1.5 8-5 8-10V5z"/>
                  <path d="m9 12 2 2 4-4"/>
                </svg>
              </div>
              <h3>Industry Expertise</h3>
              <p>Experienced professionals with technical and engineering knowledge.</p>
            </div>
            <div className="why-item reveal d1">
              <div className="ic">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/>
                  <path d="M15 18H9M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.62l-3.48-4.35A1 1 0 0 0 17.52 8H14"/>
                  <circle cx="7" cy="18" r="2"/>
                  <circle cx="17" cy="18" r="2"/>
                </svg>
              </div>
              <h3>Reliable Supply Chain</h3>
              <p>Efficient sourcing and timely delivery of industrial materials and equipment.</p>
            </div>
            <div className="why-item reveal d2">
              <div className="ic">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m9 12 2 2 4-4"/>
                  <circle cx="12" cy="12" r="10"/>
                </svg>
              </div>
              <h3>Quality Assurance</h3>
              <p>Commitment to quality products and professional service delivery.</p>
            </div>
            <div className="why-item reveal">
              <div className="ic">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="8" r="4"/>
                  <path d="M5.5 21a8.5 8.5 0 0 1 13 0"/>
                </svg>
              </div>
              <h3>Customer-Focused Approach</h3>
              <p>Tailored solutions designed around client needs and project requirements.</p>
            </div>
            <div className="why-item reveal d1">
              <div className="ic">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 12h4l3 8 4-16 3 8h4"/>
                </svg>
              </div>
              <h3>End-to-End Solutions</h3>
              <p>From procurement to installation, maintenance, and facility management.</p>
            </div>
            <div className="why-item reveal d2">
              <div className="ic">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                </svg>
              </div>
              <h3>Safety &amp; Compliance</h3>
              <p>Adherence to industry standards and operational best practices.</p>
            </div>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="sec values" id="values">
        <div className="wrap">
          <div className="sec-head reveal">
            <span className="sec-num">05 — What Drives Us</span>
            <div style={{ marginTop: '14px' }}>
              <span className="eyebrow">Company Values</span>
            </div>
            <h2>Our Core Values</h2>
          </div>
          <div className="val-grid">
            <div className="val reveal">
              <div className="n">V/01</div>
              <h3>Integrity</h3>
              <p>We conduct business with honesty, transparency, and accountability.</p>
            </div>
            <div className="val reveal d1">
              <div className="n">V/02</div>
              <h3>Excellence</h3>
              <p>We strive for superior service and operational excellence.</p>
            </div>
            <div className="val reveal d2">
              <div className="n">V/03</div>
              <h3>Innovation</h3>
              <p>We continuously seek better and more efficient solutions.</p>
            </div>
            <div className="val reveal d3">
              <div className="n">V/04</div>
              <h3>Reliability</h3>
              <p>Clients can depend on us for consistent performance and results.</p>
            </div>
            <div className="val reveal d4">
              <div className="n">V/05</div>
              <h3>Safety</h3>
              <p>Safety remains a priority in every project and service we deliver.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA BAND */}
      <div className="hazard"></div>
      <section className="ctaband">
        <div className="wrap inner">
          <div className="reveal">
            <span className="mono" style={{ color: 'rgba(255,255,255,.7)' }}>Ready When You Are</span>
            <h2 style={{ marginTop: '14px' }}>Let's Support Your Next Project</h2>
            <p>Whether you require industrial supplies, engineering support, technical manpower, construction services, or facility management solutions, APEX is ready to help.</p>
          </div>
          <div className="acts reveal d1">
            <a href="#contact" className="btn btn-amber btn-lg">
              Request a Consultation
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M13 6l6 6-6 6"/>
              </svg>
            </a>
            <a href="#contact" className="btn btn-white-out btn-lg">Contact Us Today</a>
          </div>
        </div>
      </section>
      <div className="hazard"></div>

      {/* CONTACT */}
      <section className="sec contact" id="contact">
        <div className="wrap contact-grid">
          <div className="contact-info reveal">
            <span className="sec-num">06 — Get In Touch</span>
            <div style={{ marginTop: '14px' }}>
              <span className="eyebrow">Contact Information</span>
            </div>
            <h2>Let's Build Something Reliable</h2>
            <div className="cinfo">
              {/* Commented out Contact Person - to be restored later
              <div className="item">
                <div className="ic">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="8" r="4"/>
                    <path d="M5.5 21a8.5 8.5 0 0 1 13 0"/>
                  </svg>
                </div>
                <div>
                  <div className="k">Contact Person</div>
                  <div className="v">Anametemfiok William Anam</div>
                </div>
              </div>
              */}
              <div className="item">
                <div className="ic">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/>
                    <circle cx="12" cy="10" r="3"/>
                  </svg>
                </div>
                <div>
                  <div className="k">Address</div>
                  <div className="v">17 Ojo Peters Victory Estate, Ago Palace, Lagos State, Nigeria</div>
                </div>
              </div>
              <div className="item">
                <div className="ic">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="4" width="20" height="16" rx="2"/>
                    <path d="m2 7 10 6 10-6"/>
                  </svg>
                </div>
                <div>
                  <div className="k">Email</div>
                  <div className="v">
                    <a href="mailto:contact@apexsupplytech.com">contact@apexsupplytech.com</a>
                  </div>
                </div>
              </div>
              {/* Commented out Phone - to be restored later
              <div className="item">
                <div className="ic">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>
                  </svg>
                </div>
                <div>
                  <div className="k">Phone</div>
                  <div className="v">+234 XXX XXX XXXX</div>
                </div>
              </div>
              */}
              <div className="item">
                <div className="ic">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10"/>
                    <path d="M12 6v6l4 2"/>
                  </svg>
                </div>
                <div>
                  <div className="k">Business Hours</div>
                  <div className="v">Monday – Friday · 8:00 AM – 5:00 PM</div>
                </div>
              </div>
            </div>
          </div>

          <div className="qform reveal d1">
            <span className="ftag">Request a Quote</span>
            <h3>Start Your Request</h3>
            <p className="sub">Tell us what you need and our team will respond promptly.</p>
            <form onSubmit={handleSubmit}>
              <div className="row2">
                <div className="field">
                  <label htmlFor="name">Full Name</label>
                  <input id="name" type="text" placeholder="Your name" value={formData.name} onChange={handleChange} required />
                </div>
                <div className="field">
                  <label htmlFor="company">Company</label>
                  <input id="company" type="text" placeholder="Company name" value={formData.company} onChange={handleChange} />
                </div>
              </div>
              <div className="row2">
                <div className="field">
                  <label htmlFor="email">Email</label>
                  <input id="email" type="email" placeholder="you@company.com" value={formData.email} onChange={handleChange} required />
                </div>
                <div className="field">
                  <label htmlFor="phone">Phone</label>
                  <input id="phone" type="tel" placeholder="+234 ..." value={formData.phone} onChange={handleChange} />
                </div>
              </div>
              <div className="field">
                <label htmlFor="service">Service Required</label>
                <select id="service" value={formData.service} onChange={handleChange}>
                  <option>Industrial Supply &amp; Distribution</option>
                  <option>Technical &amp; Engineering Services</option>
                  <option>Procurement &amp; Sourcing</option>
                  <option>Manpower &amp; Outsourcing</option>
                  <option>Projects &amp; Consultancy</option>
                  <option>Logistics &amp; Support</option>
                  <option>Manufacturing &amp; Fabrication</option>
                  <option>Construction &amp; Real Estate</option>
                  <option>Facility Management</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="message">Project Details</label>
                <textarea id="message" placeholder="Describe your requirements..." value={formData.message} onChange={handleChange} required></textarea>
              </div>
              <button type="submit" className="btn btn-primary">
                Submit Request
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M13 6l6 6-6 6"/>
                </svg>
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <div className="wrap">
          <div className="foot-top">
            <div className="foot-brand">
              <div className="name">APEX Supply and Technical Services Ltd</div>
              <div className="tag">
                Industrial Supply · Engineering Solutions · Technical Services<br />
                Construction · Facility Management
              </div>
            </div>
            <div className="foot-col">
              <h4>Quick Links</h4>
              <a href="#home">Home</a>
              <a href="#about">About</a>
              <a href="#services">Services</a>
              <a href="#industries">Industries</a>
              <a href="#contact">Contact</a>
            </div>
            <div className="foot-col">
              <h4>Get In Touch</h4>
              <a href="mailto:contact@apexsupplytech.com">contact@apexsupplytech.com</a>
              {/* Commented out Phone - to be restored later
              <a href="#contact">+234 XXX XXX XXXX</a>
              */}
              <a href="#contact">Lagos State, Nigeria</a>
              <a href="#contact" style={{ color: 'var(--brand-gold)' }}>Request a Quote →</a>
            </div>
          </div>
          <div className="foot-bottom">
            <p>© 2026 APEX Supply and Technical Services Ltd. All Rights Reserved.</p>
            <div className="socials">
              <a href="#" aria-label="LinkedIn">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14zM8.34 17V9.99H6.06V17h2.28zM7.2 8.7a1.32 1.32 0 1 0 0-2.64 1.32 1.32 0 0 0 0 2.64zM18 17v-3.84c0-2.05-.44-3.63-2.84-3.63-1.15 0-1.93.63-2.25 1.23h-.03V9.99H10.7V17h2.28v-3.47c0-.92.17-1.8 1.3-1.8 1.12 0 1.14 1.05 1.14 1.86V17H18z"/>
                </svg>
              </a>
              <a href="#" aria-label="Facebook">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12z"/>
                </svg>
              </a>
              <a href="#" aria-label="Instagram">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="2" width="20" height="20" rx="5"/>
                  <circle cx="12" cy="12" r="4"/>
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
