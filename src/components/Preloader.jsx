import React, { useEffect, useState } from 'react';

const Preloader = () => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <div className={`preloader`}>
      <div className="preloader-logo">
        <span>A U R A</span>
      </div>
      <div className="preloader-line-container">
        <div className="preloader-line"></div>
      </div>
    </div>
  );
};

export default Preloader;
