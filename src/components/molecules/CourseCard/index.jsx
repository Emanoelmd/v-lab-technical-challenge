import React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../atoms/Button';

const CourseCard = ({ course, currentUserId, onEdit }) => {
  const navigate = useNavigate();

  const isCreator = String(course.creator_id) === String(currentUserId);

  return (
    <div className="bg-[#3D4C4C] p-6 rounded-lg shadow border border-gray-100 flex flex-col justify-between h-full">
      <div>
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-bold text-[#ffffff]">{course.name}</h3>

          <span className={`text-xs px-2 py-1 rounded-sm font-bold  ${isCreator ? 'bg-[#ff5c00]' : 'bg-[#0072b1]'}`}>
            {isCreator ? 'Criador' : 'Instrutor'}
          </span>
        </div>

        <p className="text-[#ffffff] text-sm mb-4 line-clamp-2">{course.description}</p>
        <div className='flex gap-3'>
          <p className="text-xs text-[#ffffff]">Início: {new Date(course.start_date).toLocaleDateString()}</p>
          <p className="text-xs text-[#ffffff]">Fim: {new Date(course.end_date).toLocaleDateString()}</p>
        </div>
        
      </div>

      <div className="mt-6 flex gap-2 flex justify-end">
        <Button
          onClick={() => navigate(`/course/${course.id}`)}
          className=" py-2 text-sm !text-[#3D4C4C]"
        >
          Acessar Aulas
        </Button>

        {isCreator && (
          <Button
            onClick={() => onEdit && onEdit(course)}
            className="px-4 py-2 text-sm !text-[#3D4C4C]"
          >
            Editar
          </Button>
        )}
      </div>
    </div>
  );
};

export default CourseCard;