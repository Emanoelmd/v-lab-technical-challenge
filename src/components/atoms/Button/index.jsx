import React from 'react';

const Button = ({ children, type = 'button', onClick, disabled, className = '' }) => {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`p-3 bg-[#52E88F] text-white font-bold rounded hover:brightness-95 transition-all disabled:opacity-70 hover:bg-[#42AD6E] cursor-pointer ${className}`}
    >
      {children}
    </button>
  );
};

export default Button;