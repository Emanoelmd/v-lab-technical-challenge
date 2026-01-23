import React from 'react';
import Input from '../../atoms/Input';
import { Search } from 'lucide-react';

const SearchBar = ({ placeholder, onSearch }) => {
  return (
    <div className="w-full max-w-2xl relative">
      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
        <Search size={20} />
      </span>
      <Input
        type="text"
        placeholder={placeholder}
        onChange={(e) => onSearch && onSearch(e.target.value)}
        className="w-full py-3 pl-10 rounded-md bg-[#F0FFF4] placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-400 transition-all"
      />
    </div>
  );
};

export default SearchBar;