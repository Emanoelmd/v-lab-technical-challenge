import React from 'react';

const TextArea = ({ id, placeholder, value, onChange, required, maxLength }) => {
  return (
    <textarea
      id={id}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      required={required}
      maxLength={maxLength}
      rows="4"
      className="w-full p-3 text-sm bg-[#E9FCEE] border border-[#333] rounded focus:outline-none focus:ring-1 focus:ring-[#50E3C2] placeholder-gray-400 resize-none"
    />
  );
};

export default TextArea;