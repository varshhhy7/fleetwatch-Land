import { ArrowUpRight } from 'lucide-react';
import './Footer.css';

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <a href="#home" className="footer-logo" onClick={(event) => { event.preventDefault(); scrollToTop(); }}>
            <img src="/eazemycargo_logo_transparent.svg" alt="EazyMYcargo" className="footer-logo-img" />
          </a>
          <p>Real-time control for every cargo trip.</p>
        </div>
        <div className="footer-actions">
          <a href="#home">Home</a>
          <a href="#demo">Book a demo <ArrowUpRight size={15} /></a>
          <a href="https://www.linkedin.com/company/eazemy-cargo-pvt-limited" target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={15} /></a>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} EazyMY Cargo Pvt Limited</span>
        <span>Made for teams that move cargo.</span>
      </div>
    </footer>
  );
}
