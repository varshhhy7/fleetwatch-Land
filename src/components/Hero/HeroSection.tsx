import ScrollReveal from '../shared/ScrollReveal';
import HeroVisual from './HeroVisual';
import './HeroSection.css';

export default function HeroSection() {
  const scrollToDemo = () => {
    const el = document.getElementById('demo');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="hero-section">
      <div className="hero-background-overlay" />

      <div className="container hero-container">
        <div className="hero-content centered">
          <ScrollReveal variant="up" delay={0.1}>
            <h1 className="hero-title">
              Real-time control for every cargo trip.
            </h1>
          </ScrollReveal>

          <ScrollReveal variant="up" delay={0.2}>
            <p className="hero-subtitle">
              EazyMYcargo helps bulk-cargo operators monitor trucks live, detect route deviations, 
              automate trip counting, and reduce cargo leakage across port-to-destination logistics.
            </p>
          </ScrollReveal>

          <ScrollReveal variant="up" delay={0.3}>
            <div className="hero-actions centered">
              <button className="navix-btn navix-btn-large" onClick={scrollToDemo}>
                Book a demo
                <span className="navix-btn-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="7" y1="17" x2="17" y2="7"></line>
                    <polyline points="7 7 17 7 17 17"></polyline>
                  </svg>
                </span>
              </button>
              <button className="btn btn-secondary btn-lg btn-outline" onClick={() => document.getElementById('how-it-works')?.scrollIntoView({behavior: 'smooth'})}>
                Sign in
              </button>
            </div>
          </ScrollReveal>
        </div>

        <div className="hero-visual-container">
          <ScrollReveal variant="up" delay={0.4}>
            <HeroVisual />
          </ScrollReveal>
        </div>

        <div className="hero-footer">
          <ScrollReveal variant="up" delay={0.5}>
            <div className="hero-trust">
              <p className="hero-trust-title">Trusted by 100+ logistics teams.</p>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
