import React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../atoms/Button';

const CourseCard = ({ course, currentUserId, onSelect, isSelected }) => {
  const navigate = useNavigate();
  const isCreator = String(course.creator_id) === String(currentUserId);

  return (
    <div 
        onClick={onSelect} 
        className={`
            p-6 rounded-sm  flex flex-col justify-between h-full cursor-pointer transition-all duration-200 group
            ${isSelected ? 'bg-[#3D4C4C] border-2 border-[#50E3C2] scale-[1.02]' : 'bg-[#3D4C4C] border-gray-600 hover:border-[#50E3C2]'}
        `}
    >
      <div>
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-bold text-white line-clamp-1  transition-colors" title={course.name}>
            {course.name}
          </h3>

          <span className={`text-[10px] px-2 py-1 rounded-sm font-bold uppercase ${isCreator ? 'bg-[#ff5c00]' : 'bg-[#0072b1]'} text-white`}>
            {isCreator ? 'Criador' : 'Instrutor'}
          </span>
        </div>

        <p className="text-[#ffffff] text-sm line-clamp-2 min-h-[40px]">
            {course.description || "Sem descrição."}
        </p>
        
        <div className='flex gap-3 pb-3'>
          <p className="text-xs text-[#ffffff]">Início: <span className="text-white">{new Date(course.start_date).toLocaleDateString()}</span></p>
          <p className="text-xs text-[#ffffff]">Fim: <span className="text-white">{new Date(course.end_date).toLocaleDateString()}</span></p>
        </div>
      </div>

      <div className="pt-4 flex gap-2 justify-end border-t border-gray-600/50">
        
        <Button
          onClick={(e) => {
            e.stopPropagation();
            navigate(`/course/${course.id}`);
          }}
          className="py-2 px-4 text-sm !text-[#3D4C4C] flex items-center gap-1 cursor-pointer font-bold transition-colors"
        >
          Acessar Aulas
        </Button>
        <Button
          onClick={(e) => {
            e.stopPropagation();
            onSelect();
          }}
          className="py-2 px-4 text-sm !text-[#3D4C4C] flex items-center gap-1 cursor-pointer font-bold transition-colors"
        >
          Detalhes
                     <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
        </Button>



      </div>
    </div>
  );
};

export default CourseCard;