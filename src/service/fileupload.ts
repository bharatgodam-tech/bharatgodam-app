import axios, { AxiosInstance } from 'axios';
import { BASE_URL } from '@env';
import { getToken } from '../utils/auth';
import { useSelector } from 'react-redux';
import { AuthState } from '../redux/slices/user';

interface FileType {
  uri: string;
  type: string;
  name: string;
}
const token = getToken();

const api: AxiosInstance = axios.create({
    baseURL: BASE_URL,
    headers: {
        'Content-Type': 'multipart/form-data',
        'Authorization': `Bearer ${token}`
    },
  });

export const UploadKycFiles = async (files: { [key: string]: FileType | null }) => {
  if(!token){
    return null;
  }
  const formData = new FormData();

  // Append each file with the corresponding key
  Object.keys(files).forEach(key => {
    const file = files[key];
    if (file) {
      formData.append(key, {
        uri: file.uri,
        type: file.type,
        name: file.name,
      });
    }
  });
  try {
    const response = await api.post('/api/auth/upload/kyc', formData); 
    console.log('Upload Success', response.data);
  } catch (error) {
    console.error('Upload Error', error);
  }
};
