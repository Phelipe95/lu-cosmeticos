import { httpClient } from './httpClient';

interface ImageResponse {
  url: string;
}

export const imageService = {
  async upload(file: File): Promise<string> {
    const formData = new FormData();
    formData.append('file', file);
    const response = await httpClient.post<ImageResponse>('/api/images', formData);
    return response.url;
  },
};
