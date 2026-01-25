import React from 'react';
import PropTypes from 'prop-types';
import Button from '../../atoms/Button';

const LessonCard = ({ title, instructorName, onClick, videoUrl }) => {

  const getYoutubeThumbnail = (url) => {
    if (!url) return null;
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? `https://img.youtube.com/vi/${match[2]}/mqdefault.jpg` : null;
  };

  const thumbnailUrl = getYoutubeThumbnail(videoUrl);

  return (
    <div
      onClick={onClick}
      className="bg-[#3D4C4C] p-4 rounded-sm cursor-pointer flex flex-col h-full relative group "
    >
      <div className="w-full aspect-video bg-[#52E88F] rounded mb-4 flex items-center justify-center overflow-hidden relative">

        {thumbnailUrl ? (
          <img 
            src={thumbnailUrl} 
            alt={title} 
            className="absolute inset-0 w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity duration-300"
          />
        ) : (
           <div className="absolute inset-0 bg-[#52E88F]"></div>
        )}

        <div className="relative z-10 w-12 h-12 rounded-full bg-[#52E88F] flex items-center justify-center group-hover:bg-[#3D4C4C]/50 transition-colors backdrop-blur-sm group-hover:scale-110 duration-200">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg" className="ml-1">
            <path d="M5 3L19 12L5 21V3Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>

      <div className="flex flex-col flex-1">
        <h4
          className="font-bold text-white text-sm mb-2 line-clamp-2 leading-tight"
          title={title}
        >
          {title}
        </h4>

        <p className="text-xs text-white mb-4 font-bold">
          Instrutor : <span className="font-medium text-white">{instructorName || 'Desconhecido'}</span>
        </p>

        <div className="mt-auto flex justify-end pt-2 border-t border-gray-600/50">
          <Button className="py-2 px-4 text-sm !text-[#3D4C4C] flex items-center gap-1 cursor-pointer font-bold transition-colors ">
            Mais detalhes
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Button>
        </div>
      </div>
    </div>
  );
};

LessonCard.propTypes = {
  title: PropTypes.string.isRequired,
  instructorName: PropTypes.string,
  onClick: PropTypes.func,
  videoUrl: PropTypes.string,
};

export default LessonCard;