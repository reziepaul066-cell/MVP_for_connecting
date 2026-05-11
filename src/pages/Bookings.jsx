import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, MapPin, Ruler, Sprout, CheckCircle, ShieldAlert, ArrowRight } from 'lucide-react';
import Input from '../components/Input';
import Button from '../components/Button';
import './Bookings.css';

const Bookings = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    location: '',
    landSize: '',
    date: '',
    cropType: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [bookingId, setBookingId] = useState('');

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const generateBookingId = () => {
    const num = Math.floor(1000 + Math.random() * 9000);
    return `TNR-${num}`;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setBookingId(generateBookingId());
      setIsSuccess(true);
    }, 1500);
  };

  if (isSuccess) {
    return (
      <div className="page-container flex flex-col items-center justify-center animate-fade-in" style={{ minHeight: '60vh' }}>
        <div className="success-container">
          <div className="success-icon-ring">
            <CheckCircle size={64} />
          </div>
          <h2 className="mb-2 mt-4">Booking Confirmed!</h2>
          <div className="booking-id-display">
            <span className="booking-id-label">Your Booking ID</span>
            <span className="booking-id-value">{bookingId}</span>
          </div>
          <p className="text-muted text-center mb-5 max-w-md">
            Your request for a Terra Nova Rover has been received. Our team will contact you shortly to confirm deployment logistics.
          </p>
          <div className="flex gap-3 flex-wrap justify-center">
            <Button variant="glow" onClick={() => navigate('/track')}>
              Track Booking <ArrowRight size={16} />
            </Button>
            <Button variant="secondary" onClick={() => navigate('/')}>Return Home</Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container animate-fade-in">
      <div className="booking-header text-center mb-5">
        <span className="section-tag-sm">Fast Booking</span>
        <h1 className="mb-2">Schedule a Rover</h1>
        <p className="text-muted">Fill in the details below to deploy an autonomous weeding rover.</p>
      </div>

      <div className="booking-form-wrapper glass-card">
        <form className="booking-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <Input
              id="name"
              label="Full Name"
              placeholder="John Doe"
              required
              value={formData.name}
              onChange={handleChange}
            />
            <Input
              id="phone"
              type="tel"
              label="Phone Number"
              placeholder="+1 234 567 8900"
              required
              value={formData.phone}
              onChange={handleChange}
            />
          </div>

          <div className="form-row">
            <div className="input-with-icon">
              <MapPin className="input-icon" size={18} />
              <Input
                id="location"
                label="Location (Village/City)"
                placeholder="Central Valley"
                required
                value={formData.location}
                onChange={handleChange}
              />
            </div>
            <div className="input-with-icon">
              <Ruler className="input-icon" size={18} />
              <Input
                id="landSize"
                type="number"
                label="Land Size (Acres)"
                placeholder="50"
                min="1"
                required
                value={formData.landSize}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-row">
            <div className="input-with-icon">
              <Calendar className="input-icon" size={18} />
              <Input
                id="date"
                type="date"
                label="Preferred Date"
                required
                value={formData.date}
                onChange={handleChange}
              />
            </div>
            <div className="input-with-icon">
              <Sprout className="input-icon" size={18} />
              <Input
                id="cropType"
                label="Crop Type (Optional)"
                placeholder="e.g. Corn, Soybeans"
                value={formData.cropType}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-actions mt-4">
            <Button type="submit" variant="glow" size="lg" className="w-full" disabled={isSubmitting}>
              {isSubmitting ? 'Processing...' : 'Submit Booking Request'}
            </Button>
            <p className="secure-notice mt-3 text-center text-muted text-sm">
              <ShieldAlert size={14} className="inline mr-1" />
              Your data is secure and encrypted.
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Bookings;
