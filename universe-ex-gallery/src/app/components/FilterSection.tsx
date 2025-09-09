'use client';

import React from 'react';

interface FilterSectionProps {
  // Funções para atualizar o estado na página principal
  onRoverChange: (rover: string) => void;
  onCameraChange: (camera: string) => void;
  onDateChange: (date: string) => void;
  onSearch: () => void;
}

const FilterSection: React.FC<FilterSectionProps> = ({ onRoverChange, onCameraChange, onDateChange, onSearch }) => {
  const rovers = ['curiosity', 'opportunity', 'spirit'];
  // As câmeras variam por rover, simplificando aqui.
  // Uma implementação mais robusta poderia buscar as câmeras disponíveis para o rover selecionado.
  const cameras = ['FHAZ', 'RHAZ', 'MAST', 'CHEMCAM', 'NAVCAM'];

  return (
    <div className="bg-gray-800 p-4 rounded-lg mb-8 flex flex-col md:flex-row gap-4 items-center">
      {/* Seletor de Rover */}
      <select onChange={(e) => onRoverChange(e.target.value)} className="bg-gray-700 p-2 rounded w-full md:w-auto">
        {rovers.map(rover => <option key={rover} value={rover}>{rover.charAt(0).toUpperCase() + rover.slice(1)}</option>)}
      </select>

      {/* Seletor de Câmera */}
      <select onChange={(e) => onCameraChange(e.target.value)} className="bg-gray-700 p-2 rounded w-full md:w-auto">
        <option value="">Todas as Câmeras</option>
        {cameras.map(camera => <option key={camera} value={camera}>{camera}</option>)}
      </select>

      {/* Seletor de Data */}
      <input type="date" onChange={(e) => onDateChange(e.target.value)} className="bg-gray-700 p-2 rounded w-full md:w-auto" />

      {/* Botão de Busca */}
      <button onClick={onSearch} className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded w-full md:w-auto">
        Buscar
      </button>
    </div>
  );
};

export default FilterSection;