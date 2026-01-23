import React from 'react';
import PropTypes from 'prop-types';

const LessonCard = ({ 
  title, 
  instructorName, 
  onClick 
}) => {

  return (
    <div 
      onClick={onClick}
      className="bg-[#3D4C4C] p-4 rounded-sm cursor-pointer flex flex-col h-full relative group"
    >

      <div className="w-full aspect-video bg-[#52E88F] rounded mb-4 flex items-center justify-center overflow-hidden">
        
        <div className="w-12 h-12 rounded-full bg-white/30 flex items-center  justify-center group-hover:bg-white/70 transition-colors">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg" className="ml-1">
            <path d="M5 3L19 12L5 21V3Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
        </div>
      </div>

      <div className="flex flex-col flex-1">
        <h4 
          className="font-bold text-[#ffffff] text-sm mb-2 line-clamp-2 leading-tight" 
          title={title}
        >
          {title}
        </h4>
        
        <p className="text-xs text-[#ffffff] mb-4">
          Instrutor: <span className="font-medium text-[#ffffff]0">{instructorName || 'Desconhecido'}</span>
        </p>

        <div className="mt-auto flex justify-end pt-2">
          <button className="text-xs font-bold text-[#ffffff] flex items-center gap-1 hover:underline">
            mais detalhes 
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default LessonCard;