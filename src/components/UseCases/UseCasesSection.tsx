import { Anchor, Package, Truck, Eye, ClipboardCheck } from 'lucide-react';
import SectionHeader from '../shared/SectionHeader';
import ScrollReveal from '../shared/ScrollReveal';
import './UseCasesSection.css';

export default function UseCasesSection() {
  const useCases = [
    {
      icon: Anchor,
      title: 'Port-to-yard movement',
      description: 'Monitor trucks moving cargo from port loading points to approved yards with precision.'
    },
    {
      icon: Package,
      title: 'Bulk cargo dispatch',
      description: 'Track coal, minerals, fertilizers, and other high-volume cargo movement reliably.'
    },
    {
      icon: Truck,
      title: 'Third-party fleet supervision',
      description: 'Bring hired trucks into the same live monitoring workflow as owned vehicles.'
    },
    {
      icon: Eye,
      title: 'Client consignment visibility',
      description: 'Give customers transparent, read-only status for their own cargo securely.'
    },
    {
      icon: ClipboardCheck,
      title: 'Shift operations review',
      description: 'Replace delayed manual reports with live trip counts and alert history instantly.'
    }
  ];

  return (
    <section id="use-cases" className="section usecases-section">
      <div className="container">
        <ScrollReveal>
          <SectionHeader
            label="Use Cases"
            title="Built for high-value cargo movement."
            subtitle="Whether managing owned fleets or third-party contractors, EazyMYcargo adapts to complex port logistics."
          />
        </ScrollReveal>

        <div className="usecases-grid">
          {useCases.map((useCase, index) => (
            <ScrollReveal 
              key={index} 
              variant="up" 
              delay={0.1 * index}
              className={`usecase-card-wrapper ${index === 3 || index === 4 ? 'span-col' : ''}`}
            >
              <div className="card usecase-card">
                <div className="icon-container">
                  <useCase.icon size={24} />
                </div>
                <h3 className="usecase-title">{useCase.title}</h3>
                <p className="usecase-description">{useCase.description}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
