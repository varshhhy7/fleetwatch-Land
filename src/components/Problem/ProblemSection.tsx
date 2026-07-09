import { Clock, RouteOff, EyeOff, Calculator, AlertOctagon } from 'lucide-react';
import SectionHeader from '../shared/SectionHeader';
import ScrollReveal from '../shared/ScrollReveal';
import './ProblemSection.css';

export default function ProblemSection() {
  const problems = [
    {
      icon: Clock,
      title: 'Delayed reporting',
      description: 'Manual updates arrive hours later, creating blind spots in operations.'
    },
    {
      icon: RouteOff,
      title: 'Cargo diversion risk',
      description: 'Open bulk cargo can be moved to unauthorized yards without immediate detection.'
    },
    {
      icon: EyeOff,
      title: 'No live accountability',
      description: 'Third-party trucks are hard to supervise, leading to compliance gaps.'
    },
    {
      icon: Calculator,
      title: 'Manual trip counting',
      description: 'Errors in manual counting affect billing, tonnage calculations, and client trust.'
    },
    {
      icon: AlertOctagon,
      title: 'Demurrage pressure',
      description: 'Shipment delays at ports or yards can create heavy financial penalties.'
    }
  ];

  return (
    <section id="problem" className="section problem-section">
      <div className="container">
        <ScrollReveal>
          <SectionHeader
            label="The Challenge"
            title="Bulk cargo still runs on delayed visibility."
            subtitle="In port logistics, a single truckload can carry high-value cargo. But many operations still depend on phone calls, manual trip counts, and delayed shift reports. By the time a diversion, halt, or route breach is discovered, the business impact has already happened."
          />
        </ScrollReveal>

        <div className="problem-grid">
          {problems.map((problem, index) => (
            <ScrollReveal 
              key={index} 
              variant="up" 
              delay={0.1 * index}
              className={`problem-card-wrapper ${index === 3 || index === 4 ? 'span-col' : ''}`}
            >
              <div className="card problem-card">
                <div className="icon-container">
                  <problem.icon size={24} />
                </div>
                <h3 className="problem-title">{problem.title}</h3>
                <p className="problem-description">{problem.description}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
