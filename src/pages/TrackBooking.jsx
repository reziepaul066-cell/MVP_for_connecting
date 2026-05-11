import { useState } from 'react';
import { Search, Map, Battery, Crosshair, Navigation2 } from 'lucide-react';
import Button from '../components/Button';
import './TrackBooking.css';

const TrackBooking = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [trackingData, setTrackingData] = useState(null);

  const handleSearch = (e) => {
    e.preventDefault();
    if (!searchQuery) return;

    setIsSearching(true);
    setTrackingData(null);

    setTimeout(() => {
      setIsSearching(false);
      setTrackingData({
        id: searchQuery.toUpperCase(),
        status: 'In Progress',
        progress: 68,
        estimatedCompletion: 'Today, 4:30 PM',
        location: 'Sector 4, Northridge Estate',
        roverBattery: 82,
        weedsRemoved: 1450,
      });
    }, 1200);
  };

  return (
    <div className="page-container animate-fade-in">
      <div className="track-header text-center mb-5">
        <h1 className="mb-2">Track Your Rover</h1>
        <p className="text-muted">Enter your Booking ID or Phone Number to get real-time status.</p>
      </div>

      <div className="search-container">
        <form onSubmit={handleSearch} className="search-form">
          <div className="search-input-wrapper">
            <Search className="search-icon" size={20} />
            <input
              type="text"
              className="search-input"
              placeholder="e.g. TNR-9182 or +1..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <Button type="submit" variant="glow" size="lg" disabled={isSearching || !searchQuery}>
            {isSearching ? 'Locating...' : 'Track'}
          </Button>
        </form>
      </div>

      {trackingData && (
        <div className="tracking-results animate-fade-in mt-5 glass-card">
          <div className="results-header">
            <div>
              <h2 className="mb-1">Booking {trackingData.id}</h2>
              <div className="live-indicator">
                <span className="dot online"></span> Live Tracking Active
              </div>
            </div>
            <div className="status-tag">
              {trackingData.status}
            </div>
          </div>

          <div className="progress-section mt-4 mb-5">
            <div className="flex justify-between mb-2 text-sm font-bold">
              <span>Job Progress</span>
              <span className="text-neon">{trackingData.progress}%</span>
            </div>
            <div className="progress-bar-container">
              <div
                className="progress-bar-fill"
                style={{ width: `${trackingData.progress}%` }}
              ></div>
            </div>
            <div className="flex justify-between mt-2 text-sm text-muted">
              <span>Started</span>
              <span>Est. Completion: {trackingData.estimatedCompletion}</span>
            </div>
          </div>

          <div className="metrics-grid">
            <div className="metric-card glass-card">
              <Map size={22} className="metric-icon blue" />
              <div className="metric-label">Current Zone</div>
              <div className="metric-value">{trackingData.location}</div>
            </div>
            <div className="metric-card glass-card">
              <Crosshair size={22} className="metric-icon green" />
              <div className="metric-label">Weeds Eliminated</div>
              <div className="metric-value">{trackingData.weedsRemoved.toLocaleString()}</div>
            </div>
            <div className="metric-card glass-card">
              <Battery size={22} className="metric-icon yellow" />
              <div className="metric-label">Rover Battery</div>
              <div className="metric-value">{trackingData.roverBattery}%</div>
            </div>
          </div>

          <div className="live-map-placeholder mt-4">
            <Navigation2 size={40} className="map-nav-icon" />
            <p className="font-semibold">Interactive Map Simulation</p>
            <p className="text-xs text-muted mt-1">Rover is currently sweeping Sector 4</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default TrackBooking;
