import { Map, ClipboardList, Shield, AlertTriangle, FileBarChart } from 'lucide-react';
import SectionHeader from '../shared/SectionHeader';
import ScrollReveal from '../shared/ScrollReveal';
import './ProductDemoSection.css';

export default function ProductDemoSection() {
  const steps = [
    {
      icon: Map,
      title: 'Live Map',
      description: 'Show active trucks, speed, status, and last ping time in a unified view.'
    },
    {
      icon: ClipboardList,
      title: 'Consignment Setup',
      description: 'Add cargo details, client, origin, destination, and approved route easily.'
    },
    {
      icon: Shield,
      title: 'Geofence Monitoring',
      description: 'Track origin, corridor, destination, halt, and breach events automatically.'
    },
    {
      icon: AlertTriangle,
      title: 'Alerts',
      description: 'See route deviation, unauthorized stop, offline device, and tamper warnings.'
    },
    {
      icon: FileBarChart,
      title: 'Reports',
      description: 'View trips completed, estimated tonnage moved, delays, and compliance history.'
    }
  ];

  return (
    <section id="demo" className="section demo-section">
      <div className="container">
        <ScrollReveal>
          <SectionHeader
            label="Product Tour"
            title="See the product in action."
            subtitle="The demo walks through a real cargo movement workflow: create a consignment, assign trucks, monitor live movement, detect a route breach, and review trip progress."
          />
        </ScrollReveal>

        <div className="demo-content">
          <div className="demo-steps">
            {steps.map((step, index) => (
              <ScrollReveal 
                key={index} 
                variant="left" 
                delay={0.1 * index}
              >
                <div className="demo-step-card card">
                  <div className="step-number">{index + 1}</div>
                  <div className="step-content">
                    <h3 className="step-title">
                      <step.icon size={18} className="step-icon" />
                      {step.title}
                    </h3>
                    <p className="step-description">{step.description}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <div className="demo-cta-wrapper">
            <ScrollReveal variant="up" delay={0.4}>
              <div className="demo-cta-card card card-dark">
                <div className="demo-cta-content">
                  <h3 className="demo-cta-title">Ready to see it live?</h3>
                  <p className="demo-cta-text">
                    Book a 20-minute demo with our product team. We'll show you exactly how EazyMYcargo can secure your logistics operations.
                  </p>
                  <button 
                    className="btn btn-primary btn-lg"
                    onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  >
                    Book a 20-minute demo
                  </button>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
