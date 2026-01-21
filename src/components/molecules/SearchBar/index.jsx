import React from 'react';

const SearchBar = ({ placeholder, onSearch }) => {
  return (
    <div className="w-full max-w-2xl">
      <input
        type="text"
        placeholder={placeholder}
        onChange={(e) => onSearch && onSearch(e.target.value)}
        className="w-full py-3 px-6 rounded-md bg-[#AAFAC8] placeholder-gray-500 text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#50E3C2] transition-all"
      />
    </div>
  );
};

export default SearchBar;