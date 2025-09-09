import React from 'react';

interface PaginationProps {
  currentPage: number;
  onPageChange: (page: number) => void;
  // Poderíamos adicionar uma propriedade para desabilitar o "Próximo" se não houver mais fotos.
}

const Pagination: React.FC<PaginationProps> = ({ currentPage, onPageChange }) => {
  return (
    <div className="flex justify-center items-center gap-4 mt-8">
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded disabled:bg-gray-500"
      >
        Anterior
      </button>
      <span>Página {currentPage}</span>
      <button
        onClick={() => onPageChange(currentPage + 1)}
        className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
      >
        Próximo
      </button>
    </div>
  );
};

export default Pagination;