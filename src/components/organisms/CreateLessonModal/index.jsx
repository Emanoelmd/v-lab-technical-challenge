import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';

import Button from '../../atoms/Button';
import Input from '../../atoms/Input';
import Label from '../../atoms/Label';

const CreateLessonModal = ({ isOpen, onClose, onSave, isLoading, initialData }) => {
  const [formData, setFormData] = useState({
    title: '',
    video_url: '',
    status: 'draft',
    publish_date: new Date().toISOString().split('T')[0]
  });

  useEffect(() => {
    if (isOpen) {
        if (initialData) {
            setFormData({
                title: initialData.title || '',
                video_url: initialData.video_url || '',
                status: initialData.status || 'draft',
                publish_date: initialData.publish_date ? initialData.publish_date.split('T')[0] : new Date().toISOString().split('T')[0]
            });
        } else {
            setFormData({
                title: '',
                video_url: '',
                status: 'draft',
                publish_date: new Date().toISOString().split('T')[0]
            });
        }
    }
  }, [isOpen, initialData]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 animate-fade-in">
      
      <div className="bg-white w-full max-w-md rounded-sm shadow-2xl transform transition-all scale-100">
        
        <div className="bg-[#3D4C4C] p-6 flex justify-between items-center">
          <h3 className="text-xl font-bold text-white">
            {initialData ? 'Editar Aula' : 'Criar Nova Aula'}
          </h3>
          <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6L6 18M6 6l12 12"/>
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          


          {/* Título */}
          <div>
            <Label htmlFor="title" className="mb-1">Título da Aula</Label>
            <Input 
              id="title"
              name="title"
              required
              placeholder="Ex: Introdução ao React"
              value={formData.title}
              onChange={handleChange}
            />
          </div>

          

          {/* URL do Vídeo */}
          <div>
            <Label htmlFor="video_url" className="mb-1">Link do YouTube</Label>
            <Input 
              id="video_url"
              type="url" 
              name="video_url"
              required
              placeholder="https://youtube.com/..."
              value={formData.video_url}
              onChange={handleChange}
            />
            <p className="text-[10px] text-gray-400 mt-1 ml-1">Cole a URL completa do vídeo.</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
             {/* Data de Publicação */}
            <div>
                <Label htmlFor="publish_date" className="mb-1">Data</Label>
                <Input 
                    id="publish_date"
                    type="date" 
                    name="publish_date"
                    required
                    value={formData.publish_date}
                    onChange={handleChange}
                />
            </div>

            {/* Status */}
            <div>
                <Label htmlFor="status" className="mb-1">Status</Label>
                <select 
                    id="status"
                    name="status"
                    className="w-full border border-gray-300 rounded-lg p-3 text-[#3D4C4C] focus:ring-2 focus:ring-[#50E3C2] outline-none bg-white h-[46px]" 
                    value={formData.status}
                    onChange={handleChange}
                >
                    <option value="draft">Rascunho</option>
                    <option value="published">Publicado</option>
                    <option value="archived">Arquivado</option>
                </select>
            </div>
          </div>

          {/* Footer / Botões */}
          <div className="pt-4 flex gap-3 mt-4 border-t border-gray-100">
            <Button 
              type="button" 
              onClick={onClose}
              className="flex-1 !bg-[#3D4C4C] hover:!bg-[#4B6969]"
            >
              Cancelar
            </Button>
            
            <Button 
                type="submit" 
                disabled={isLoading}
                className="flex-1 bg-[#50E3C2] !text-[#333] font-bold"
            >
              {/* Texto Dinâmico do Botão */}
              {isLoading 
                ? 'Salvando...' 
                : (initialData ? 'Salvar Alterações' : 'Criar Aula')
              }
            </Button>
          </div>

        </form>
      </div>
    </div>
  );
};

CreateLessonModal.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  onSave: PropTypes.func.isRequired,
  isLoading: PropTypes.bool,
  initialData: PropTypes.object,
};

export default CreateLessonModal;