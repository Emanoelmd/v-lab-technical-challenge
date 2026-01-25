import React, { useEffect, useState } from 'react';
import useAuth from '../../hooks/useAuth';
import { authService } from '../../services/apiLocal';

import CourseCard from '../../components/molecules/CourseCard';
import TopBar from '../../components/organisms/TopBar';
import Pagination from '../../components/molecules/Pagination';
import CreateCourseModal from '../../components/organisms/CreateCourseModal';
import CourseInfoPanel from '../../components/organisms/CourseInfoPanel';
import DeleteConfirmationModal from '../../components/organisms/DeleteConfirmationModal';
const ITEMS_PER_PAGE = 4;

const Dashboard = () => {
  const { user } = useAuth();

  const [createdCourses, setCreatedCourses] = useState([]);
  const [instructorCourses, setInstructorCourses] = useState([]);
  const [usersMap, setUsersMap] = useState({});

  const [pageCreated, setPageCreated] = useState(1);
  const [pageInstructor, setPageInstructor] = useState(1);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const [editingCourse, setEditingCourse] = useState(null);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [allCourses, allUsers] = await Promise.all([
          authService.getCourses(),
          authService.getAllUsers()
        ]);

        const uMap = {};
        allUsers.forEach(u => uMap[u.id] = u.name);
        setUsersMap(uMap);

        const created = allCourses.filter(course => String(course.creator_id) === String(user.id));
        const instructed = allCourses.filter(course => {
          const instructors = course.instructors || [];
          const isInstructor = instructors.includes(user.id) || instructors.includes(String(user.id));
          const isCreator = String(course.creator_id) === String(user.id);
          return isInstructor && !isCreator;
        });

        setCreatedCourses(created);
        setInstructorCourses(instructed);
      } catch (error) {
        console.error("Erro", error);
      }
    };
    if (user) fetchData();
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
      alert("Erro ao salvar curso.");
    }
  };

  const handleUpdateLocalCourse = (updatedCourse) => {
    setSelectedCourse(updatedCourse);
    setCreatedCourses(prev => prev.map(c => c.id === updatedCourse.id ? updatedCourse : c));
    setInstructorCourses(prev => prev.map(c => c.id === updatedCourse.id ? updatedCourse : c));
  };

  const handleOpenDeleteModal = () => {
    setIsDeleteModalOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (!selectedCourse) return;

    try {
      setIsDeleting(true);
      await authService.deleteCourse(selectedCourse.id);

      setCreatedCourses(prev => prev.filter(c => c.id !== selectedCourse.id));
      setInstructorCourses(prev => prev.filter(c => c.id !== selectedCourse.id));

      setSelectedCourse(null);
      setIsDeleteModalOpen(false);

    } catch (error) {
      console.error(error);
      alert("Erro ao excluir curso.");
    } finally {
      setIsDeleting(false);
    }
  };

  const filterCourses = (list) => {
    if (!searchTerm) return list;
    const lowerTerm = searchTerm.toLowerCase();
    return list.filter(course => course.name.toLowerCase().includes(lowerTerm));
  };

  const filteredCreated = filterCourses(createdCourses);
  const filteredInstructor = filterCourses(instructorCourses);

  const gridCols = selectedCourse ? 'grid-cols-1 lg:grid-cols-2' : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3';

  return (
    <div className="min-h-screen bg-[#F0FFF4] flex flex-col h-screen overflow-hidden">

      <TopBar
        userName={user?.name}
        buttonLabel="+ Criar novo Curso"
        onButtonClick={handleOpenCreate}
        onSearch={setSearchTerm}
      />

      <div className="flex flex-1 overflow-hidden">

        <div className="flex-1 p-8 overflow-y-auto custom-scrollbar transition-all duration-300">

          {filteredCreated.length > 0 && (
            <section className="mb-12">
              <h3 className="text-xl font-bold text-gray-700 mb-6 border-l-4 border-[#ff5c00] pl-3">
                Meus Cursos ({filteredCreated.length})
              </h3>
              <div className={`grid gap-6 ${gridCols}`}>
                {getPaginatedData(filteredCreated, pageCreated).map(course => (
                  <CourseCard
                    key={course.id}
                    course={course}
                    currentUserId={user.id}
                    onSelect={() => setSelectedCourse(course)}
                    isSelected={selectedCourse?.id === course.id}
                  />
                ))}
              </div>
              <Pagination totalItems={filteredCreated.length} itemsPerPage={ITEMS_PER_PAGE} currentPage={pageCreated} onPageChange={setPageCreated} />
            </section>
          )}

          {filteredInstructor.length > 0 && (
            <section>
              <h3 className="text-xl font-bold text-gray-700 mb-6 border-l-4 border-blue-400 pl-3">
                Sou Instrutor ({filteredInstructor.length})
              </h3>
              <div className={`grid gap-6 ${gridCols}`}>
                {getPaginatedData(filteredInstructor, pageInstructor).map(course => (
                  <CourseCard
                    key={course.id}
                    course={course}
                    currentUserId={user.id}
                    onSelect={() => setSelectedCourse(course)}
                    isSelected={selectedCourse?.id === course.id}
                  />
                ))}
              </div>
              <Pagination totalItems={filteredInstructor.length} itemsPerPage={ITEMS_PER_PAGE} currentPage={pageInstructor} onPageChange={setPageInstructor} />
            </section>
          )}
        </div>


        {selectedCourse && (
          <aside className="w-1/3 min-w-[400px] bg-white h-full flex flex-col animate-fade-in-right">

            <div className="md:hidden p-2 bg-[#2D3C3C] flex justify-end">
              <button onClick={() => setSelectedCourse(null)} className="text-white font-bold px-3">Fechar X</button>
            </div>

            <div className="flex-1 p-8">
              <CourseInfoPanel
                course={selectedCourse}
                usersMap={usersMap}
                currentUserId={user.id}
                onEdit={() => { setIsModalOpen(true); setEditingCourse(selectedCourse); }}
                onDelete={handleOpenDeleteModal}

                onClose={() => setSelectedCourse(null)}
                onUpdateCourse={handleUpdateLocalCourse}
              />
            </div>
          </aside>
        )}

      </div>

      <CreateCourseModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveCourse}
        initialData={editingCourse}
        usersMap={usersMap}
      />
      <DeleteConfirmationModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleConfirmDelete}
        isLoading={isDeleting}
        itemName={selectedCourse?.name}
      />
    </div>
  );
};

export default Dashboard;