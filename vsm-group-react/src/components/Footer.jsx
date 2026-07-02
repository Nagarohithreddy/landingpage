export default function Footer() {
  return (
    <footer>
      <div className="footer-top">
        <div className="footer-brand">
          <span className="nav-logo">VSM<span style={{ color: 'var(--green-light)' }}>Group</span></span>
          <p>UK-based IT consulting and web development. Helping businesses grow through smart technology.</p>
        </div>
        <div className="footer-col">
          <h4>Services</h4>
          <ul>
            <li><a href="#">Web Development</a></li>
            <li><a href="#">IT Consultancy</a></li>
            <li><a href="#">Cloud Solutions</a></li>
            <li><a href="#">Cybersecurity</a></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Company</h4>
          <ul>
            <li><a href="#">About Us</a></li>
            <li><a href="#">Case Studies</a></li>
            <li><a href="#">Careers</a></li>
            <li><a href="#">Blog</a></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Contact</h4>
          <ul>
            <li><a href="#">hello@vsmgroup.co.uk</a></li>
            <li><a href="#">+44 (0)20 0000 0000</a></li>
            <li><a href="#">London, United Kingdom</a></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2024 VSM Group Ltd. All rights reserved.</span>
        <div className="footer-socials">
          <a href="#">LinkedIn</a>
          <a href="#">Twitter</a>
          <a href="#">Instagram</a>
        </div>
      </div>
    </footer>
  )
}
