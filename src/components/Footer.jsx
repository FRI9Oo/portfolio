import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <h2 className="footer-title">Travaillons ensemble.</h2>
          <p className="footer-sub">Disponible pour des stages et des collaborations.</p>
        </div>
        <div className="footer-contacts">
          <a href="mailto:youssefjilali2005@gmail.com" className="footer-link">
            youssefjilali2005@gmail.com
          </a>
          <a href="tel:+212617825786" className="footer-link">
            +212 617 825 786
          </a>
          <span className="footer-location">Aourir, Agadir — Maroc</span>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© 2026 Youssef Ait Jilali</span>
        <span className="footer-code">{'{ build: "react", deployed: true }'}</span>
      </div>
    </footer>
  )
}
