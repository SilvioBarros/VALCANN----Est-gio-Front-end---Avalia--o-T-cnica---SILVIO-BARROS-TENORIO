import React from 'react';
import { Photo } from '@/app/services/nasaApi';
import Image from 'next/image';

interface ImageGalleryProps {
  photos: Photo[];
}

const ImageGallery: React.FC<ImageGalleryProps> = ({ photos }) => {
  if (photos.length === 0) {
    return <p className="text-center">Nenhuma imagem encontrada para os filtros selecionados.</p>;
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {photos.map((photo) => (
        <div key={photo.id} className="bg-gray-700 rounded-lg overflow-hidden">
          <Image src={photo.img_src} alt={`Foto de Marte tirada pelo rover ${photo.rover.name}`} width={400} height={400} className="w-full h-auto" />
          <div className="p-4">
            <p><strong>Data:</strong> {photo.earth_date}</p>
            <p><strong>Rover:</strong> {photo.rover.name}</p>
            <p><strong>Câmera:</strong> {photo.camera.full_name}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ImageGallery;