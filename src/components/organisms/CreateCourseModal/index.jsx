import React, { useState, useEffect } from 'react';
import Button from '../../atoms/Button';
import FormField from '../../molecules/FormField';
import useAuth from '../../../hooks/useAuth';

const CreateCourseModal = ({ isOpen, onClose, onSave, initialData }) => {
  const { user } = useAuth();
  
  // Estado do formulário
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    start_date: '',
    end_date: ''
  });
  
  // Estado de erros
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setFormData({
        name: initialData.name || '',
        description: initialData.description || '',
        start_date: initialData.start_date || '',
        end_date: initialData.end_date || ''
      });
    } else {
      // Se não tiver dados (modo criar), limpa tudo
      setFormData({ name: '', description: '', start_date: '', end_date: '' });
    }
    setErrors({}); // Limpa erros antigos
  }, [initialData, isOpen]);

  if (!isOpen) return null;

  // Atualiza os dados
  const handleChange = (field, value) => { 
    const val = value?.target ? value.target.value : value;
    setFormData(prev => ({ ...prev, [field]: val }));
    
    // Limpa erro ao digitar
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: null }));
  };

  // Regras de Validação (Conforme seu documento)
  const validate = () => {
    const newErrors = {};
    
    // Regra: Nome obrigatório, mínimo 3 caracteres
    if (!formData.name || formData.name.length < 3) {
      newErrors.name = "O nome deve ter pelo menos 3 caracteres.";
    }

    // Regra: Datas obrigatórias
    if (!formData.start_date) newErrors.start_date = "Data de início obrigatória.";
    if (!formData.end_date) newErrors.end_date = "Data de término obrigatória.";

    // Regra: Data Fim > Data Início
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
        instructors: initialData ? initialData.instructors : [],
      };
      
      onSave(coursePayload, initialData?.id);
    }
  };

  const isEditing = !!initialData;

  return (
    <div className="fixed inset-0 bg-black/70 bg-opacity-50 z-50 flex items-center justify-center p-4">
      
      {/* Container do Modal */}
      <div className="bg-white rounded-sm shadow-2xl w-full max-w-lg overflow-hidden animate-fade-in-up">
        
        {/* Cabeçalho */}
        <div className="bg-[#52E88F] p-6  border-[#333] flex justify-between items-center">
          <h2 className="text-xl font-bold text-[#333]">{isEditing ? 'Editar Curso' : 'Criar novo Curso'}</h2>
          <button 
            onClick={onClose} 
            className="text-gray-500 hover:text-red-500 font-bold text-2xl leading-none"
          >
            &times;
          </button>
        </div>

        {/* Corpo do Formulário */}
        <div className="p-8">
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
          <p className="text-xs text-right text-gray-500 -mt-3 mb-6">
            {formData.description.length}/500
          </p>

          {/* Botões */}
          <div className="flex gap-3 pt-2">
            <Button 
              onClick={onClose}
              className="flex-1 !bg-[#3D4C4C] hover:!bg-[#4B6969] py-3 rounded-sm font-bold"
            >
              Cancelar
            </Button>
            <Button 
              onClick={handleSubmit}
              className="flex-1 bg-[#50E3C2] !text-[#333] hover:brightness-95 py-3 rounded font-bold "
            >
              {isEditing ? 'Salvar Alterações' : 'Criar Curso'}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateCourseModal;