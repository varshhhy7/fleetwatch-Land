import { useState } from 'react';
import type { FormEvent } from 'react';
import { ArrowRight, CheckCircle2, Clock3, ShieldCheck } from 'lucide-react';
import './ContactSection.css';

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="demo" className="section contact-section">
      <div className="container">
        <div className="contact-layout">
          <div className="contact-intro">
            <span className="contact-eyebrow">Book a demo</span>
            <h2>Move from blind spots to <span>total control.</span></h2>
            <p>Tell us about your operation and we’ll tailor a short walkthrough around your routes, fleet, and cargo workflows.</p>
            <div className="contact-promises">
              <div><Clock3 size={20} /><span><strong>20-minute walkthrough</strong><small>Focused on your real workflow</small></span></div>
              <div><ShieldCheck size={20} /><span><strong>No pressure, no long forms</strong><small>Your information stays private</small></span></div>
              <div><CheckCircle2 size={20} /><span><strong>Built for Indian cargo teams</strong><small>Port-to-yard visibility in one place</small></span></div>
            </div>
          </div>

          <div className="contact-form-card">
            {submitted ? (
              <div className="form-success">
                <span className="success-icon"><CheckCircle2 size={28} /></span>
                <h3>Thanks — your demo request is in.</h3>
                <p>Our team will reach out shortly to find a time that works for you.</p>
                <button className="form-reset" onClick={() => setSubmitted(false)}>Submit another request</button>
              </div>
            ) : (
              <form className="demo-form" onSubmit={handleSubmit}>
                <div className="form-heading"><span>Start a conversation</span><strong>Request your demo</strong></div>
                <div className="form-grid">
                  <label><span>Full name</span><input required name="name" placeholder="Your name" /></label>
                  <label><span>Work email</span><input required type="email" name="email" placeholder="you@company.com" /></label>
                  <label><span>Company</span><input required name="company" placeholder="Company name" /></label>
                  <label><span>Fleet size</span><select required name="fleet" defaultValue=""><option value="" disabled>Select fleet size</option><option>1–25 trucks</option><option>26–100 trucks</option><option>101–500 trucks</option><option>500+ trucks</option></select></label>
                </div>
                <label><span>How can we help?</span><textarea name="message" rows={4} placeholder="Tell us a little about your cargo operation..." /></label>
                <button className="form-submit" type="submit">Book my demo <ArrowRight size={18} /></button>
                <small className="form-note">By submitting, you agree to be contacted about EazyMYcargo.</small>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
