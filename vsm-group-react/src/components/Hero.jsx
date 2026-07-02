export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-left">
        <div className="hero-eyebrow">UK-Based IT Consulting</div>
        <h1>Transform the way you <em>build digital</em></h1>
        <p className="hero-sub">VSM Group delivers end-to-end web solutions, consultancy, and digital strategy for businesses across the UK and beyond.</p>
        <div className="hero-actions">
          <a href="#contact" className="btn-primary">Start a Project</a>
          <a href="#services" className="btn-outline">Our Services</a>
        </div>
      </div>

      <div className="hero-cards">
        <div className="hcard hcard-main">
          <div className="label">Projects Delivered</div>
          <div className="big">150+</div>
          <div className="sub">Across UK, Europe &amp; beyond</div>
        </div>
        <div className="hcard hcard-globe">
          <span className="globe-emoji">🌐</span>
          <div className="globe-text">
            <strong>Global Reach</strong>
            Serving clients in 12+ countries
          </div>
        </div>
        <div className="hcard hcard-stat">
          <div className="icon">📈</div>
          <div className="val">98%</div>
          <div className="desc">Client satisfaction rate</div>
        </div>
        <div className="hcard hcard-badge">
          <div className="badge-dot">✓</div>
          <div className="badge-text">
            <div className="b">UK Registered</div>
            <div className="s">Trusted &amp; certified partner</div>
          </div>
        </div>
      </div>
    </section>
  )
}
