import { Eye, FlaskConical, Droplets } from 'lucide-react';
import './OtherServices.css';

const OtherServices = () => {
  const services = [
    {
      title: "Crop Monitoring (AI Vision)",
      description: "Real-time crop health analysis using multispectral imaging and advanced AI models to detect disease before it spreads.",
      icon: <Eye size={36} />,
      status: "Coming Q3 2026",
      color: "blue"
    },
    {
      title: "Soil Analysis",
      description: "On-the-go soil sampling and nutrient mapping. Get precise fertilization recommendations based on hyper-local data.",
      icon: <FlaskConical size={36} />,
      status: "In Development",
      color: "yellow"
    },
    {
      title: "Autonomous Spraying",
      description: "Targeted, micro-dose application of necessary treatments. Minimizes chemical use by 90% while maximizing effectiveness.",
      icon: <Droplets size={36} />,
      status: "Concept Phase",
      color: "green"
    }
  ];

  return (
    <div className="page-container animate-fade-in">
      <div className="text-center mb-5 services-header">
        <h1 className="mb-2">Future Capabilities</h1>
        <p className="text-muted">
          Terra Nova is continuously pushing the boundaries of agricultural technology. Here's what's next.
        </p>
      </div>

      <div className="services-grid">
        {services.map((service, index) => (
          <div key={index} className={`service-card glass-card color-${service.color}`}>
            <div className={`service-icon-box ${service.color}`}>
              {service.icon}
            </div>
            <h3 className="mb-2">{service.title}</h3>
            <p className="text-muted text-sm mb-4">{service.description}</p>
            <div className="service-status">
              {service.status}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OtherServices;
