import React from 'react';

const Label = ({ children, htmlFor }) => {
  return (
    <label 
      htmlFor={htmlFor} 
      className="block font-bold text-[#444B56] mb-2 text-base"
    >
      {children}
    </label>
  );
};

export default Label;