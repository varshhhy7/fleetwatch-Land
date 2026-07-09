import { AlertTriangle, MapPin, Navigation, Truck, BarChart3 } from 'lucide-react';
import CountUp from '../shared/CountUp';
import './DashboardMockup.css';

export default function DashboardMockup() {
  return (
    <div className="dashboard-mockup">
      {/* Top Bar */}
      <div className="dash-topbar">
        <div className="dash-search glass">
          <div className="search-icon"></div>
          <div className="search-text">Search consignments, trucks...</div>
        </div>
        <div className="dash-user">
          <div className="user-avatar"></div>
        </div>
      </div>

      <div className="dash-layout">
        {/* Main Content Area */}
        <div className="dash-main">
          
          {/* KPI Cards */}
          <div className="dash-kpis">
            <div className="dash-kpi-card glass">
              <div className="kpi-icon-wrapper blue">
                <Truck size={16} />
              </div>
              <div className="kpi-content">
                <div className="kpi-value"><CountUp end={1284} /></div>
                <div className="kpi-label">Active Trucks</div>
              </div>
            </div>
            
            <div className="dash-kpi-card glass">
              <div className="kpi-icon-wrapper green">
                <Navigation size={16} />
              </div>
              <div className="kpi-content">
                <div className="kpi-value"><CountUp end={84} />%</div>
                <div className="kpi-label">On-time delivery</div>
              </div>
            </div>
            
            <div className="dash-kpi-card glass">
              <div className="kpi-icon-wrapper amber">
                <AlertTriangle size={16} />
              </div>
              <div className="kpi-content">
                <div className="kpi-value"><CountUp end={12} /></div>
                <div className="kpi-label">Open Alerts</div>
              </div>
            </div>
          </div>

          {/* Map Area */}
          <div className="dash-map-container glass">
            <div className="map-header">
              <div className="map-title">
                <MapPin size={16} />
                <span>Live Consignment Route</span>
              </div>
              <div className="map-status">
                <span className="status-dot"></span>
                In Transit
              </div>
            </div>
            
            <div className="map-visual">
              {/* Abstract Map UI */}
              <svg viewBox="0 0 400 200" className="map-svg" xmlns="http://www.w3.org/2000/svg">
                {/* Corridors */}
                <path d="M 50,150 Q 150,150 200,100 T 350,50" className="route-path" />
                <path d="M 100,180 Q 200,180 250,120 T 380,80" className="route-path secondary" />
                
                {/* Geofences */}
                <circle cx="50" cy="150" r="16" className="geofence origin" />
                <circle cx="350" cy="50" r="16" className="geofence destination" />
                
                {/* Trucks */}
                <g className="truck-marker animate-truck-1">
                  <circle cx="150" cy="125" r="8" className="truck-dot" />
                  <circle cx="150" cy="125" r="14" className="truck-pulse" />
                </g>
                
                <g className="truck-marker animate-truck-2">
                  <circle cx="280" cy="75" r="8" className="truck-dot" />
                </g>
                
                {/* Alert Marker */}
                <g className="alert-marker">
                  <circle cx="220" cy="140" r="6" className="alert-dot" />
                  <path d="M 220,135 L 225,120 L 215,120 Z" className="alert-triangle" />
                </g>
              </svg>

              {/* Overlay Alert */}
              <div className="map-overlay-alert">
                <AlertTriangle size={14} className="alert-icon" />
                <span>Deviation detected: Truck #8492</span>
              </div>
            </div>
          </div>
          
        </div>

        {/* Right Sidebar */}
        <div className="dash-sidebar glass">
          <div className="sidebar-header">
            <BarChart3 size={16} />
            <span>Trip Progress</span>
          </div>
          
          <div className="trip-timeline">
            <div className="timeline-item completed">
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <div className="timeline-title">Port Loading (Origin)</div>
                <div className="timeline-time">08:30 AM</div>
              </div>
            </div>
            <div className="timeline-item completed">
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <div className="timeline-title">Gate Exit Verified</div>
                <div className="timeline-time">10:15 AM</div>
              </div>
            </div>
            <div className="timeline-item active">
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <div className="timeline-title">In Transit (Corridor A)</div>
                <div className="timeline-time">ETA: 02:45 PM</div>
              </div>
            </div>
            <div className="timeline-item pending">
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <div className="timeline-title">Yard Entry (Destination)</div>
                <div className="timeline-time">Pending</div>
              </div>
            </div>
          </div>
          
          <div className="sidebar-stats">
            <div className="stat-row">
              <span className="stat-label">Tonnage Moved</span>
              <span className="stat-value">1,450 T</span>
            </div>
            <div className="stat-row">
              <span className="stat-label">Trips Completed</span>
              <span className="stat-value">24</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
