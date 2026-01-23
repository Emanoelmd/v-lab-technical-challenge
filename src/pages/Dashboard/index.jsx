import React, { useEffect, useState } from 'react';
import useAuth from '../../hooks/useAuth';
import { authService } from '../../services/apiLocal';
import CourseCard from '../../components/molecules/CourseCard';
import Sidebar from '../../components/organisms/Sidebar';
import TopBar from '../../components/organisms/TopBar';
import Pagination from '../../components/molecules/Pagination';
import CreateCourseModal from '../../components/organisms/CreateCourseModal';

const ITEMS_PER_PAGE = 6;

const Dashboard = () => {
  const { user } = useAuth();
  
  const [createdCourses, setCreatedCourses] = useState([]);
  const [instructorCourses, setInstructorCourses] = useState([]);

  const [pageCreated, setPageCreated] = useState(1);
  const [pageInstructor, setPageInstructor] = useState(1);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCourse, setEditingCourse] = useState(null);

  const [searchTerm, setSearchTerm] = useState('');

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

  const handleOpenCreate = () => {
    setEditingCourse(null);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (course) => {
    setEditingCourse(course);
    setIsModalOpen(true);
  };

  const handleSaveCourse = async (courseData, id) => {
    try {
      if (id) {
        await authService.updateCourse(id, courseData);
      } else {
        await authService.createCourse(courseData);
      }
      
      setIsModalOpen(false);
      window.location.reload(); 
    } catch (error) {
      console.error("Erro ao salvar curso:", error);
      alert("Erro ao salvar curso. Verifique o console.");
    }
  };

  useEffect(() => {
    setPageCreated(1);
    setPageInstructor(1);
  }, [searchTerm]);

  const filterCourses = (list) => {
    if (!searchTerm) return list;
    const lowerTerm = searchTerm.toLowerCase();
    return list.filter(course => 
      course.name.toLowerCase().includes(lowerTerm)
    );
  };

  const filteredCreated = filterCourses(createdCourses);
  const filteredInstructor = filterCourses(instructorCourses);

  return (
    <div className="min-h-screen bg-[#F0FFF4] flex">
      <Sidebar />

      <main className="flex-1 ml-64 flex flex-col">
        <TopBar 
          userName={user?.name}
          buttonLabel="+ Criar novo Curso"
          onButtonClick={handleOpenCreate}
          onSearch={setSearchTerm}
        />

        <div className="p-10 flex-1 overflow-y-auto">
          
          {filteredCreated.length > 0 && (
            <section className="mb-12">
              <h3 className="text-xl font-bold text-gray-700 mb-6 border-l-4 border-[#50E3C2] pl-3">
                Cursos Gerenciados por Mim ({filteredCreated.length})
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {getPaginatedData(filteredCreated, pageCreated).map(course => (
                  <CourseCard 
                    key={course.id} 
                    course={course} 
                    currentUserId={user.id} 
                    onEdit={handleOpenEdit} 
                  />
                ))}
              </div>

              <Pagination 
                totalItems={filteredCreated.length}
                itemsPerPage={ITEMS_PER_PAGE}
                currentPage={pageCreated}
                onPageChange={setPageCreated}
              />
            </section>
          )}
          

          {filteredInstructor.length > 0 && (
            <section>
              <h3 className="text-xl font-bold text-gray-700 mb-6 border-l-4 border-blue-400 pl-3">
                Cursos Onde Sou Instrutor ({filteredInstructor.length})
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {getPaginatedData(filteredInstructor, pageInstructor).map(course => (
                  <CourseCard key={course.id} course={course} currentUserId={user.id} />
                ))}
              </div>

              <Pagination 
                totalItems={filteredInstructor.length}
                itemsPerPage={ITEMS_PER_PAGE}
                currentPage={pageInstructor}
                onPageChange={setPageInstructor}
              />
            </section>
          )}

        </div>

        <CreateCourseModal 
          isOpen={isModalOpen} 
          onClose={() => setIsModalOpen(false)}
          onSave={handleSaveCourse}
          initialData={editingCourse}
        />
      </main>
    </div>
  );
};

export default Dashboard;