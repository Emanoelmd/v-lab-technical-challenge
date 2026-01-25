import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { authService } from '../../../services/apiLocal';
import Button from '../../atoms/Button';
import InstructorManager from '../../molecules/InstructorManager';
import DeleteConfirmationModal from '../DeleteConfirmationModal';

const CourseInfoPanel = ({ 
  course, 
  usersMap, 
  currentUserId, 
  onEdit, 
  onDelete, 
  onClose, 
  onUpdateCourse
}) => {
  
  const [instructorToDelete, setInstructorToDelete] = useState(null);
  const [isInstrModalOpen, setIsInstrModalOpen] = useState(false);
  const [isRemovingInstr, setIsRemovingInstr] = useState(false);

  const handleRequestRemoveInstructor = (instructorId) => {
    setInstructorToDelete(instructorId);
    setIsInstrModalOpen(true);
  };

  const handleConfirmRemoveInstructor = async () => {
    if (!instructorToDelete || !course) return;

    try {
      setIsRemovingInstr(true);
      const currentInstructors = course.instructors || [];
      const updatedInstructors = currentInstructors.filter(id => String(id) !== String(instructorToDelete));

      const updatedCourse = await authService.updateCourse(course.id, {
        ...course,
        instructors: updatedInstructors
      });

      onUpdateCourse(updatedCourse);
      setIsInstrModalOpen(false);
      setInstructorToDelete(null);

    } catch (error) {
      console.error("Erro ao remover instrutor", error);
      alert("Erro ao remover instrutor.");
    } finally {
      setIsRemovingInstr(false);
    }
  };
  
  if (!course) {
    return (
      <div className="hidden lg:flex bg-[#3D4C4C] h-full w-full rounded-sm shadow-2xl border border-gray-700 flex-col items-center justify-center text-gray-500 p-8 animate-fade-in">
        <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mb-4">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="opacity-50">
            <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
            <line x1="3" y1="9" x2="21" y2="9"></line>
            </svg>
        </div>
        <p className="text-center text-gray-400 font-medium">
          Selecione um curso na lista<br/>para ver os detalhes.
        </p>
      </div>
    );
  }

  const isCreator = String(course.creator_id) === String(currentUserId);
  const creatorName = usersMap[course.creator_id] || "Desconhecido";
  const labelClass = "text-xs font-bold text-gray-400 uppercase tracking-wider block mb-1";

  return (
    <>
      <div 
        className="fixed inset-0 bg-black/60 z-40 lg:hidden backdrop-blur-xl animate-fade-in"
        onClick={onClose} 
      />

      <div className={`
          fixed inset-y-0 right-0 w-[85%] max-w-[400px] z-50 shadow-2xl 
          bg-[#3D4C4C] flex flex-col overflow-hidden animate-slide-in-right
          
          lg:static lg:w-full lg:h-full lg:max-w-none lg:z-auto lg:shadow-none lg:animate-fade-in
          border-l border-gray-700
      `}>
        
        {/* Botão Fechar */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors z-10 p-2 bg-black/20 rounded-full lg:bg-transparent lg:p-0 lg:top-6 lg:right-6"
          title="Fechar Painel"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
        </button>

        <div className="flex-1 overflow-y-auto p-6 custom-scrollbar-dark">

          <div className="mb-6">
            <h3 className="text-xl font-bold text-white mb-6 border-b border-gray-600 pb-4 pr-8">
              Gerenciamento do Curso
            </h3>
            
            <div className="space-y-6">
              
              <div>
                <p className={labelClass}>Nome</p>
                <p className="text-lg font-bold text-white leading-tight">{course.name}</p>
              </div>

              <div>
                <p className={labelClass}>Descrição</p>
                <p className="text-sm text-[#ffffff] leading-relaxed mt-1 opacity-90 whitespace-pre-line">
                  {course.description || "Sem descrição."}
                </p>
              </div>
              
              <div>
                <p className={labelClass}>Criador do Curso</p>
                <div className="flex items-center gap-2 mt-1">
                  <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-xs font-bold text-green-300 border border-white/10">
                    {creatorName.charAt(0)}
                  </div>
                  <div className="flex flex-col">
                      <p className="text-sm font-medium text-white leading-none">{creatorName}</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 bg-black/20 p-3 rounded-lg border border-white/5">
                <div>
                  <p className="text-[10px] font-bold text-green-400 uppercase mb-1">Início</p>
                  <p className="text-sm font-bold text-gray-100">{new Date(course.start_date).toLocaleDateString()}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-green-400 uppercase mb-1">Fim</p>
                  <p className="text-sm font-bold text-gray-100">{new Date(course.end_date).toLocaleDateString()}</p>
                </div>
              </div>

               <div className="pt-2 border-t border-gray-600/50 mt-2">
                  <InstructorManager 
                      course={course}
                      usersMap={usersMap}
                      currentUserId={currentUserId}
                      isCreator={isCreator}
                      onUpdateCourse={onUpdateCourse}
                      onRemove={handleRequestRemoveInstructor} 
                  />
              </div>

            </div>
          </div>
        </div>

        {isCreator && (
            <div className="p-6 pt-0 mt-auto bg-gradient-to-t from-[#3D4C4C] to-transparent">
               <div className="flex gap-3">
                  <Button 
                      onClick={() => onEdit(course)} 
                      className="flex-1 bg-[#50E3C2] !text-[#3D4C4C] py-3 lg:py-2.5 rounded-sm font-bold text-sm hover:bg-[#3dd1b0] transition-all shadow-lg shadow-green-900/20"
                  >
                      Editar Dados
                  </Button>
                  <Button 
                      onClick={() => onDelete(course.id)} 
                      className="px-4 py-3 lg:py-2.5 !text-[#ffffff] rounded-sm font-bold text-sm bg-red-500 !hover:bg-red-500/50 transition-colors"
                  >
                      Excluir
                  </Button>
               </div>
            </div>
        )}

        <DeleteConfirmationModal 
          isOpen={isInstrModalOpen}
          onClose={() => setIsInstrModalOpen(false)}
          onConfirm={handleConfirmRemoveInstructor}
          isLoading={isRemovingInstr}
          itemName={`o instrutor ${usersMap?.[instructorToDelete] || 'selecionado'}`}
        />

      </div>
    </>
  );
};

CourseInfoPanel.propTypes = {
  course: PropTypes.object,
  usersMap: PropTypes.object,
  currentUserId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  onEdit: PropTypes.func,
  onDelete: PropTypes.func,
  onClose: PropTypes.func,
  onUpdateCourse: PropTypes.func,
};

export default CourseInfoPanel;