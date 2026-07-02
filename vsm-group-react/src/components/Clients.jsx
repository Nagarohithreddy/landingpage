export default function Clients() {
  const logos = ['Nexora', 'Bridgewell', 'Skyloft', 'Harrow & Co.', 'Vantara', 'Crestline']
  return (
    <div className="clients">
      <div className="clients-label">Trusted by forward-thinking companies</div>
      <div className="clients-row">
        {logos.map((name) => (
          <div className="client-logo" key={name}>{name}</div>
        ))}
      </div>
    </div>
  )
}
