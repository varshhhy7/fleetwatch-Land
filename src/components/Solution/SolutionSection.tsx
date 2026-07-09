import { Map, GitBranch, Crosshair, Calculator, Bell, Users } from 'lucide-react';
import SectionHeader from '../shared/SectionHeader';
import ScrollReveal from '../shared/ScrollReveal';
import './SolutionSection.css';

export default function SolutionSection() {
  const features = [
    {
      icon: Map,
      title: 'Live fleet map',
      description: 'Track every active truck with frequent GPS updates.',
      size: 'large',
      visual: (
        <div className="bento-visual map-visual-simple">
          <div className="bento-map-route"></div>
          <div className="bento-truck-dot" style={{ left: '30%', top: '40%' }}></div>
          <div className="bento-truck-dot" style={{ left: '70%', top: '60%' }}></div>
        </div>
      )
    },
    {
      icon: GitBranch,
      title: 'Route corridor monitoring',
      description: 'Alert when a truck leaves the approved route.',
      size: 'large',
      visual: (
        <div className="bento-visual corridor-visual">
          <div className="corridor-path"></div>
          <div className="corridor-truck valid" style={{ left: '40%', top: '50%' }}></div>
          <div className="corridor-truck invalid" style={{ left: '60%', top: '20%' }}></div>
        </div>
      )
    },
    {
      icon: Crosshair,
      title: 'Origin and destination geofences',
      description: 'Detect loading, unloading, and unauthorized stops.',
      size: 'small'
    },
    {
      icon: Calculator,
      title: 'Automated trip lifecycle',
      description: 'Count trips accurately without driver input.',
      size: 'small'
    },
    {
      icon: Bell,
      title: 'Alert workflow',
      description: 'Notify supervisors when something needs action.',
      size: 'small'
    },
    {
      icon: Users,
      title: 'Client view',
      description: 'Give customers read-only visibility into their own consignments.',
      size: 'small'
    }
  ];

  return (
    <section id="solution" className="section solution-section">
      <div className="container">
        <ScrollReveal>
          <SectionHeader
            label="The Solution"
            title="One live operations layer for cargo movement."
            subtitle="EazyMYcargo connects driver devices, live tracking, geofencing, alerts, and consignment workflows into one control layer. Operators can see where every truck is, whether it is following the approved route, and how much cargo movement has been completed."
            dark={true}
          />
        </ScrollReveal>

        <div className="bento-grid">
          {features.map((feature, index) => (
            <ScrollReveal 
              key={index}
              variant="up"
              delay={0.1 * index}
              className={`bento-card-wrapper ${feature.size}`}
            >
              <div className="card card-dark bento-card">
                <div className="bento-content">
                  <div className="icon-container-dark bento-icon">
                    <feature.icon size={20} />
                  </div>
                  <h3 className="bento-title">{feature.title}</h3>
                  <p className="bento-description">{feature.description}</p>
                </div>
                {feature.visual && feature.visual}
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
