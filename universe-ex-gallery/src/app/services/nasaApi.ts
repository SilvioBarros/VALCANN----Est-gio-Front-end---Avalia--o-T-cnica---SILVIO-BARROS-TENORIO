const API_KEY = process.env.NEXT_PUBLIC_NASA_API_KEY || 'DEMO_KEY';
const API_URL = 'https://api.nasa.gov/mars-photos/api/v1/rovers';

export interface Photo {
  id: number;
  img_src: string;
  earth_date: string;
  rover: {
    name: string;
  };
  camera: {
    full_name: string;
  };
}

export const getMarsRoverPhotos = async (rover: string, date: string, camera: string, page: number): Promise<Photo[]> => {
  try {
    let url = `${API_URL}/${rover}/photos?earth_date=${date}&page=${page}&api_key=${API_KEY}`;
    if (camera) {
      url += `&camera=${camera}`;
    }

    const response = await fetch(url);
    if (!response.ok) {
      throw new Error('Erro ao buscar as imagens da NASA.');
    }
    const data = await response.json();
    return data.photos;
  } catch (error) {
    console.error(error);
    return [];
  }
};