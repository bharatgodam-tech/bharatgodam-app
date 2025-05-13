import axios, { AxiosInstance } from 'axios';
import { BASE_URL } from '@env';
import { getToken } from '../utils/auth';
import Toast from 'react-native-toast-message';

export interface FileType {
  uri: string;
  type: string;
  name: string;
  height?: number;
  width?: number;
}
const token = getToken();

const api: AxiosInstance = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'multipart/form-data',
  },
});
api.interceptors.request.use(async config => {
  const token = await getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const UploadKycFiles = async (files: { [key: string]: FileType | null }, t?: (key: string) => string) => {
  if (!token) {
    return null;
  }
  const formData = new FormData();
  const fields = ["aadharcard", "pancard", "gst"];

  Object.keys(files).forEach(key => {
    console.log(fields[key]);
    const file = files[key];
    if (file) {
      formData.append(fields[key], {
        uri: file.uri,
        type: file.type,
        name: file.name,
      });
    }
  });

  try {
    const response = await api.post('/api/auth/upload/kyc', formData);
    console.log('Upload Success', response);
    Toast.show({
      type: "success",
      text1: t ? t("Success!") : "Success!",
      text2: t ? t("File uploaded successfully") : "File uploaded successfully",
    });
  } catch (error) {
    console.error('Upload Error', error);
    Toast.show({
      type: "error",
      text1: t ? t("Oops!") : "Oops!",
      text2: t ? t("An error occurred while uploading the files") : "An error occurred while uploading the files",
    });
  }
};

export const UploadMultipleFiles = async (id: string, files: { [key: string]: FileType[] | string[] | null }, t?: (key: string) => string) => {
  if (!token) {
    return null;
  }

  console.log("Multiple files:", files);

  const formData = new FormData();
  const fields = ["main_photo", "other_photo", "logo"];

  fields.forEach(field => {
    const fileArray = files[field];
    if (Array.isArray(fileArray)) {
      fileArray.forEach(file => {
        formData.append(field, {
          uri: file.uri,
          type: file.type,
          name: file.name,
          height: file.height,
          width: file.width,
        });
      });
    }
  });

  if (Array.isArray(files.delete_photos)) {
    files.delete_photos.forEach(filename => {
      formData.append("delete_photos[]", filename);
    });
  }

  console.log("Final FormData:", formData);
  console.log(`/api/upload/${id}`);

  try {
    const response = await api.post(`/api/upload/${id}`, formData);
    console.log("Upload Success", response.data.data);
    Toast.show({
      type: "success",
      text1: t ? t("Success!") : "Success!",
      text2: t ? t("File uploaded successfully") : "File uploaded successfully",
    });

    return response.data;
  } catch (error: any) {
    console.error("Upload Error2:", error?.response?.data || error.message || error);
    console.log(error?.response?.status === 413);
    let message = error?.response?.data?.message || (t ? t("An error occurred while uploading the files") : "An error occurred while uploading the files");
    if (parseInt(error?.response?.status) === 413) {
      message = t ? t("File size too large, failed to upload") : "File size too large, failed to upload";
    }
    Toast.show({
      type: "error",
      text1: t ? t("Oops!") : "Oops!",
      text2: message,
    });
  }
};

export const UpdateProfilePicture = async (files: { [key: string]: FileType[] | null }, t?: (key: string) => string) => {
  if (!token) {
    return null;
  }
  console.log("Multiple files", files);

  const formData = new FormData();
  const fields = ["profilePicture"];

  fields.forEach(field => {
    const fileArray = files[field];
    if (fileArray) {
      fileArray.forEach(file => {
        formData.append(field, {
          uri: file.uri,
          type: file.type,
          name: file.name,
          height: file.height,
          width: file.width,
        });
      });
    }
  });
  console.log(formData);
  try {
    const response = await api.put(`/api/auth/profile-picture`, formData);
    console.log('Upload Success', response.data.data);
    Toast.show({
      type: "success",
      text1: t ? t("Success!") : "Success!",
      text2: t ? t("File uploaded successfully") : "File uploaded successfully",
    });
  } catch (error: any) {
    Toast.show({
      type: "error",
      text1: t ? t("Oops!") : "Oops!",
      text2: t ? t("An error occurred while uploading the files") : "An error occurred while uploading the files",
    });
    console.error('Upload Error', error.response);
  }
};

export const UploadWarehouseData = async (id: string, files: FileType, t?: (key: string) => string) => {
  if (!token) {
    return null;
  }
  console.log("Warehouse upload", files);

  const formData = new FormData();

  formData.append('warehouses', files);
  console.log(formData);
  try {
    const response = await api.post(`/api/admin/single-upload/${id}`, formData);
    console.log('Upload Success', response.data.data);
    Toast.show({
      type: "success",
      text1: t ? t("Success!") : "Success!",
      text2: t ? t("File uploaded successfully") : "File uploaded successfully",
    });
  } catch (error: any) {
    Toast.show({
      type: "error",
      text1: t ? t("Oops!") : "Oops!",
      text2: t ? t("An error occurred while uploading the files") : "An error occurred while uploading the files",
    });
    console.error('Upload Error', error.response);
  }
};

export const UploadUserData = async (file: FileType, t?: (key: string) => string) => {
  if (!file?.uri || !file?.name) {
    console.error("Invalid file:", file);
    return;
  }

  const formData = new FormData();
  formData.append("file", {
    uri: file.uri,
    name: file.name,
    type: file.type || "application/pdf",
  } as any);

  console.log("Uploading file:", formData);

  try {
    const response = await api.post("/api/admin/user-upload", formData, {
      headers: {
        "Authorization": `Bearer ${token}`, // Include if required
      },
    });

    console.log("Upload Success", response.data);
    Toast.show({
      type: "success",
      text1: t ? t("Success!") : "Success!",
      text2: t ? t("File uploaded successfully") : "File uploaded successfully",
    });

  } catch (error: any) {
    console.error("Upload Error:", error?.response?.data || error);
    Toast.show({
      type: "error",
      text1: t ? t("Upload Failed") : "Upload Failed",
      text2: error?.response?.data?.error || (t ? t("An error occurred while uploading.") : "An error occurred while uploading."),
    });
  }
};