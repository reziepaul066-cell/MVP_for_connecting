import { useNavigate } from 'react-router-dom';
import { ShieldAlert, Crosshair, Cpu, ArrowRight, Play, CheckCircle, Clock, Leaf, Zap, BarChart3, Users } from 'lucide-react';
import { useInView } from '../hooks/useInView';
import Button from '../components/Button';
import './Home.css';

/* Reusable scroll-reveal wrapper */
const Section = ({ children, className = '', id }) => {
  const [ref, isInView] = useInView({ threshold: 0.1 });
  return (
    <section ref={ref} id={id} className={`${className} ${isInView ? 'visible' : ''}`}>
      {children}
    </section>
  );
};

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-background">
          <div className="hero-grid-overlay"></div>
          <div className="hero-gradient-overlay"></div>
          <img src="/hero-bg.png" alt="Autonomous Laser Weeding Rover" className="hero-image" />
        </div>
        <div className="hero-content">

          <img src="/TNRlogo.png" alt="Terra Nova Robotics Logo" className="hero-logo animate-fade-in" />
          <h1 className="brand-title animate-fade-in animate-delay-1">
            Terra Nova<br />Robotics
          </h1>
          <p className="tagline animate-fade-in animate-delay-2">
            Precision Weeding. Zero Chemicals. Fully Autonomous.
          </p>
          <div className="hero-actions animate-fade-in animate-delay-3">
            <Button variant="glow" size="lg" onClick={() => navigate('/bookings')}>
              Book Now <ArrowRight size={18} />
            </Button>
            <Button variant="secondary" size="lg" onClick={() => document.getElementById('demo')?.scrollIntoView({ behavior: 'smooth' })}>
              <Play size={18} /> Watch Demo
            </Button>
          </div>
          <div className="hero-trust animate-fade-in animate-delay-4">
            <span className="trust-item"><CheckCircle size={14} /> No chemicals</span>
            <span className="trust-item"><CheckCircle size={14} /> Zero crop damage</span>
            <span className="trust-item"><CheckCircle size={14} /> 95% weed accuracy</span>
          </div>
        </div>
        <div className="hero-scroll-indicator">
          <div className="scroll-line"></div>
        </div>
      </section>

      {/* Stats Bar */}
      <Section className="stats-section reveal">
        <div className="stats-bar">
          <div className="stat-item">
            <span className="stat-number">500+</span>
            <span className="stat-label">Acres Served</span>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item">
            <span className="stat-number">2.1M</span>
            <span className="stat-label">Weeds Eliminated</span>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item">
            <span className="stat-number">98%</span>
            <span className="stat-label">Client Satisfaction</span>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item">
            <span className="stat-number">0</span>
            <span className="stat-label">Chemicals Used</span>
          </div>
        </div>
      </Section>

      {/* Problem Section */}
      <Section className="problem-section py-section reveal">
        <div className="content-wrapper">
          <div className="section-header text-center">
            <span className="section-tag">The Problem</span>
            <h2 className="section-title">The Challenge in Modern Agriculture</h2>
            <p className="section-subtitle">Traditional methods are failing our farms and our planet.</p>
          </div>
          <div className="problem-grid stagger-children visible">
            <div className="problem-card glass-card">
              <div className="card-icon danger">
                <ShieldAlert size={28} />
              </div>
              <h3>Chemical Dependency</h3>
              <p className="text-muted mt-2">Traditional chemical spraying harms the environment, degrades soil quality, and leaves toxic residues on crops.</p>
            </div>
            <div className="problem-card glass-card">
              <div className="card-icon warning">
                <Clock size={28} />
              </div>
              <h3>Labor Shortages</h3>
              <p className="text-muted mt-2">Manual weeding is labor-intensive, slow, and increasingly unviable for large-scale farming operations.</p>
            </div>
            <div className="problem-card glass-card">
              <div className="card-icon info">
                <BarChart3 size={28} />
              </div>
              <h3>Rising Costs</h3>
              <p className="text-muted mt-2">Herbicide costs and labor wages are skyrocketing, squeezing margins for farmers worldwide.</p>
            </div>
          </div>
        </div>
      </Section>

      {/* Solution Section */}
      <Section className="solution-section py-section reveal">
        <div className="content-wrapper">
          <div className="section-header text-center mb-5">
            <span className="section-tag">The Solution</span>
            <h2 className="section-title">Meet the Rover</h2>
            <p className="section-subtitle">Next-generation robotics meets precision agriculture.</p>
          </div>
          <div className="features-grid stagger-children visible">
            <div className="feature-card glass-card">
              <Crosshair size={32} className="feature-icon" />
              <h4>Laser-Based Removal</h4>
              <p className="text-sm text-muted mt-1">High-powered lasers target and eliminate weeds at the root — no physical contact, no chemicals.</p>
            </div>
            <div className="feature-card glass-card">
              <Leaf size={32} className="feature-icon" />
              <h4>Zero Crop Disturbance</h4>
              <p className="text-sm text-muted mt-1">Surgical AI precision ensures your valuable crops remain entirely untouched.</p>
            </div>
            <div className="feature-card glass-card">
              <Cpu size={32} className="feature-icon" />
              <h4>Fully Autonomous</h4>
              <p className="text-sm text-muted mt-1">Deploy and monitor remotely. The rover navigates and operates independently, 24/7.</p>
            </div>
          </div>
        </div>
      </Section>

      {/* How It Works */}
      <Section className="how-section py-section reveal">
        <div className="content-wrapper">
          <div className="section-header text-center mb-5">
            <span className="section-tag">Simple Process</span>
            <h2 className="section-title">How It Works</h2>
          </div>
          <div className="steps-container">
            <div className="step-card">
              <div className="step-number">01</div>
              <h4>Book Service</h4>
              <p className="text-sm text-muted">Schedule a deployment through our fast booking system.</p>
            </div>
            <div className="step-connector">
              <div className="connector-line"></div>
              <ArrowRight size={16} className="connector-arrow" />
            </div>
            <div className="step-card">
              <div className="step-number">02</div>
              <h4>Rover Deployed</h4>
              <p className="text-sm text-muted">Our team delivers and initializes the rover at your farm.</p>
            </div>
            <div className="step-connector">
              <div className="connector-line"></div>
              <ArrowRight size={16} className="connector-arrow" />
            </div>
            <div className="step-card">
              <div className="step-number">03</div>
              <h4>Precision Weeding</h4>
              <p className="text-sm text-muted">Your field is autonomously cleared with laser precision.</p>
            </div>
          </div>
        </div>
      </Section>

      {/* Demo Section */}
      <Section id="demo" className="demo-section py-section reveal">
        <div className="content-wrapper text-center">
          <div className="section-header">
            <span className="section-tag">Proof</span>
            <h2 className="section-title mb-4">See It In Action</h2>
          </div>
          <div className="video-placeholder glass-card">
            <div className="play-button">
              <Play size={40} fill="currentColor" />
            </div>
            <p className="text-lg font-semibold">Real Demo Footage Coming Soon</p>
            <p className="text-sm text-muted">Field trials in progress — Q3 2026</p>
          </div>
        </div>
      </Section>

      {/* Final CTA */}
      <Section className="cta-section py-section text-center reveal">
        <div className="content-wrapper">
          <div className="cta-glow-bg"></div>
          <h2 className="cta-title">Ready to transform<br />your farm?</h2>
          <p className="text-muted mb-4 text-lg">Join the next agricultural revolution. Zero chemicals. Maximum yield.</p>
          <div className="flex justify-center gap-3 flex-wrap">
            <Button variant="glow" size="lg" onClick={() => navigate('/bookings')}>
              Book Your Service Now <ArrowRight size={18} />
            </Button>
            <Button variant="secondary" size="lg" onClick={() => navigate('/contact')}>
              Contact Sales
            </Button>
          </div>
        </div>
      </Section>
    </div>
  );
};

export default Home;
