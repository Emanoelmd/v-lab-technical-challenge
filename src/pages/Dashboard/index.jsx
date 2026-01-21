import React, { useEffect, useState } from 'react';
import useAuth from '../../hooks/useAuth';
import { authService } from '../../services/apiLocal';
import CourseCard from '../../components/molecules/CourseCard';
import Sidebar from '../../components/organisms/Sidebar';
import TopBar from '../../components/organisms/TopBar';

const Dashboard = () => {
  const { user } = useAuth();
  const [myCourses, setMyCourses] = useState([]);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const allCourses = await authService.getCourses();

        // Filtra cursos onde sou Criador OU Instrutor
        const filtered = allCourses.filter(course => {
          const isCreator = String(course.creator_id) === String(user.id);
          const isInstructor = course.instructors.includes(String(user.id));
          return isCreator || isInstructor;
        });

        setMyCourses(filtered);
      } catch (error) {
        console.error("Erro ao buscar cursos", error);
      }
    };

    if (user) {
      fetchCourses();
    }
  }, [user]);

  return (
    <div className="min-h-screen bg-[#F0FFF4] flex">
      <Sidebar />
      <main className="flex-1 ml-64 flex flex-col">

        <TopBar
          userName={user?.name}
          // courseRole={null} 
          searchPlaceholder="Pesquise o título do curso..."
          buttonLabel="+ Criar novo Curso"
          onButtonClick={() => { }}
        />
        <div className="p-10 flex-1 overflow-y-auto">
          {myCourses.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {myCourses.map(course => (
                <CourseCard
                  key={course.id}
                  course={course}
                  currentUserId={user.id}
                />
              ))}
            </div>
          ) : (
            <div className="text-center text-gray-500 mt-20">
              <p>Você ainda não participa de nenhum curso.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Dashboard;