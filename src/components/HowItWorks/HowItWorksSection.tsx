import { Smartphone, Server, Monitor, Zap } from 'lucide-react';
import SectionHeader from '../shared/SectionHeader';
import ScrollReveal from '../shared/ScrollReveal';
import './HowItWorksSection.css';

export default function HowItWorksSection() {
  const steps = [
    {
      icon: Smartphone,
      title: 'Device sends location',
      description: 'A phone or AIS 140-compatible tracker sends GPS data from the truck.'
    },
    {
      icon: Server,
      title: 'Platform checks rules',
      description: 'The backend validates the ping against route corridors, geofences, trip state, and alert rules.'
    },
    {
      icon: Monitor,
      title: 'Dashboard updates live',
      description: 'Operations teams see truck position, route status, trip progress, and exceptions.'
    },
    {
      icon: Zap,
      title: 'Action happens immediately',
      description: 'Supervisors and owners receive alerts before small issues become expensive losses.'
    }
  ];

  return (
    <section id="how-it-works" className="section workflow-section">
      <div className="container">
        <ScrollReveal>
          <SectionHeader
            label="Workflow"
            title="From truck GPS to business decision."
            subtitle="EazyMYcargo processes raw tracking data into actionable logistics intelligence in milliseconds."
          />
        </ScrollReveal>

        <div className="workflow-container">
          {/* Desktop Connecting Line */}
          <div className="workflow-line"></div>

          <div className="workflow-steps">
            {steps.map((step, index) => (
              <ScrollReveal 
                key={index} 
                variant="up" 
                delay={0.1 * index}
                className="workflow-step"
              >
                <div className="workflow-number">{index + 1}</div>
                <div className="workflow-icon-wrapper">
                  <step.icon size={28} />
                </div>
                <h3 className="workflow-title">{step.title}</h3>
                <p className="workflow-description">{step.description}</p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
