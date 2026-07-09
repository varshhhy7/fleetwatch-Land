import './Footer.css';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Column 1: Brand */}
          <div className="footer-col brand-col">
            <a href="#" className="footer-logo" onClick={(e) => { e.preventDefault(); scrollToTop(); }}>
              <img src="/eazemycargo_logo_transparent.svg" alt="EazyMYcargo" className="footer-logo-img" />
            </a>
            <p className="footer-tagline">
              Real-time cargo intelligence for modern logistics teams.
            </p>
            <div className="footer-social">
              <a href="https://www.linkedin.com/company/eazemy-cargo-pvt-limited" target="_blank" rel="noopener noreferrer" className="social-link">
                LinkedIn
              </a>
            </div>
          </div>

          {/* Column 2: Company */}
          <div className="footer-col">
            <h4 className="footer-heading">Company</h4>
            <ul className="footer-links">
              <li><a href="#">About</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          {/* Column 3: Platform */}
          <div className="footer-col">
            <h4 className="footer-heading">Platform</h4>
            <ul className="footer-links">
              <li><a href="#solution">Live Tracking</a></li>
              <li><a href="#solution">Geofencing</a></li>
              <li><a href="#solution">Alerts</a></li>
              <li><a href="#solution">Consignment Visibility</a></li>
            </ul>
          </div>

          {/* Column 4: Legal */}
          <div className="footer-col">
            <h4 className="footer-heading">Legal</h4>
            <ul className="footer-links">
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Terms of Service</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} EazyMY Cargo Pvt Limited. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
