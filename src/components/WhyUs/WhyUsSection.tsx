import { CheckCircle2 } from 'lucide-react';
import SectionHeader from '../shared/SectionHeader';
import ScrollReveal from '../shared/ScrollReveal';
import './WhyUsSection.css';

export default function WhyUsSection() {
  const reasons = [
    'Focused on cargo logistics, not generic vehicle tracking',
    'Built around real port workflows and field constraints',
    'Works with mobile-first operations',
    'Reduces dependency on manual calls and delayed reports',
    'Improves accountability across owned and third-party trucks',
    'Gives clients confidence with transparent consignment visibility'
  ];

  return (
    <section className="section whyus-section">
      <div className="container">
        <ScrollReveal>
          <SectionHeader
            label="Why Us"
            title="Why operators choose EazyMYcargo."
          />
        </ScrollReveal>

        <div className="whyus-grid">
          {reasons.map((reason, index) => (
            <ScrollReveal 
              key={index}
              variant="scale"
              delay={0.1 * index}
            >
              <div className="whyus-card">
                <CheckCircle2 size={24} className="check-icon" />
                <p>{reason}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
