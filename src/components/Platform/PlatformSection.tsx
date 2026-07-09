import { Database, Zap, Map, Shield, Server, LineChart } from 'lucide-react';
import SectionHeader from '../shared/SectionHeader';
import ScrollReveal from '../shared/ScrollReveal';
import './PlatformSection.css';

export default function PlatformSection() {
  const capabilities = [
    { icon: Zap, label: 'Real-time tracking pipeline' },
    { icon: Server, label: 'MQTT-based device ingestion' },
    { icon: Database, label: 'Redis live location store' },
    { icon: Map, label: 'PostGIS spatial data layer' },
    { icon: Shield, label: 'Geofence and corridor rules' },
    { icon: LineChart, label: 'Audit and historical reporting' },
  ];

  return (
    <section className="section platform-section">
      <div className="container">
        <div className="platform-layout">
          <div className="platform-content">
            <ScrollReveal variant="up">
              <SectionHeader
                label="Technology"
                title="Practical technology for real logistics operations."
                align="center"
                dark={true}
              />
              
              <div className="capabilities-list">
                {capabilities.map((cap, idx) => (
                  <div key={idx} className="capability-item">
                    <div className="capability-icon">
                      <cap.icon size={18} />
                    </div>
                    <span>{cap.label}</span>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
