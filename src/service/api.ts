// api.ts
import { BASE_URL } from '@env';
import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse } from 'axios';

// an Axios instance
const api: AxiosInstance = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interface for the response
interface ApiResponse {
  data: any;
  status: number;
}

// Authentication API
const authApi = {
  signupByPhone: (phone: string): Promise<AxiosResponse<ApiResponse>> => {
    const url = `/api/auth/signup/phone`;
    return api.post<ApiResponse>(url,
    {
        "phone":{
            "countryCode":91,
            "number":phone
        }
    }
    );
  },

  signupByEmail: (email: string): Promise<AxiosResponse<ApiResponse>> => {
    const url = `/api/auth/signup/email`;
    return api.post<ApiResponse>(url,
        {
            "email":email
        }
    );
  },

  verifyOtpForPhone: (otp: string, token: string): Promise<AxiosResponse<ApiResponse>> => {
    const url = `/api/auth/verify-otp`;
    const config: AxiosRequestConfig = {
      headers: { Authorization: `Bearer ${token}` },
    };
    return api.post<ApiResponse>(url,{
    "otp":otp
}, config);
  },

  verifyOtpByEmail: (otp: string, token: string): Promise<AxiosResponse<ApiResponse>> => {
    const url = `/api/auth/verify-otp/email`;
    const config: AxiosRequestConfig = {
      headers: { Authorization: `Bearer ${token}` },
    };
    return api.post<ApiResponse>(url,{
    "otp":otp
}, config);
  },

  updateUser: (id: string, data: any, token: string): Promise<AxiosResponse<ApiResponse>> => {
    const url = `/api/auth/${id}`;
    const config: AxiosRequestConfig = {
      headers: { Authorization: `Bearer ${token}` },
    };
    return api.put<ApiResponse>(url, data, config);
  },
};

// Warehouse API
const warehouseApi = {
  addWarehouse: (data: any, token: string): Promise<AxiosResponse<ApiResponse>> => {
    const url = `/api/warehouse/onboard`;
    const config: AxiosRequestConfig = {
      headers: { Authorization: `Bearer ${token}` },
    };
    return api.post<ApiResponse>(url, data, config);
  },

  getAllWarehouses: (): Promise<AxiosResponse<ApiResponse>> => {
    const url = `/api/warehouse`;
    return api.get<ApiResponse>(url);
  },

  getWarehouseByLatLong: (lat: number, long: number): Promise<AxiosResponse<ApiResponse>> => {
    const url = `/api/warehouse/fetchWarehouseBylatlongkm`;
    return api.get<ApiResponse>(url, { params: { lat, long } });
  },

  addItemsToWarehouse: (data: any, token: string): Promise<AxiosResponse<ApiResponse>> => {
    const url = `/api/auth/warehouse/addItems`;
    const config: AxiosRequestConfig = {
      headers: { Authorization: `Bearer ${token}` },
    };
    return api.post<ApiResponse>(url, data, config);
  },

  updateItemsInWarehouse: (data: any, token: string): Promise<AxiosResponse<ApiResponse>> => {
    const url = `/api/auth/warehouse/updateItems`;
    const config: AxiosRequestConfig = {
      headers: { Authorization: `Bearer ${token}` },
    };
    return api.put<ApiResponse>(url, data, config);
  },

  updateWarehouse: (data: any, token: string): Promise<AxiosResponse<ApiResponse>> => {
    const url = `/api/auth/warehouse/update`;
    const config: AxiosRequestConfig = {
      headers: { Authorization: `Bearer ${token}` },
    };
    return api.put<ApiResponse>(url, data, config);
  },

  updatePrice: (data: any, token: string): Promise<AxiosResponse<ApiResponse>> => {
    const url = `/api/auth/warehouse/updatePrice`;
    const config: AxiosRequestConfig = {
      headers: { Authorization: `Bearer ${token}` },
    };
    return api.put<ApiResponse>(url, data, config);
  },

  addImagesToWarehouse: (data: any, token: string): Promise<AxiosResponse<ApiResponse>> => {
    const url = `/api/auth/warehouse/updateImages`;
    const config: AxiosRequestConfig = {
      headers: { Authorization: `Bearer ${token}` },
    };
    return api.post<ApiResponse>(url, data, config);
  },

  deleteItemFromWarehouse: (warehouseId: string, itemId: string, token: string): Promise<AxiosResponse<ApiResponse>> => {
    const url = `/api/auth/warehouse/${warehouseId}/items/${itemId}`;
    const config: AxiosRequestConfig = {
      headers: { Authorization: `Bearer ${token}` },
    };
    return api.delete<ApiResponse>(url, config);
  },

  deletePriceFromWarehouse: (data: any, token: string): Promise<AxiosResponse<ApiResponse>> => {
    const url = `/api/auth/warehouse/deletePrice`;
    const config: AxiosRequestConfig = {
      headers: { Authorization: `Bearer ${token}` },
      data,
    };
    return api.delete<ApiResponse>(url, config);
  },
};

// Shipping API
const shippingApi = {
  addShipping: (warehouseId: string, bookingId: string, data: any): Promise<AxiosResponse<ApiResponse>> => {
    const url = `/api/shipping/${warehouseId}/${bookingId}`;
    return api.post<ApiResponse>(url, data);
  },

  getShippingById: (id: string): Promise<AxiosResponse<ApiResponse>> => {
    const url = `/api/shipping/shipping/${id}`;
    return api.get<ApiResponse>(url);
  },

  getWithdrawlId: (id: string): Promise<AxiosResponse<ApiResponse>> => {
    const url = `/api/shipping/${id}/withdrawlId`;
    return api.get<ApiResponse>(url);
  },

  updateShipping: (id: string, data: any): Promise<AxiosResponse<ApiResponse>> => {
    const url = `/api/shipping/update/${id}`;
    return api.put<ApiResponse>(url, data);
  },

  getShippingDetailsByWithdrawlId: (withdrawlId: string): Promise<AxiosResponse<ApiResponse>> => {
    const url = `/api/shipping/${withdrawlId}`;
    return api.get<ApiResponse>(url);
  },
};

export { authApi, warehouseApi, shippingApi };
