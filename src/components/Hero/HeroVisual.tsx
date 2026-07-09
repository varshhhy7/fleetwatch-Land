import {
  CheckCircle2,
  Circle,
  Clock3,
  MapPin,
  Navigation,
  Radio,
  Route,
  Satellite,
  ShieldCheck,
  UserCheck,
  Warehouse,
} from 'lucide-react';
import './HeroVisual.css';

export default function HeroVisual() {
  return (
    <div className="hero-visual-wrapper">
      <div className="truck-image-container">
        <img src="/hero-truck-navix-style.png" alt="EazyMYcargo truck crossing a highway bridge" className="truck-image" />
        <div className="truck-image-fade-top" />
        <div className="truck-image-fade-bottom" />
      </div>

      <div className="glass-card left-status-card">
        <div className="card-header">
          <span className="card-mark">
            <Navigation size={13} />
          </span>
          <span>Route Status</span>
        </div>
        <div className="status-timeline">
          <div className="status-item completed">
            <CheckCircle2 size={13} />
            <span>Dispatched</span>
          </div>
          <div className="status-item completed">
            <CheckCircle2 size={13} />
            <span>Weighbridge logged</span>
          </div>
          <div className="status-item active">
            <Circle size={13} />
            <span>In Transit</span>
          </div>
          <div className="status-item pending">
            <Circle size={13} />
            <span>Geofence Reached</span>
          </div>
          <div className="status-item pending">
            <Circle size={13} />
            <span>Unloading verified</span>
          </div>
        </div>
      </div>

      <div className="glass-card center-pill">
        <CheckCircle2 size={14} />
        <span>Shipment Delivered</span>
      </div>

      <div className="glass-card live-tracking-card info-card">
        <span className="info-icon">
          <Radio size={14} />
        </span>
        <div>
          <span className="info-label">Live Tracking</span>
          <strong>Monitoring Active</strong>
        </div>
      </div>

      <div className="glass-card gps-card micro-card">
        <Satellite size={13} />
        <span>GPS Connected</span>
      </div>

      <div className="glass-card driver-card info-card">
        <span className="info-icon">
          <UserCheck size={14} />
        </span>
        <div>
          <span className="info-label">Driver Assigned</span>
          <strong>Dispatch Confirmed</strong>
        </div>
      </div>

      <div className="glass-card corridor-card info-card">
        <span className="info-icon">
          <Route size={14} />
        </span>
        <div>
          <span className="info-label">Route Corridor</span>
          <strong>In Transit</strong>
        </div>
      </div>

      <div className="glass-card geofence-card micro-card">
        <ShieldCheck size={13} />
        <span>Geofence Status</span>
      </div>

      <div className="glass-card mini-location-card">
        <MapPin size={14} />
        <span>Port Gate</span>
      </div>

      <div className="glass-card yard-card micro-card">
        <Warehouse size={13} />
        <span>Destination Yard</span>
      </div>

      <div className="glass-card eta-card micro-card">
        <Clock3 size={13} />
        <span>ETA Synced</span>
      </div>
    </div>
  );
}
