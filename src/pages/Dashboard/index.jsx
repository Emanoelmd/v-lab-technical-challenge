import React, { useEffect, useState } from 'react';
import useAuth from '../../hooks/useAuth';
import { authService } from '../../services/apiLocal';
import CourseCard from '../../components/molecules/CourseCard';
import Sidebar from '../../components/organisms/Sidebar';
import TopBar from '../../components/organisms/TopBar';
import Pagination from '../../components/molecules/Pagination';

const ITEMS_PER_PAGE = 6;

const Dashboard = () => {
  const { user } = useAuth();
  
  const [createdCourses, setCreatedCourses] = useState([]);
  const [instructorCourses, setInstructorCourses] = useState([]);

  const [pageCreated, setPageCreated] = useState(1);
  const [pageInstructor, setPageInstructor] = useState(1);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const allCourses = await authService.getCourses();
        
        const created = allCourses.filter(course => String(course.creator_id) === String(user.id));
        const instructed = allCourses.filter(course => {
           const isInstructor = course.instructors.includes(String(user.id));
           const isCreator = String(course.creator_id) === String(user.id);
           return isInstructor && !isCreator; 
        });

        setCreatedCourses(created);
        setInstructorCourses(instructed);
      } catch (error) {
        console.error("Erro", error);
      }
    };
    if (user) fetchCourses();
  }, [user]);

  const getPaginatedData = (data, page) => {
    const startIndex = (page - 1) * ITEMS_PER_PAGE;
    const endIndex = startIndex + ITEMS_PER_PAGE;
    return data.slice(startIndex, endIndex);
  };

  return (
    <div className="min-h-screen bg-[#F0FFF4] flex">
      <Sidebar />

      <main className="flex-1 ml-64 flex flex-col">
        <TopBar 
          userName={user?.name}
          buttonLabel="+ Criar novo Curso"
          onButtonClick={() => {}}
        />

        <div className="p-10 flex-1 overflow-y-auto">
          
          {createdCourses.length > 0 && (
            <section className="mb-12">
              <h3 className="text-xl font-bold text-gray-700 mb-6 border-l-4 border-[#50E3C2] pl-3">
                Cursos Gerenciados por Mim ({createdCourses.length})
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {getPaginatedData(createdCourses, pageCreated).map(course => (
                  <CourseCard key={course.id} course={course} currentUserId={user.id} />
                ))}
              </div>

              <Pagination 
                totalItems={createdCourses.length}
                itemsPerPage={ITEMS_PER_PAGE}
                currentPage={pageCreated}
                onPageChange={setPageCreated}
              />
            </section>
          )}

          {instructorCourses.length > 0 && (
            <section>
              <h3 className="text-xl font-bold text-gray-700 mb-6 border-l-4 border-blue-400 pl-3">
                Cursos Onde Sou Instrutor ({instructorCourses.length})
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {getPaginatedData(instructorCourses, pageInstructor).map(course => (
                  <CourseCard key={course.id} course={course} currentUserId={user.id} />
                ))}
              </div>

              <Pagination 
                totalItems={instructorCourses.length}
                itemsPerPage={ITEMS_PER_PAGE}
                currentPage={pageInstructor}
                onPageChange={setPageInstructor}
              />
            </section>
          )}

        </div>
      </main>
    </div>
  );
};

export default Dashboard;