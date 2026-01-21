import React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../atoms/Button';

const CourseCard = ({ course, currentUserId }) => {
  const navigate = useNavigate();
  
  const isCreator = String(course.creator_id) === String(currentUserId);

  return (
    <div className="bg-[#E9FCEE] p-6 rounded-lg shadow border border-gray-100 flex flex-col justify-between h-full">
      <div>
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-bold text-[#444B56]">{course.name}</h3>
          
          <span className={`text-xs px-2 py-1 rounded-sm font-bold ${
            isCreator ? 'bg-[#52E88F] text-[#444B56]' : 'bg-[#52E88F] text-[#444B56]'
          }`}>
            {isCreator ? 'Criador' : 'Instrutor'}
          </span>
        </div>
        
        <p className="text-[#444B56] text-sm mb-4 line-clamp-2">{course.description}</p>
        <p className="text-xs text-[#444B56]">Início: {new Date(course.start_date).toLocaleDateString()}</p>
      </div>

      <div className="mt-6 flex gap-2">
        <Button 
          onClick={() => navigate(`/course/${course.id}`)}
          className="flex-1 py-2 text-sm"
        >
          Acessar Aulas
        </Button>

        {isCreator && (
          <Button 
            className="px-4 py-2  border text-[#444B56] hover:bg-gray-50 text-sm"
          >
            Editar
          </Button>
        )}
      </div>
    </div>
  );
};

export default CourseCard;