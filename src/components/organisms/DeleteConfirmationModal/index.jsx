import React from 'react';
import PropTypes from 'prop-types';
import Button from '../../atoms/Button';

const DeleteConfirmationModal = ({ isOpen, onClose, onConfirm, isLoading, itemName }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 animate-fade-in">
      
      <div className="bg-white w-full max-w-sm rounded-sm">
        
        <div className="bg-[#52E88F] p-6 flex flex-col">
          <h3 className="text-xl font-bold text-[#ffffff] text-start">Excluir Aula?</h3>
        </div>

        <div className="p-6 text-center">
          <p className="text-gray-600 mb-2">
            Você tem certeza que deseja excluir a aula <span className="font-bold text-gray-800">"{itemName}"</span>?
          </p>
          <p className="text-sm text-gray-400">
            Essa ação não pode ser desfeita.
          </p>
        </div>

        <div className="p-4 bg-gray-50 flex gap-3 justify-center border-t border-gray-100">
          <Button 
            onClick={onClose}
            className="flex-1 !bg-[#3D4C4C] hover:!bg-[#4B6969]"
          >
            Cancelar
          </Button>
          
          <Button 
            onClick={onConfirm}
            disabled={isLoading}
            className="flex-1 !text-[#333]"
          >
            {isLoading ? 'Excluindo...' : 'Sim, Excluir'}
          </Button>
        </div>

      </div>
    </div>
  );
};

DeleteConfirmationModal.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  onConfirm: PropTypes.func.isRequired,
  isLoading: PropTypes.bool,
  itemName: PropTypes.string,
};

export default DeleteConfirmationModal;