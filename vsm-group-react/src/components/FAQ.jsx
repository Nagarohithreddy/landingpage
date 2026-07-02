import { useState } from 'react'

const faqs = [
  { q: 'How long does a website project take?', a: "Most websites are delivered within 4–8 weeks depending on scope. We'll give you a clear timeline in your proposal before any work begins." },
  { q: 'Do you work with small businesses?', a: 'Absolutely. We work with startups, SMEs, and large enterprises alike. Every client gets the same level of attention and quality.' },
  { q: 'What does IT consultancy include?', a: 'Our consultancy covers tech stack audits, infrastructure reviews, software recommendations, team workflow optimisation, and digital transformation planning.' },
  { q: 'How is pricing structured?', a: "We offer fixed-price project quotes and monthly retainer packages. You'll always know exactly what you're paying before we start." },
  { q: 'Can you maintain our existing website?', a: "Yes — we offer ongoing maintenance and support plans for sites we've built and for existing websites built on any major platform." },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0)

  const toggle = (i) => {
    setOpenIndex((current) => (current === i ? -1 : i))
  }

  return (
    <section className="faq" id="faq">
      <div className="faq-grid">
        <div className="faq-intro reveal">
          <div className="section-eyebrow">FAQ</div>
          <h2 className="section-title">Frequently asked questions</h2>
          <p>Everything you need to know about working with VSM Group. Can't find an answer? Just get in touch.</p>
          <a href="#contact" className="btn-primary">Talk to Us</a>
        </div>
        <div className="faq-list reveal">
          {faqs.map((item, i) => (
            <div className={`faq-item${openIndex === i ? ' open' : ''}`} key={item.q}>
              <div className="faq-q" onClick={() => toggle(i)}>
                {item.q} <span className="faq-arrow">+</span>
              </div>
              <div className="faq-a">{item.a}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
