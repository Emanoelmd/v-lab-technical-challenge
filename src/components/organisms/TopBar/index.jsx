import React from 'react';
import SearchBar from '../../molecules/SearchBar';
import Button from '../../atoms/Button';

const TopBar = ({ 
  userName,
  courseRole,
  searchPlaceholder = "Pesquise...",
  buttonLabel,
  onButtonClick,
  onSearch
}) => {
  return (

    <div className="flex flex-col md:flex-row justify-between items-center gap-6 bg-[#E9FCEE] p-6 shadow border border-gray-100">
      
      <div className="flex items-center gap-4 min-w-fit">
        <div className="w-14 h-14 rounded-full bg-white border-2 border-white shadow-sm"></div> 
        
        <div className="flex flex-col">
          <span className="font-bold text-[#2C3E50] text-xl leading-tight">
            Olá, {userName}.
          </span>
          {courseRole && (
            <span className="text-sm text-gray-600 font-medium">
              {courseRole}
            </span>
          )}
        </div>
      </div>

      <div className="flex-1 w-full flex justify-center px-8">
        <div className="w-full max-w-3xl">
          <SearchBar 
            placeholder={searchPlaceholder} 
            onSearch={onSearch}
          />
        </div>
      </div>

      <div className="min-w-fit">
        <Button 
          onClick={onButtonClick}
          className="px-6 py-3 text-sm font-bold bg-[#50E3C2] text-white "
        >
          {buttonLabel}
        </Button>
      </div>

    </div>
  );
};

export default TopBar;