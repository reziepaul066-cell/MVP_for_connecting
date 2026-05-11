import './Input.css';

const Input = ({ label, id, error, type = 'text', ...props }) => {
  return (
    <div className="input-group">
      {label && <label htmlFor={id} className="input-label">{label}</label>}
      {type === 'textarea' ? (
        <textarea 
          id={id} 
          className={`input-field ${error ? 'error' : ''}`} 
          {...props} 
        />
      ) : (
        <input 
          id={id} 
          type={type} 
          className={`input-field ${error ? 'error' : ''}`} 
          {...props} 
        />
      )}
      {error && <span className="input-error">{error}</span>}
    </div>
  );
};

export default Input;
