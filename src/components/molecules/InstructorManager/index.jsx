import React, { useState } from 'react';
import PropTypes from 'prop-types';
import Button from '../../atoms/Button';
import Input from '../../atoms/Input';
import { authService } from '../../../services/apiLocal';

const InstructorManager = ({ course, usersMap, onUpdateCourse, currentUserId, isCreator }) => {
  const [newEmail, setNewEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const instructorIds = course.instructors || [];

  const handleAddInstructor = async (e) => {
    e.preventDefault();
    setError('');
    
    if (!newEmail) return;

    setLoading(true);

    try {
      const userToAdd = await authService.getUserByEmail(newEmail);

      if (!userToAdd) {
        setError('Usuário não encontrado com este e-mail.');
        setLoading(false);
        return;
      }

      if (instructorIds.includes(userToAdd.id)) {
        setError('Este usuário já é instrutor.');
        setLoading(false);
        return;
      }
      
      if (String(userToAdd.id) === String(course.creator_id)) {
         setError('O criador do curso já é um instrutor.');
         setLoading(false);
         return;
      }

      const updatedInstructors = [...instructorIds, userToAdd.id];
      const updatedCourse = await authService.updateCourse(course.id, {
        ...course,
        instructors: updatedInstructors
      });

      setNewEmail('');
      onUpdateCourse(updatedCourse);

    } catch (err) {
      console.error(err);
      setError('Erro ao adicionar instrutor.');
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveInstructor = async (userIdToRemove) => {
    if (!window.confirm('Remover este instrutor?')) return;

    try {
      const updatedInstructors = instructorIds.filter(id => id !== userIdToRemove);
      const updatedCourse = await authService.updateCourse(course.id, {
        ...course,
        instructors: updatedInstructors
      });
      onUpdateCourse(updatedCourse);
    } catch (err) {
      alert('Erro ao remover instrutor.');
    }
  };

  return (
    <div className="bg-black/20 p-4 rounded-lg border border-white/5 mt-6">
      <h4 className="text-sm font-bold text-white mb-4 uppercase tracking-wider">
        Gerenciar Instrutores
      </h4>

      <div className="space-y-2 mb-4">
        {instructorIds.length === 0 && (
            <p className="text-xs text-gray-500 italic">Nenhum instrutor extra.</p>
        )}
        
        {instructorIds.map(instId => (
          <div key={instId} className="flex justify-between items-center bg-white/5 p-2 rounded">
            <span className="text-sm text-gray-200">
              {usersMap[instId] || `ID: ${instId}`}
            </span>
            {isCreator && (
              <button 
                onClick={() => handleRemoveInstructor(instId)}
                className="text-red-400 hover:text-red-300 text-xs font-bold px-2 transition-colors"
                title="Remover Instrutor"
              >
                Remover
              </button>
            )}
          </div>
        ))}
      </div>

      {isCreator && (
        <form onSubmit={handleAddInstructor} className="flex flex-col gap-2 pt-2 border-t border-white/5">
           <div className="flex gap-2">
              <Input 
                placeholder="E-mail do instrutor..." 
                value={newEmail}
                onChange={(e) => setNewEmail(e.target.value)}
                className="!py-2 !text-xs bg-white/10 border-gray-600 text-white placeholder-gray-500 focus:ring-[#50E3C2]"
                required
              />
              <Button 
                type="submit" 
                disabled={loading} 
                className="text-xs bg-[#50E3C2] !text-[#333] font-bold px-3 hover:bg-[#3dd1b0]"
              >
                {loading ? '...' : '+ Add'}
              </Button>
           </div>
           {error && <p className="text-xs text-red-400 mt-1">{error}</p>}
        </form>
      )}
    </div>
  );
};

InstructorManager.propTypes = {
  course: PropTypes.object.isRequired,
  usersMap: PropTypes.object.isRequired,
  onUpdateCourse: PropTypes.func.isRequired,
  currentUserId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  isCreator: PropTypes.bool
};

export default InstructorManager;