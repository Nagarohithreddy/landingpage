export default function Services() {
  const services = [
    { icon: '🖥️', title: 'Web Design & Development', dark: false, text: 'Bespoke, high-performance websites built to convert — crafted with precision for your brand and audience.' },
    { icon: '⚙️', title: 'IT Consultancy', dark: true, text: 'Strategic technology guidance to streamline operations, reduce costs, and scale your infrastructure confidently.' },
    { icon: '📊', title: 'Digital Strategy', dark: false, text: 'Data-driven roadmaps that align your digital presence with real business goals and measurable growth.' },
    { icon: '🔒', title: 'Cybersecurity & Compliance', dark: false, text: 'Protect your business with robust security audits, GDPR compliance support, and ongoing monitoring.' },
    { icon: '☁️', title: 'Cloud Solutions', dark: false, text: 'Seamless migration, management, and optimisation of cloud environments on AWS, Azure, and Google Cloud.' },
    { icon: '🤝', title: 'Ongoing Support', dark: true, text: "Dedicated maintenance, hosting, and support packages — so you're never left without expert help." },
  ]

  return (
    <section className="services" id="services">
      <div className="reveal">
        <div className="section-eyebrow">What We Do</div>
        <h2 className="section-title">One partner for all your digital needs</h2>
      </div>
      <div className="services-grid reveal">
        {services.map((s) => (
          <div className={`service-card${s.dark ? ' dark' : ''}`} key={s.title}>
            <div className="service-icon">{s.icon}</div>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
            <a href="#" className="service-link">Learn more →</a>
          </div>
        ))}
      </div>
    </section>
  )
}
