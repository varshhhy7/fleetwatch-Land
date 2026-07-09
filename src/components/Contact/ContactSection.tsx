import SectionHeader from '../shared/SectionHeader';
import ScrollReveal from '../shared/ScrollReveal';
import './ContactSection.css';

export default function ContactSection() {
  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <div className="contact-layout">
          <div className="contact-content centered">
            <ScrollReveal variant="up">
              <SectionHeader
                label="Book a Demo"
                title="Ready to see EazyMYcargo?"
                subtitle="Book a short product walkthrough and we will show how EazyMYcargo monitors a complete cargo movement workflow from dispatch to delivery."
                align="center"
              />
              
              <div className="contact-info centered">
                <p>Prefer WhatsApp or a direct call?</p>
                <a href="https://www.linkedin.com/company/eazemy-cargo-pvt-limited" target="_blank" rel="noopener noreferrer" className="contact-link">
                  Visit our LinkedIn
                </a>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
