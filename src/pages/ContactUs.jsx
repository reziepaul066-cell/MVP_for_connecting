import { useState } from 'react';
import { Phone, Mail, MessageCircle, MapPin, Send, CheckCircle } from 'lucide-react';
import Input from '../components/Input';
import Button from '../components/Button';
import './ContactUs.css';

const ContactUs = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <div className="page-container animate-fade-in">
      <div className="text-center mb-5 contact-header">
        <h1 className="mb-2">Get in Touch</h1>
        <p className="text-muted">Have questions about our rovers or want to discuss a custom deployment? We're here to help.</p>
      </div>

      <div className="contact-grid">
        {/* Contact Info */}
        <div className="contact-info glass-card">
          <h2 className="mb-4">Contact Information</h2>

          <div className="contact-items">
            <div className="contact-item">
              <div className="contact-icon-box">
                <Phone size={20} />
              </div>
              <div>
                <div className="text-sm text-muted">Phone</div>
                <div className="font-bold">+1 (555) 019-8372</div>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon-box">
                <Mail size={20} />
              </div>
              <div>
                <div className="text-sm text-muted">Email</div>
                <div className="font-bold">hello@terranova.robotics</div>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon-box">
                <MapPin size={20} />
              </div>
              <div>
                <div className="text-sm text-muted">Headquarters</div>
                <div className="font-bold">San Jose, California</div>
              </div>
            </div>
          </div>

          <div className="whatsapp-section">
            <p className="text-sm text-muted mb-3">Prefer instant messaging?</p>
            <a
              href="https://wa.me/15550198372"
              target="_blank"
              rel="noopener noreferrer"
              className="whatsapp-btn"
            >
              <MessageCircle size={18} /> Chat on WhatsApp
            </a>
          </div>
        </div>

        {/* Contact Form */}
        <div className="contact-form-card glass-card">
          <h2 className="mb-4">Send a Message</h2>
          {submitted ? (
            <div className="form-success">
              <CheckCircle size={48} />
              <p className="font-semibold mt-2">Message Sent!</p>
              <p className="text-sm text-muted">We'll get back to you within 24 hours.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <Input id="contact-name" label="Your Name" placeholder="Jane Doe" required />
              <Input id="contact-email" type="email" label="Email Address" placeholder="jane@example.com" required />
              <Input id="contact-message" type="textarea" label="Message" placeholder="How can we help you?" required />
              <Button type="submit" variant="glow" size="lg" className="w-full mt-2">
                <Send size={16} /> Send Message
              </Button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
