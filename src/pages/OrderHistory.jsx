import { Clock, CheckCircle, Clock3, AlertCircle, FileText } from 'lucide-react';
import './OrderHistory.css';

const MOCK_ORDERS = [
  { id: 'TNR-8924', date: '2026-04-15', location: 'Central Valley Farm', status: 'Completed', crop: 'Corn' },
  { id: 'TNR-9011', date: '2026-05-02', location: 'Northridge Estate', status: 'Completed', crop: 'Soybeans' },
  { id: 'TNR-9155', date: '2026-05-18', location: 'Westside Ag', status: 'Pending', crop: 'Wheat' },
  { id: 'TNR-9182', date: '2026-05-20', location: 'Valley Organic', status: 'In Progress', crop: 'Lettuce' },
];

const StatusBadge = ({ status }) => {
  let icon, className;
  switch (status) {
    case 'Completed':
      icon = <CheckCircle size={13} />;
      className = 'status-completed';
      break;
    case 'In Progress':
      icon = <Clock3 size={13} />;
      className = 'status-progress';
      break;
    default:
      icon = <AlertCircle size={13} />;
      className = 'status-pending';
  }

  return (
    <span className={`status-badge ${className}`}>
      {icon} {status}
    </span>
  );
};

const OrderHistory = () => {
  return (
    <div className="page-container animate-fade-in">
      <div className="mb-5 flex justify-between items-center">
        <div>
          <h1 className="mb-1">Order History</h1>
          <p className="text-muted">Review your past and upcoming rover deployments.</p>
        </div>
        <div className="header-icon-box">
          <FileText size={24} />
        </div>
      </div>

      <div className="table-container glass-card">
        <table className="orders-table">
          <thead>
            <tr>
              <th>Booking ID</th>
              <th>Date</th>
              <th>Location</th>
              <th>Crop</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {MOCK_ORDERS.map((order) => (
              <tr key={order.id}>
                <td className="font-mono text-neon">{order.id}</td>
                <td>{new Date(order.date).toLocaleDateString()}</td>
                <td>{order.location}</td>
                <td>{order.crop}</td>
                <td><StatusBadge status={order.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile cards */}
      <div className="orders-mobile-list">
        {MOCK_ORDERS.map((order) => (
          <div key={order.id} className="order-mobile-card glass-card">
            <div className="flex justify-between mb-2">
              <span className="font-mono text-neon font-bold">{order.id}</span>
              <StatusBadge status={order.status} />
            </div>
            <div className="text-sm mb-1"><strong>Date:</strong> {new Date(order.date).toLocaleDateString()}</div>
            <div className="text-sm mb-1"><strong>Location:</strong> {order.location}</div>
            <div className="text-sm"><strong>Crop:</strong> {order.crop}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OrderHistory;
