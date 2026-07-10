import { ArrowRight, CheckCircle2, MapPin, Route, ShieldCheck } from 'lucide-react';
import './HeroSection.css';

export default function HeroSection() {
  const scrollToDemo = () => {
    const el = document.getElementById('demo');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="hero-section">
      <div className="hero-image" aria-hidden="true">
        <img src="/hero-truck-navix-style.png" alt="" />
      </div>
      <div className="hero-grid-lines" aria-hidden="true" />

      <div className="container hero-container">
        <div className="hero-content">
          <div className="hero-kicker"><span>🇮🇳</span> Built for India's Bulk Cargo Operators</div>
          <h1 className="hero-title">Real-time control for every cargo <span>trip.</span></h1>
          <p className="hero-subtitle">
            Monitor trucks live, detect route deviations, and automate trip counting — all in one platform trusted by bulk cargo operators across India.
          </p>
          <div className="hero-actions">
            <button className="hero-primary-button" onClick={scrollToDemo}>
              Book a demo <ArrowRight size={19} />
            </button>
            <button className="hero-secondary-button" onClick={() => document.getElementById('operations')?.scrollIntoView({ behavior: 'smooth' })}>
              Track shipment <MapPin size={18} />
            </button>
          </div>
        </div>

        <div className="hero-annotations" aria-label="Platform capabilities">
          <div className="hero-callout callout-map"><MapPin size={20} /><div><strong>Live fleet map</strong><span>Track every active truck<br />with live GPS updates.</span></div></div>
          <div className="hero-callout callout-gps"><span className="status-dot" /> <div><strong>Live GPS</strong><span>17.7319° N, 83.2965° E</span></div></div>
          <div className="hero-callout callout-route"><Route size={20} /><div><strong>Route corridor<br />monitoring</strong><span>Alert when a truck leaves<br />the approved route.</span></div></div>
          <div className="hero-callout callout-dispatch"><CheckCircle2 size={20} /><div><strong>Dispatch Confirmed</strong><span>Today, 06:30 AM</span></div></div>
          <div className="hero-callout callout-destination"><MapPin size={20} /><div><strong>Destination Yard</strong><span>Hyderabad ICD</span></div></div>
          <div className="hero-callout callout-delivered"><CheckCircle2 size={20} /><div><strong>Shipment Delivered</strong><span>Today, 04:18 PM</span></div></div>
          <div className="hero-callout callout-geofence"><ShieldCheck size={20} /><div><strong>Geofence Safe Zone</strong><span>Port Area, Visakhapatnam</span></div></div>
        </div>

        <div id="operations" className="hero-bottom-strip">
          <div><span className="strip-icon"><MapPin size={18} /></span><span><strong>Live visibility</strong><small>Every truck, every route</small></span></div>
          <div><span className="strip-icon"><Route size={18} /></span><span><strong>Route intelligence</strong><small>Catch deviations early</small></span></div>
          <div><span className="strip-icon"><ShieldCheck size={18} /></span><span><strong>Secure operations</strong><small>Protect every consignment</small></span></div>
        </div>
      </div>
    </section>
  );
}
