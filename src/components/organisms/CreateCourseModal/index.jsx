import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import Button from '../../atoms/Button';
import FormField from '../../molecules/FormField';
import useAuth from '../../../hooks/useAuth';
import { authService } from '../../../services/apiLocal';

const CreateCourseModal = ({ isOpen, onClose, onSave, initialData, usersMap }) => {
  const { user } = useAuth();
  
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    start_date: '',
    end_date: ''
  });

  const [selectedInstructors, setSelectedInstructors] = useState([]);
  const [instructorEmail, setInstructorEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setFormData({
        name: initialData.name || '',
        description: initialData.description || '',
        start_date: initialData.start_date || '',
        end_date: initialData.end_date || ''
      });
      setSelectedInstructors(initialData.instructors || []);
    } else {
      setFormData({ name: '', description: '', start_date: '', end_date: '' });
      setSelectedInstructors([]);
    }
    setErrors({});
    setInstructorEmail('');
    setEmailError('');
  }, [initialData, isOpen]);

  if (!isOpen) return null;

  const handleChange = (field, value) => { 
    const val = value?.target ? value.target.value : value;
    setFormData(prev => ({ ...prev, [field]: val }));
    
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: null }));
  };

  const handleAddInstructor = async () => {
    setEmailError('');
    if (!instructorEmail) return;

    try {
        const foundUser = await authService.getUserByEmail(instructorEmail);
        
        if (!foundUser) {
            setEmailError('Usuário não encontrado.');
            return;
        }
        if (String(foundUser.id) === String(user.id)) {
            setEmailError('Você já é o criador deste curso.');
            return;
        }
        if (selectedInstructors.includes(foundUser.id)) {
            setEmailError('Este usuário já foi adicionado.');
            return;
        }

        setSelectedInstructors(prev => [...prev, foundUser.id]);
        setInstructorEmail('');
    } catch (error) {
        console.error(error);
        setEmailError('Erro ao buscar usuário.');
    }
  };

  const handleRemoveInstructor = (idToRemove) => {
    setSelectedInstructors(prev => prev.filter(id => id !== idToRemove));
  };

  const validate = () => {
    const newErrors = {};
    
    if (!formData.name || formData.name.length < 3) {
      newErrors.name = "O nome deve ter pelo menos 3 caracteres.";
    }

    if (!formData.start_date) newErrors.start_date = "Data de início obrigatória.";
    if (!formData.end_date) newErrors.end_date = "Data de término obrigatória.";

    if (formData.start_date && formData.end_date) {
      const start = new Date(formData.start_date);
      const end = new Date(formData.end_date);
      if (end <= start) {
        newErrors.end_date = "A data final deve ser posterior à inicial.";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (validate()) {
      const coursePayload = {
        ...formData,
        creator_id: initialData ? initialData.creator_id : user.id,
        instructors: selectedInstructors,
      };
      
      onSave(coursePayload, initialData?.id);
    }
  };

  const isEditing = !!initialData;

  return (
    <div className="fixed inset-0 bg-black/70 bg-opacity-50 z-50 flex items-center justify-center p-4">
      
      <div className="bg-white rounded-sm shadow-2xl w-full max-w-lg overflow-hidden animate-fade-in-up max-h-[90vh] overflow-y-auto custom-scrollbar">
        
        <div className="bg-[#52E88F] p-6 border-[#333] flex justify-between items-center">
          <h2 className="text-xl font-bold text-[#333]">{isEditing ? 'Editar Curso' : 'Criar novo Curso'}</h2>
          <button 
            onClick={onClose} 
            className="text-gray-500 hover:text-red-500 font-bold text-2xl leading-none"
          >
            &times;
          </button>
        </div>

        <div className="p-8 space-y-4">
          <FormField 
            id="course-name"
            label="Nome do Curso" 
            placeholder="Ex: Introdução ao React"
            value={formData.name}
            onChange={(e) => handleChange('name', e)}
            error={errors.name}
            required
          />

          <div className="grid grid-cols-2 gap-4">
            <FormField 
              id="start-date"
              label="Data de Início" 
              type="date"
              value={formData.start_date}
              onChange={(e) => handleChange('start_date', e)}
              error={errors.start_date}
              required
            />
            <FormField 
              id="end-date"
              label="Data de Término" 
              type="date"
              value={formData.end_date}
              onChange={(e) => handleChange('end_date', e)}
              error={errors.end_date}
              required
            />
          </div>

          <FormField 
            id="course-desc"
            label="Descrição (Opcional)" 
            isTextArea
            placeholder="Descreva o conteúdo do curso..."
            value={formData.description}
            onChange={(e) => handleChange('description', e)}
            error={errors.description}
            maxLength={500}
          />
          <p className="text-xs text-right text-gray-500 mt-3">{formData.description.length}/500</p>

          <div>
            <label className="text-lg font-bold text-[#3D4C4C] mb-2 block">Adicionar Instrutores</label>
            
            <div className="flex gap-2 mb-2">
                <input 
                    type="email"
                    placeholder="E-mail do instrutor..."
                    className="flex-1 border !border-[#3D4C4C] rounded p-2 text-sm outline-none focus:ring-1 focus:ring-[#50E3C2] placeholder-gray-400"
                    value={instructorEmail}
                    onChange={(e) => setInstructorEmail(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleAddInstructor()}
                />
                <Button 
                    onClick={handleAddInstructor} 
                    className="!text-[#3D4C4C] font-bold text-sm"
                    type="button"
                >
                  <p>+</p>
                    Add
                </Button>
            </div>
            
            {emailError && <p className="text-xs text-red-500 mb-2">{emailError}</p>}

            <div className="flex flex-wrap gap-2 mt-2 min-h-[30px]">
                {selectedInstructors.length === 0 && (
                    <p className="text-xs text-gray-400 italic">Nenhum instrutor adicionado.</p>
                )}
                
                {selectedInstructors.map(id => (
                    <div key={id} className="bg-blue-50 text-blue-800 text-xs font-bold px-3 py-1.5 rounded-full border border-blue-100 flex items-center gap-2 animate-fade-in">
                        <span>{usersMap?.[id] || `ID: ${id}`}</span>
                        <button 
                            onClick={() => handleRemoveInstructor(id)} 
                            className="hover:text-red-500 font-bold text-sm leading-none flex items-center justify-center w-4 h-4 rounded-full hover:bg-red-50"
                            type="button"
                        >
                            &times;
                        </button>
                    </div>
                ))}
            </div>
          </div>

          <div className="flex gap-3 pt-6 border-t border-gray-100 mt-4">
            <Button 
              onClick={onClose}
              className="flex-1 !bg-[#3D4C4C] hover:!bg-[#4B6969]"
              type="button"
            >
              Cancelar
            </Button>
            <Button 
              onClick={handleSubmit}
              className="flex-1 bg-[#50E3C2] !text-[#333]"
            >
              {isEditing ? 'Salvar Alterações' : 'Criar Curso'}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

CreateCourseModal.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  onSave: PropTypes.func.isRequired,
  initialData: PropTypes.object,
  usersMap: PropTypes.object,
};

export default CreateCourseModal;