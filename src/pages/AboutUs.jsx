import { Target, Eye, Rocket } from 'lucide-react';
import './AboutUs.css';

const AboutUs = () => {
  return (
    <div className="page-container animate-fade-in">
      <div className="about-hero text-center mb-5">
        <h1 className="mb-2">About Terra Nova Robotics</h1>
        <p className="text-muted text-lg">Building the future of sustainable agriculture, one laser at a time.</p>
      </div>

      <div className="about-content">
        <div className="values-grid">
          <div className="value-card glass-card">
            <div className="value-icon mission">
              <Target size={28} />
            </div>
            <h2 className="mb-2">Our Mission</h2>
            <p className="text-muted">
              To build dependable robotic systems for real-world efficiency, enabling sustainable agriculture without compromising yield or harming the environment.
            </p>
          </div>

          <div className="value-card glass-card">
            <div className="value-icon vision">
              <Eye size={28} />
            </div>
            <h2 className="mb-2">Our Vision</h2>
            <p className="text-muted">
              Reliable, autonomous robots that enhance productivity and precision on every farm, fundamentally changing how we grow food for the future.
            </p>
          </div>
        </div>

        <div className="story-section glass-card mt-5">
          <div className="story-accent"></div>
          <div className="story-content">
            <div className="story-header">
              <Rocket size={20} className="text-neon" />
              <h3>Our Story</h3>
            </div>
            <p className="text-muted mb-3">
              Terra Nova Robotics was founded by a team of engineers and agronomists who saw a fundamental flaw in modern farming: the over-reliance on chemical herbicides and labor-intensive manual weeding. We knew there had to be a better way — one that protected the soil and the bottom line.
            </p>
            <p className="text-muted">
              After years of prototyping in the harshest field conditions, we developed our flagship autonomous rover. Using state-of-the-art AI vision and surgical laser precision, we are proving that technology can solve the most stubborn agricultural challenges — organically and efficiently.
            </p>
          </div>
        </div>

        <div className="timeline-section mt-5">
          <h3 className="text-center mb-4">Our Journey</h3>
          <div className="timeline">
            <div className="timeline-item">
              <div className="timeline-dot"></div>
              <div className="timeline-content glass-card">
                <span className="timeline-year">2023</span>
                <p className="text-sm text-muted">Research begins — identifying the gap between precision ag and affordability.</p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-dot"></div>
              <div className="timeline-content glass-card">
                <span className="timeline-year">2024</span>
                <p className="text-sm text-muted">First prototype rover deployed in controlled field trials with promising results.</p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-dot"></div>
              <div className="timeline-content glass-card">
                <span className="timeline-year">2025</span>
                <p className="text-sm text-muted">Laser weeding system achieves 95% accuracy in multi-crop environments.</p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-dot active"></div>
              <div className="timeline-content glass-card">
                <span className="timeline-year">2026</span>
                <p className="text-sm text-muted">Commercial launch — serving farms across multiple regions.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
