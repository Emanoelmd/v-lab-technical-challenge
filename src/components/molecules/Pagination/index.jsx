import React from 'react';
import Button from '../../atoms/Button';

const Pagination = ({ totalItems, itemsPerPage, currentPage, onPageChange }) => {
  const totalPages = Math.ceil(totalItems / itemsPerPage);

  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className="flex justify-center items-center gap-2 mt-8">
      <Button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className={`w-10 h-10 p-0 flex items-center justify-center rounded transition-colors ${
          currentPage === 1 
            ? 'bg-gray-200 text-gray-400 cursor-not-allowed' 
            : 'bg-[#50E3C2] text-white hover:brightness-95'
        }`}
      >
        &lt;
      </Button>

      {pages.map((page) => (
        <Button
          key={page}
          onClick={() => onPageChange(page)}
          className={`w-10 h-10 p-0 flex items-center justify-center rounded font-bold transition-colors ${
            currentPage === page
              ? 'bg-[#50E3C2] !text-[#3D4C4C] shadow-md'
              : 'bg-[#52E88F] border border-gray-200 !text-[#3D4C4C]'
          }`}
        >
          {page}
        </Button>
      ))}

      <Button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className={`w-10 h-10 p-0 flex items-center justify-center rounded transition-colors ${
          currentPage === totalPages 
            ? 'bg-gray-200 !text-[#3D4C4C] cursor-not-allowed' 
            : 'bg-[#50E3C2] !text-[#3D4C4C] font-bold'
        }`}
      >
        &gt;
      </Button>
    </div>
  );
};

export default Pagination;