import React from 'react';
import PropTypes from 'prop-types';

const Input = ({ type = 'text', id, placeholder, value, onChange, required, className, ...props }) => {
  return (
    <input
      id={id}
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      required={required}
      {...props}
      className={`w-full p-3 text-sm bg-[#E9FCEE] border border-[#333] rounded focus:outline-none focus:ring-1 focus:ring-[#50E3C2] placeholder-gray-400 ${className}`}
    />
  );
};

Input.propTypes = {
  className: PropTypes.string,
};

export default Input;