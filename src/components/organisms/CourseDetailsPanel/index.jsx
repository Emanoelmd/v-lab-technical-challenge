import React from 'react';
import PropTypes from 'prop-types';

import Button from '../../atoms/Button';

const CourseDetailsPanel = ({ 
  course, 
  instructorName, 
  selectedLesson, 
  canEdit, 
  onEdit, 
  onDelete,
  onClose // NOVA PROP: Essencial para fechar no mobile
}) => {
  if (!course) return null;

  const getYoutubeEmbedUrl = (url) => {
    if (!url) return null;
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? `https://www.youtube.com/embed/${match[2]}` : null;
  };

  const statusLabels = { published: 'Publicado', draft: 'Rascunho', archived: 'Arquivado' };
  
  const statusColors = {
    published: 'bg-green-500/20 text-green-300 rounded-sm',
    draft: 'bg-yellow-500/20 text-yellow-300 rounded-sm',
    archived: 'bg-gray-500/20 text-gray-300 rounded-sm'
  };

  const labelClass = "text-xs font-bold text-gray-400 uppercase tracking-wider block mb-1";

  // --- RESPONSIVIDADE: DRAWER FLUTUANTE ---
  // Se estiver no mobile e não tiver aula selecionada, a gente esconde o painel 
  // para mostrar a lista. Se tiver aula, o painel aparece por cima (fixed).
  
  // Classe base para o container
  const containerClasses = `
    /* MOBILE: Fixo, Overlay, desliza da direita */
    fixed inset-y-0 right-0 w-[90%] max-w-[400px] z-50 shadow-2xl 
    bg-[#3D4C4C] flex flex-col overflow-hidden 
    transition-transform duration-300 ease-in-out
    ${selectedLesson ? 'translate-x-0' : 'translate-x-full lg:translate-x-0'}

    /* DESKTOP: Estático, ocupa a coluna, sempre visível */
    lg:static lg:w-full lg:h-full lg:max-w-none lg:z-auto lg:shadow-none lg:border border-gray-700
  `;

  return (
    <>
      {/* 1. OVERLAY MOBILE (Só aparece se tiver aula selecionada) */}
      {selectedLesson && (
        <div 
          className="fixed inset-0 bg-black/60 z-40 lg:hidden backdrop-blur-xl animate-fade-in"
          onClick={onClose} 
        />
      )}

      {/* 2. PAINEL PRINCIPAL */}
      <div className={containerClasses}>
        
        {/* Botão Fechar (Mobile Only - ou Desktop se preferir) */}
        {selectedLesson && (
            <button 
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors z-10 p-2 bg-black/20 rounded-full lg:bg-transparent lg:p-0 lg:hidden"
            title="Fechar Painel"
            >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
            </button>
        )}

        <div className="flex-1 overflow-y-auto p-6 custom-scrollbar-dark">

          <div className="mb-6">
            <h3 className="text-xl font-bold text-white mb-6 border-b border-gray-600 pb-4 pr-8">
              Detalhes do Curso
            </h3>
            
            <div className="space-y-6">
              <div>
                <p className={labelClass}>Nome</p>
                <p className="text-lg font-bold text-white leading-tight">{course.name}</p>
              </div>

              <div>
                <p className={labelClass}>Descrição</p>
                <p className="text-sm text-[#ffffff] leading-relaxed mt-1 opacity-90">
                  {course.description || "Sem descrição."}
                </p>
              </div>
              
              <div>
                <p className={labelClass}>Criador do Curso</p>
                <div className="flex items-center gap-2 mt-1">
                  <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-xs font-bold text-green-300 border border-white/10">
                    {instructorName ? instructorName.charAt(0) : "?"}
                  </div>
                  <p className="text-sm font-medium text-white">{instructorName || "..."}</p>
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
            </div>
          </div>

          <div className="pt-6 border-t border-gray-600 mt-2">
            
            {selectedLesson ? (
              <div className="animate-fade-in-up">
                <div className="flex items-start mb-4">
                   <h4 className="text-lg font-bold text-white leading-tight flex-1 mr-2">
                    {selectedLesson.title}
                   </h4>
                   <span className={`px-2 py-0.5 text-[10px] font-bold uppercase rounded-full ${statusColors[selectedLesson.status] || 'bg-gray-700'}`}>
                     {statusLabels[selectedLesson.status]}
                   </span>
                </div>

                <div className="mb-6 bg-black rounded-xl overflow-hidden aspect-video shadow-lg ring-1 ring-white/10">
                    {getYoutubeEmbedUrl(selectedLesson.video_url) ? (
                      <iframe 
                        width="100%" height="100%" 
                        src={getYoutubeEmbedUrl(selectedLesson.video_url)} 
                        title="Video" frameBorder="0" allowFullScreen
                      ></iframe>
                    ) : (
                      <div className="flex flex-col items-center justify-center h-full text-white/30 text-xs">
                         <p>Vídeo indisponível</p>
                      </div>
                    )}
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                      <p className="text-sm font-bold text-white">Publicado em :</p>
                      <p className="text-sm font-bold text-white">
                        {new Date(selectedLesson.publish_date).toLocaleDateString()}
                      </p>
                  </div>

                  {canEdit && (
                      <div className="flex gap-3 mt-6">
                          <Button 
                            onClick={onEdit}
                            className="flex-1 bg-[#50E3C2] !text-[#3D4C4C] py-2.5 rounded-sm font-bold text-sm hover:bg-[#3dd1b0] transition-all shadow-lg shadow-green-900/20"
                          >
                            Editar Aula
                          </Button>
                          <Button 
                            onClick={onDelete}
                            className="px-4 py-2.5 !text-[#ffffff] rounded-sm font-bold text-sm bg-red-500 !hover:bg-red-500/50 transition-colors"
                          >
                            Excluir
                          </Button>
                      </div>
                  )}
                  
                  {!canEdit && selectedLesson && (
                      <p className="mt-6 text-xs text-center text-gray-500 italic">
                          Você não tem permissão para editar esta aula.
                      </p>
                  )}
 
                </div>
              </div>
            ) : (
              <div className="py-10 flex flex-col items-center justify-center text-gray-500">
                <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-3">
                   <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="opacity-50">
                      <polygon points="5 3 19 12 5 21 5 3"></polygon>
                   </svg>
                </div>
                <p className="text-sm font-medium text-center text-gray-400">
                  Selecione uma aula<br/>para visualizar
                </p>
              </div>
            )}

          </div>
        </div>
      </div>
    </>
  );
};

CourseDetailsPanel.propTypes = {
  course: PropTypes.object,
  instructorName: PropTypes.string,
  selectedLesson: PropTypes.object,
  canEdit: PropTypes.bool,
  onEdit: PropTypes.func,
  onDelete: PropTypes.func,
  onClose: PropTypes.func, // Não esqueça de validar a prop
};

export default CourseDetailsPanel;