import React from 'react';

const Input = ({ type = 'text', id, placeholder, value, onChange, required, className }) => {
  return (
    <input
      id={id}
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      required={required}
      className={`w-full p-3 text-sm bg-[#E9FCEE] border border-[#333] rounded focus:outline-none focus:ring-1 focus:ring-[#50E3C2] placeholder-gray-400 ${className}`}
    />
  );
};

export default Input;