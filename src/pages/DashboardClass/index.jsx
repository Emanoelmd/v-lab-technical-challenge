import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';
import { authService } from '../../services/apiLocal';

import Sidebar from '../../components/organisms/Sidebar';
import TopBar from '../../components/organisms/TopBar';
import Pagination from '../../components/molecules/Pagination';
import LessonCard from '../../components/molecules/LessonCard';

const ITEMS_PER_PAGE = 6;

const DashboardClass = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [course, setCourse] = useState(null);
  const [lessons, setLessons] = useState([]);
  const [usersMap, setUsersMap] = useState({}); // Mapa para traduzir ID -> Nome
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);

        // 1. Buscamos tudo em paralelo para ser mais rápido
        const [courseData, lessonsData, usersData] = await Promise.all([
          authService.getCourseById(id),
          authService.getLessonsByCourseId(id),
          authService.getAllUsers()
        ]);

        if (!courseData) throw new Error("Curso não encontrado");

        // 2. Criamos um "Dicionário" de usuários para acesso rápido
        // Ex: { "1": "João", "2": "Maria" }
        const userDictionary = {};
        usersData.forEach(u => userDictionary[u.id] = u.name);
        
        setCourse(courseData);
        setLessons(lessonsData);
        setUsersMap(userDictionary);

      } catch (error) {
        console.error("Erro ao carregar dados:", error);
        alert("Erro ao carregar o curso. Você será redirecionado.");
        navigate('/dashboard');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id, navigate]);

  const getPaginatedLessons = () => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return lessons.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  };

  if (loading) return <div className="p-10 flex justify-center text-[#3D4C4C]">Carregando dados da turma...</div>;

  return (
    <div className="min-h-screen bg-[#F0FFF4] flex">
      <Sidebar />

      <main className="flex-1 ml-64 flex flex-col h-screen">
        
        <TopBar 
          userName={user?.name}
          courseRole="Criador/Instrutor"
          searchPlaceholder="Pesquise o titulo da aula..."
          buttonLabel="Criar nova aula"
          onButtonClick={() => alert('Abrir modal de Criar Aula')}
          onSearch={(term) => {
            // Lógica simples de filtro local (opcional)
            // Se quiser filtrar na API seria uma nova chamada
            console.log('Buscar aula:', term);
          }}
        />

        <div className="flex flex-1 overflow-hidden">
          
          {/* LISTA DE AULAS */}
          <div className="flex-1 p-8 overflow-y-auto">
            {lessons.length > 0 ? (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                  {getPaginatedLessons().map((lesson) => (
                    <LessonCard 
                      key={lesson.id}
                      title={lesson.title}
                      // Aqui usamos o mapa para pegar o nome pelo ID
                      instructorName={usersMap[lesson.creator_id] || "Desconhecido"}
                      status={lesson.status} // Passando o status que vem do JSON
                      onClick={() => console.log('Clicou na aula', lesson.id)}
                    />
                  ))}
                </div>

                <Pagination 
                   totalItems={lessons.length}
                   itemsPerPage={ITEMS_PER_PAGE}
                   currentPage={currentPage}
                   onPageChange={setCurrentPage}
                />
              </>
            ) : (
              <div className="text-center text-gray-500 mt-10">
                <p>Nenhuma aula encontrada para este curso.</p>
                <p className="text-sm">Clique em "Criar nova aula" para começar.</p>
              </div>
            )}
          </div>

          {/* PAINEL LATERAL */}
          <aside className="w-1/3 bg-[#E9FCEE] border-l border-green-100 p-8 overflow-y-auto shadow-inner">
            <h3 className="text-xl font-bold text-[#3D4C4C] mb-6">Detalhes do Curso</h3>
            
            <div className="space-y-6">
              <div>
                <label className="text-xs font-bold text-gray-500 uppercase">Nome</label>
                <p className="text-lg font-bold text-[#3D4C4C]">{course.name}</p>
              </div>

              <div>
                <label className="text-xs font-bold text-gray-500 uppercase">Descrição</label>
                <p className="text-sm text-gray-700 leading-relaxed mt-1">
                  {course.description || "Sem descrição."}
                </p>
              </div>
              
              {/* Exibe o nome do Dono do Curso também */}
              <div>
                <label className="text-xs font-bold text-gray-500 uppercase">Responsável</label>
                <p className="text-sm font-medium text-[#3D4C4C]">
                    {usersMap[course.creator_id] || "..."}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-gray-500 uppercase">Início</label>
                  <p className="text-sm font-medium text-[#3D4C4C]">
                    {new Date(course.start_date).toLocaleDateString()}
                  </p>
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-500 uppercase">Fim</label>
                  <p className="text-sm font-medium text-[#3D4C4C]">
                    {new Date(course.end_date).toLocaleDateString()}
                  </p>
                </div>
              </div>

              <div className="pt-8 border-t border-green-200 mt-8">
                <p className="text-xs text-center text-gray-400 italic">
                  Selecione uma aula para ver os detalhes.
                </p>
              </div>
            </div>
          </aside>

        </div>
      </main>
    </div>
  );
};

export default DashboardClass;