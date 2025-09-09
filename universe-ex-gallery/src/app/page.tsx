'use client';

import React, { useState, useEffect } from 'react';
import FilterSection from './components/FilterSection';
import ImageGallery from './components/ImageGallery';
import Pagination from './components/Pagination';
import { getMarsRoverPhotos, Photo } from './services/nasaApi';""

export default function HomePage() {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [rover, setRover] = useState('curiosity');
  const [camera, setCamera] = useState('');
  const [date, setDate] = useState('2024-07-10'); // Uma data padrão recente
  const [page, setPage] = useState(1);
  const [isLoading, setIsLoading] = useState(true);

  const fetchPhotos = async () => {
    setIsLoading(true);
    const fetchedPhotos = await getMarsRoverPhotos(rover, date, camera, page);
    setPhotos(fetchedPhotos);
    setIsLoading(false);
  };

  // Busca inicial e quando a página muda
  useEffect(() => {
    fetchPhotos();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page]);

  const handleSearch = () => {
    setPage(1); // Reseta para a primeira página ao buscar
    fetchPhotos();
  };

  return (
    <div>
      <h2 className="text-3xl font-bold text-center my-6">Explore as Imagens de Marte</h2>
      <FilterSection
        onRoverChange={setRover}
        onCameraChange={setCamera}
        onDateChange={setDate}
        onSearch={handleSearch}
      />

      {isLoading ? (
        <p className="text-center">Carregando imagens...</p>
      ) : (
        <>
          <ImageGallery photos={photos} />
          <Pagination currentPage={page} onPageChange={setPage} />
        </>
      )}
    </div>
  );
}