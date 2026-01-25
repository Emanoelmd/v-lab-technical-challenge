import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';
import { authService } from '../../services/apiLocal';
import TopBar from '../../components/organisms/TopBar';
import Pagination from '../../components/molecules/Pagination';
import LessonCard from '../../components/molecules/LessonCard';
import CourseInfoPanel from '../../components/organisms/CourseInfoPanel'; 
import CreateLessonModal from '../../components/organisms/CreateLessonModal';
import DeleteConfirmationModal from '../../components/organisms/DeleteConfirmationModal';

const ITEMS_PER_PAGE = 6;

const DashboardClass = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  
  const [course, setCourse] = useState(null);
  const [lessons, setLessons] = useState([]);
  const [usersMap, setUsersMap] = useState({});
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [selectedLesson, setSelectedLesson] = useState(null);
  
  const [searchTerm, setSearchTerm] = useState(''); 

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [lessonToEdit, setLessonToEdit] = useState(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  if (!user) {
     return null; 
  }
  
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [courseData, lessonsData, usersData] = await Promise.all([
          authService.getCourseById(id),
          authService.getLessonsByCourseId(id),
          authService.getAllUsers()
        ]);

        if (!courseData) throw new Error("Curso não encontrado");

        const userDictionary = {};
        usersData.forEach(u => userDictionary[u.id] = u.name);

        setCourse(courseData);
        setLessons(lessonsData);
        setUsersMap(userDictionary);

      } catch (error) {
        console.error("Erro ao carregar dados:", error);
        navigate('/dashboard');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id, navigate]);

  const handleSaveLesson = async (lessonData) => {
    try {
      setIsSaving(true);

      if (lessonToEdit) {
        const updatedLesson = await authService.updateLesson(lessonToEdit.id, {
           ...lessonToEdit,
           ...lessonData
        });

        setLessons(prev => prev.map(l => l.id === lessonToEdit.id ? updatedLesson : l));
        setSelectedLesson(updatedLesson);
        alert('Aula atualizada com sucesso!');

      } else {
        const newLessonPayload = {
          ...lessonData,
          course_id: parseInt(id),
          creator_id: user.id,
        };
        const createdLesson = await authService.createLesson(newLessonPayload);
        setLessons(prev => [...prev, createdLesson]);
        setSelectedLesson(createdLesson);
      }
      
      setIsModalOpen(false);
      setLessonToEdit(null);

    } catch (error) {
      console.error("Erro ao salvar:", error);
      alert("Erro ao salvar a aula.");
    } finally {
      setIsSaving(false);
    }
  };

  const handleOpenDeleteModal = () => {
    if (!selectedLesson) return;
    setIsDeleteModalOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (!selectedLesson) return;

    try {
      setIsSaving(true);
      await authService.deleteLesson(selectedLesson.id);
      setLessons((prev) => prev.filter((l) => l.id !== selectedLesson.id));
      setSelectedLesson(null);
      setIsDeleteModalOpen(false);
      alert("Aula excluída com sucesso!");

    } catch (error) {
      console.error("Erro ao excluir:", error);
      alert("Erro ao excluir a aula.");
    } finally {
      setIsSaving(false);
    }
  };

  const filteredLessons = lessons.filter(lesson => 
    lesson.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getPaginatedLessons = () => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredLessons.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  };

  const handleOpenEditModal = () => {
    setLessonToEdit(selectedLesson);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
      setIsModalOpen(false);
      setLessonToEdit(null);
  }

  const handleSearch = (term) => {
      setSearchTerm(term);
      setCurrentPage(1); 
  };

  if (loading) return <div className="p-10 flex justify-center text-[#3D4C4C]">Carregando...</div>;

  return (
    <div className="min-h-screen bg-[#F0FFF4] flex flex-col">

      <main className="flex-1 w-full mx-auto flex flex-col h-screen">
        <TopBar
          userName={user?.name}
          courseRole="Criador/Instrutor"
          searchPlaceholder="Pesquise o titulo da aula..."
          buttonLabel="+ Criar nova Aula"
          onButtonClick={() => setIsModalOpen(true)} 
          onSearch={handleSearch} 
        />

        <div className="px-8 pt-4">
            <button 
                onClick={() => navigate('/dashboard')} 
                className="flex items-center gap-2 text-sm text-gray-500 hover:text-[#50E3C2] transition-colors pt-4"
            >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M19 12H5M12 19l-7-7 7-7"/>
                </svg>
                <span className="font-bold">Voltar para Meus Cursos</span>
            </button>
        </div>

        <div className="flex flex-1 overflow-hidden">

          <div className="flex-1 p-8 overflow-y-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {getPaginatedLessons().map((lesson) => (
                <LessonCard
                  key={lesson.id}
                  title={lesson.title}
                  instructorName={usersMap[lesson.creator_id] || "Desconhecido"}
                  videoUrl={lesson.video_url}
                  onClick={() => setSelectedLesson(lesson)}
                />
              ))}
              
              {filteredLessons.length === 0 && (
                  <div className="col-span-full text-center text-gray-500 mt-10">
                      Nenhuma aula encontrada com "{searchTerm}".
                  </div>
              )}
            </div>
            
            {filteredLessons.length > 0 && (
                <Pagination
                totalItems={filteredLessons.length}
                itemsPerPage={ITEMS_PER_PAGE}
                currentPage={currentPage}
                onPageChange={setCurrentPage}
                />
            )}
          </div>

          <aside className="w-1/3 p-8">
              <CourseInfoPanel
                course={course}
                usersMap={usersMap}
                currentUserId={user?.id}
                onEdit={() => console.log("Editar curso")} 
                onDelete={() => console.log("Deletar curso")} 
                onClose={() => console.log("Fechar painel")}
                onUpdateCourse={(updatedCourse) => setCourse(updatedCourse)}
              />
          </aside>

        </div>
      </main>
      
      <CreateLessonModal 
        isOpen={isModalOpen} 
        onClose={handleCloseModal}
        onSave={handleSaveLesson}
        isLoading={isSaving}
        initialData={lessonToEdit}
      />
      <DeleteConfirmationModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleConfirmDelete}
        isLoading={isSaving}
        itemName={selectedLesson?.title}
      />
    </div>
  );
};

export default DashboardClass;