import React, { useEffect } from 'react';
import LoginForm from './LoginForm';
import RegisterForm from './RegisterForm';
import './Modal.css';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  type: 'login' | 'register';
  onSwitchType: (type: 'login' | 'register') => void;
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, type, onSwitchType }) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div className="modal-backdrop" onClick={handleBackdropClick}>
      <div className="modal-container">
        <div className="modal-header">
          <h2 className="modal-title">
            {type === 'login' ? 'Login' : 'Register'}
          </h2>
          <button className="modal-close" onClick={onClose}>
            ×
          </button>
        </div>

        <div className="modal-tabs">
          <button 
            className={`modal-tab ${type === 'login' ? 'active' : ''}`}
            onClick={() => onSwitchType('login')}
          >
            Login
          </button>
          <button 
            className={`modal-tab ${type === 'register' ? 'active' : ''}`}
            onClick={() => onSwitchType('register')}
          >
            Register
          </button>
        </div>

        <div className="modal-content">
          {type === 'login' ? (
            <LoginForm onSuccess={onClose} />
          ) : (
            <RegisterForm onSuccess={onClose} onSwitchToLogin={() => onSwitchType('login')} />
          )}
        </div>
      </div>
    </div>
  );
};

export default Modal;
