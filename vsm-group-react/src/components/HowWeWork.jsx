export default function HowWeWork() {
  const steps = [
    { st: 'Discovery Call', sd: 'We learn your goals, challenges, and vision — no jargon, just clarity.' },
    { st: 'Strategy & Proposal', sd: 'A tailored roadmap and fixed quote — transparent pricing, no surprises.' },
    { st: 'Design & Build', sd: 'Our team gets to work — with regular check-ins and milestone reviews.' },
    { st: 'Launch & Support', sd: 'We go live and stay by your side with ongoing care and optimisation.' },
  ]

  const features = [
    <> <strong>Fixed-price projects</strong> — no hidden fees or scope creep surprises.</>,
    <> <strong>UK-based team</strong> — same timezone, same standards, always reachable.</>,
    <> <strong>Post-launch care</strong> — we remain your long-term technology partner.</>,
    <> <strong>Private &amp; secure</strong> — GDPR-compliant by design from day one.</>,
  ]

  return (
    <section className="how" id="how">
      <div className="how-grid">
        <div className="how-visual reveal">
          {steps.map((s, i) => (
            <div className="step-row" key={s.st}>
              <div className="step-num">{i + 1}</div>
              <div className="step-info">
                <div className="st">{s.st}</div>
                <div className="sd">{s.sd}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="how-text reveal">
          <div className="section-eyebrow">How We Work</div>
          <h2 className="section-title">Make your vision, well-executed</h2>
          <p>At VSM Group, we don't just build — we partner. Our process is built around transparency, quality, and results that matter to your bottom line.</p>
          <div className="how-features">
            {features.map((f, i) => (
              <div className="how-feat" key={i}>
                <div className="feat-check">✓</div>
                <div className="feat-text">{f}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
