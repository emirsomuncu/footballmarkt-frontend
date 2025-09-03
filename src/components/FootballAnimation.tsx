import React from 'react';
import './FootballAnimation.css';

const FootballAnimation: React.FC = () => {
  return (
    <div className="football-background">
      <div className="football-field-image">
        {/* Futbol sahası arka planı */}
        <div className="field-overlay"></div>
      </div>
    </div>
  );
};

export default FootballAnimation;
