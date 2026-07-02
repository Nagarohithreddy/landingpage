export default function StatsBand() {
  const stats = [
    { num: '150', suffix: '+', desc: 'Projects completed' },
    { num: '12', suffix: '+', desc: 'Countries served' },
    { num: '8', suffix: 'yr', desc: 'Years in business' },
    { num: '98', suffix: '%', desc: 'Client retention rate' },
  ]
  return (
    <div className="stats-band reveal">
      {stats.map((s) => (
        <div className="stat-item" key={s.desc}>
          <div className="stat-num">{s.num}<span>{s.suffix}</span></div>
          <div className="stat-desc">{s.desc}</div>
        </div>
      ))}
    </div>
  )
}
