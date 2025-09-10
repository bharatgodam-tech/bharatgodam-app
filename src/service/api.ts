import { BASE_URL } from '@env';
import axios, { AxiosError, AxiosInstance, AxiosRequestConfig, AxiosResponse } from 'axios';
import {
  ICreateBooking,
  IUpdateUserRequest,
  User,
  Bookings,
  Warehouse,
  WeighbridgeDetails,
  FarmerBooking,
  WithdrawalDetails,
  addShipping,
  addShippingParams,
  GradingDetails,
  addDeposit,
  AddCommodity,
  Manager,
  Invoice,
  InvoiceDetails,
  Notification,
  BillDetails,
} from '../types/entities';
import { getToken } from '../utils/auth';
import Toast from 'react-native-toast-message';
import { performLogout } from '../utils/logout';
import logger from '../utils/logger';

// an Axios instance

export const api: AxiosInstance = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 30000, // Increased to 30 seconds
  // Add React Native specific configurations
  validateStatus: function (status) {
    return status >= 200 && status < 300; // default
  },
  // Additional iOS simulator configurations
  maxRedirects: 5,
  withCredentials: false,
});
api.defaults.baseURL = BASE_URL;
// Only log in development
if (__DEV__) {
  logger.info('base URL===', BASE_URL);
}

api.defaults.headers.common['Content-Type'] = 'application/json';

api.interceptors.request.use(async config => {
  const token = await getToken();
  //// console.log(token);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response, // Pass successful responses
  (error) => {
    // console.log(error.response?.status);

    if (error.response?.status === 401 ) {
      performLogout();
    }
    return Promise.reject(error);
  }
);

// Interface for the response
interface ApiResponse {
  message(message: any): unknown;
  data: any;
  status: number;
}
interface ApiRes<T> {
  data: T;
  status: number;
  message: string;
  meta?: {
    currentPage: number;
    totalPages: number;
    totalItems: number;
    pageSize: number;
  };
}

interface ErrorResponse {
  error: string;
}

// Authentication API
const authApi = {
  signupByPhone: (phone: string): Promise<AxiosResponse<ApiResponse>> => {
    try {
      const url = `/api/auth/signup/phone`;
      // console.log('91' + phone);
      return api.post<ApiResponse>(url, {
        phone: '91' + phone,
      });
    } catch (error: any) {
      // console.log(error.response);
      throw error
    }
  },

  LOGIN_WITH_PHONE: (phone: string): Promise<AxiosResponse<ApiResponse>> => {
    const url = `/api/auth/login/phone`;
    return api.post<ApiResponse>(url, {
      phone: '91' + phone,
    });
  },

  signupByEmail: (email: string): Promise<AxiosResponse<ApiResponse>> => {
    const url = `/api/auth/signup/email`;
    return api.post<ApiResponse>(url, {
      email: email,
    });
  },

  //   LOGIN_WITH_EMAIL: async (
  //   email: string,
  //   password: string
  // ): Promise<AxiosResponse<ApiResponse>> => {
  //   const url = `/api/auth/login/email`;
  //   try {
  //     const response = await api.post<ApiResponse>(url, {
  //       email: email,
  //       password: password,
  //     });
  //     return response;
  //   } catch (error: any) {
  //     console.error("Error during login:", error);
  //     throw error.response || new Error("An unexpected error occurred");
  //   }
  // },

  LOGIN_WITH_EMAIL: (
    email: string,
    password: string,
  ): Promise<AxiosResponse<ApiResponse>> => {
    const url = `/api/auth/login/email`;
    return api.post<ApiResponse>(url, {
      email: email,
      password: password,
    });
  },

  verifyOtpForPhone: (
    otp: string,
    token: string,
  ): Promise<AxiosResponse<ApiResponse>> => {
    const url = `/api/auth/verify-otp/phone`;
    const config: AxiosRequestConfig = {
      headers: { Authorization: `Bearer ${token}` },
    };
    return api.post<ApiResponse>(
      url,
      {
        otp: otp,
      },
      config,
    );
  },

  VERIFY_OTP_LOGIN_PHONE: (
    otp: string,
    token: string,
  ): Promise<AxiosResponse<ApiResponse>> => {
    const url = `/api/auth/login/verify-otp`;
    const config: AxiosRequestConfig = {
      headers: { Authorization: `Bearer ${token}` },
    };
    return api.post<ApiResponse>(
      url,
      {
        otp: otp,
      },
      config,
    );
  },

  verifyOtpByEmail: (
    otp: string,
    token: string,
  ): Promise<AxiosResponse<ApiResponse>> => {
    const url = `/api/auth/verify-otp/email`;
    const config: AxiosRequestConfig = {
      headers: { Authorization: `Bearer ${token}` },
    };
    return api.post<ApiResponse>(
      url,
      {
        otp: otp,
      },
      config,
    );
  },

  CREATE_ACCOUNT_WITH_PHONE: (
    firstName: string,
    lastName: string,
    role: string,
    token: string,
  ): Promise<AxiosResponse<ApiResponse>> => {
    const url = `/api/auth/create/phone`;
    const config: AxiosRequestConfig = {
      headers: { Authorization: `Bearer ${token}` },
    };
    return api.post<ApiResponse>(
      url,
      {
        firstName: firstName,
        lastName: lastName,
        role: role,
      },
      config,
    );
  },

  CREATE_FARMER_WITH_PHONE: (
    firstName: string,
    lastName: string,
    token: string,
  ): Promise<AxiosResponse<ApiResponse>> => {
    const url = `/api/auth/createFarmer`;
    const config: AxiosRequestConfig = {
      headers: { Authorization: `Bearer ${token}` },
    };
    return api.post<ApiResponse>(
      url,
      {
        firstName: firstName,
        lastName: lastName,
      },
      config,
    );
  },

  SIGNUP_FARMER_PHONE: (
    role: string,
    token: string,
  ): Promise<AxiosResponse<ApiResponse>> => {
    // console.log(role, token);

    const url = `/api/auth/signupFarmer`;
    const config: AxiosRequestConfig = {
      headers: { Authorization: `Bearer ${token}` },
    };
    return api.post<ApiResponse>(
      url,
      {
        role: role,
      },
      config,
    );
  },

  CREATE_ACCOUNT_WITH_EMAIL: (
    firstName: string,
    lastName: string,
    role: string,
    password: string,
    token: string,
  ): Promise<AxiosResponse<ApiResponse>> => {
    const url = `/api/auth/create/email`;
    const config: AxiosRequestConfig = {
      headers: { Authorization: `Bearer ${token}` },
    };
    return api.post<ApiResponse>(
      url,
      {
        firstName: firstName,
        lastName: lastName,
        role: role,
        password: password,
      },
      config,
    );
  },

  SIGNUP_WITH_FARMER_WITH_EMAIL: (
    firstName: string,
    lastName: string,
    password: string,
    token: string,
  ): Promise<AxiosResponse<ApiResponse>> => {
    const url = `/api/auth/createFarmer/email`;
    const config: AxiosRequestConfig = {
      headers: { Authorization: `Bearer ${token}` },
    };
    return api.post<ApiResponse>(
      url,
      {
        firstName: firstName,
        lastName: lastName,
        password: password,
      },
      config,
    );
  },

  CREATE_FARMER_WITHROLE_EMAIL: (
    role: string,
    token: string,
  ): Promise<AxiosResponse<ApiResponse>> => {
    const url = `/api/auth/signupFarmer/email`;
    const config: AxiosRequestConfig = {
      headers: { Authorization: `Bearer ${token}` },
    };
    return api.post<ApiResponse>(
      url,
      {
        role: role,
      },
      config,
    );
  },

  RESET_PASSWORD: (email: string): Promise<AxiosResponse<ApiResponse>> => {
    const url = `/api/auth/resetpassword`;
    return api.post<ApiResponse>(url, {
      email: email,
    });
  },

  VERIFY_OTP_PASSWORD: (
    otp: string,
    token: string,
  ): Promise<AxiosResponse<ApiResponse>> => {
    const url = `/api/auth/verifyResetPassword`;
    const config: AxiosRequestConfig = {
      headers: { Authorization: `Bearer ${token}` },
    };
    return api.post<ApiResponse>(url, {
      otp: otp,
    }, config);
  },

  UPDATE_PASSWORD: (
    email: string,
    password: string,
  ): Promise<AxiosResponse<ApiResponse>> => {
    const url = `/api/auth/updatePassword`;
    return api.post<ApiResponse>(url, {
      email: email,
      newPassword: password,
    });
  },

  updateUser: async (userData: IUpdateUserRequest): Promise<User> => {
    const url = `/api/auth/update`;
    try {
      const response = await api.put<ApiRes<User>>(url, userData);
      return response.data.data;
    } catch (err: any) {
      // console.log('Error in updateUser : ', err.response.data.error);
      throw err;
    }
  },

  getUser: async (user_id: string): Promise<User> => {
    // console.log(user_id);

    try {
      const url = `api/auth/fetch/${user_id}`;
      const response = await api.get<ApiRes<User>>(url);
      return response.data.data;
    } catch (error: any) {
      // console.log(error.response.data.error);
      throw error;
    }
  },
  getUserProfile: async (): Promise<User> => {
    try {
      const url = `api/auth/fetchUserInfo`;
      const response = await api.get<ApiRes<User>>(url);
      return response.data.data;
    } catch (error) {
      // console.log('error')
      // console.log(error)
      throw error;
    }
  },

  DeleteUserProfilePic: async (): Promise<User> => {
    try {
      const url = `/api/auth/profile-picture/delete`;
      const response = await api.delete<ApiRes<User>>(url);
      // console.log(response);
      return response.data.data;
    } catch (error) {
      throw error;
    }
  },
};

// Warehouse API
const warehouseApi = {
  addWarehouse: async (data: any): Promise<AxiosResponse<ApiResponse>> => {
    // Ensure we have valid coordinates in the location
    if (data.location && data.location.type === 'Point') {
      // Check if coordinates are null, undefined, or NaN
      const coords = data.location.coordinates;
      if (!coords || 
          coords.length !== 2 || 
          coords[0] === null || 
          coords[1] === null ||
          isNaN(coords[0]) || 
          isNaN(coords[1])) {
        
        // Replace with valid coordinates (New Delhi)
        console.log('Replacing invalid coordinates with New Delhi coordinates');
        data.location.coordinates = [77.2090, 28.6139];
      }
    }
    
    console.log("data in add warehouse with validated location: ", 
      JSON.stringify({
        ...data,
        location: data.location
      }, null, 2)
    );

    const url = `/api/warehouse`;
    
    try {
      // Create a custom instance with extended timeout for this specific request
      const extendedTimeoutInstance = axios.create({
        baseURL: api.defaults.baseURL,
        headers: api.defaults.headers,
        timeout: 30000 // 30 seconds timeout (default is usually 15 seconds)
      });
      
      // Add auth token if available
      const token = await getToken();
      if (token) {
        extendedTimeoutInstance.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      }
      
      console.log('Making warehouse API request with extended timeout...');
      return extendedTimeoutInstance.post<ApiResponse>(url, data);
    } catch (error) {
      console.error('Error in addWarehouse API call:', error);
      throw error;
    }
  },
  deleteWarehouse: async (id: string): Promise<AxiosResponse<ApiResponse>> => {
    // console.log("data in add warehouse : ", id);

    const url = `/api/warehouse/${id}`;
    return api.delete<ApiResponse>(url);
  },
  addWarehouseManager: async (data: any): Promise<AxiosResponse<ApiResponse>> => {

    const url = `/api/warehouse/add-manager`;
    return api.put<ApiResponse>(url, data);
  },

  assignWarehouseManager: async (warehouseId: string, managerId: string): Promise<AxiosResponse<ApiResponse>> => {

    const url = `/api/warehouse/${warehouseId}/assign-manager/${managerId}`;
    return api.put<ApiResponse>(url);
  },

  getWarehouseManager: async (id: string | undefined): Promise<Manager> => {
    const url = `/api/warehouse/manager/${id}`;
    try {
      const res = api.get<ApiRes<Manager>>(url);
      return (await res).data.data
    } catch (error) {
      throw error;
    }

  },

  getWarehouseManagerbyOwner: async (): Promise<Manager[]> => {
    const url = `/api/warehouse/managers/owner-all-managers`;
    try {
      const res = api.get<ApiRes<Manager[]>>(url);
      return (await res).data.data
    } catch (error) {
      throw error;
    }

  },

  getAllWarehouses: async (): Promise<Warehouse[] | null> => {
    const url = `/api/warehouse`;
    try {
      const response: AxiosResponse<ApiRes<Warehouse[]>> = await api.get<
        ApiRes<Warehouse[]>
      >(url);
      return response.data.data;
    } catch (error) {
      console.error('Error fetching all warehouses:', error);
      return null; // or handle error as needed
    }
  },

  getWarehouseById: async (id: string): Promise<Warehouse | null> => {
    if (!id) {
      console.error('[API] getWarehouseById called with empty ID');
      return null;
    }
    
    // Normalize the ID
    const warehouseId = String(id).trim();
    if (warehouseId.length < 5) {
      console.error('[API] getWarehouseById called with invalid ID:', warehouseId);
      return null;
    }
    // // // // // // // // // // // 
    const url = `/api/warehouse/${warehouseId}`;
    // // // // // // // // // // // 
    
    console.log('[API] Fetching warehouse details for ID:', warehouseId);
    
    try {
      const response: AxiosResponse<ApiRes<Warehouse>> = await api.get<
        ApiRes<Warehouse>
      >(url);
      
      console.log('[API] Warehouse API response status:', response.status);
      console.log('[API] Warehouse data structure:', 
        response.data && response.data.data ? 'Response has data' : 'No data in response');
      
      // Check if we have a valid warehouse object
      if (response.data && response.data.data) {
        // Log detailed location and capacity data for debugging
        const warehouseData = response.data.data;
        console.log('[WAREHOUSE DEBUG] Warehouse data from API:', {
          id: warehouseData._id,
          name: warehouseData.warehouse_name,
          hasLocationObject: warehouseData.location ? 'Yes' : 'No',
          hasCapacityObject: warehouseData.capacity ? 'Yes' : 'No',
          locationCity: warehouseData.location?.city || warehouseData.city || 'N/A',
          capacityTotal: warehouseData.capacity?.total || warehouseData.total_capacity || 'N/A'
        });
        
        // Normalize the data structure to ensure the app can handle both old and new API formats
        const normalizedWarehouse = {
          ...warehouseData,
          // Ensure location data is accessible in the expected properties
          locality_area: warehouseData.location?.locality_area || warehouseData.locality_area,
          city: warehouseData.location?.city || warehouseData.city,
          State: warehouseData.location?.state || warehouseData.State,
          // Ensure capacity data is accessible in the expected properties
          total_capacity: warehouseData.capacity?.total || warehouseData.total_capacity,
          filled_capacity: warehouseData.capacity?.filled || warehouseData.filled_capacity,
          remainingCapacity: warehouseData.capacity?.remaining || warehouseData.remainingCapacity
        };
        
        return normalizedWarehouse;
      } else {
        console.error('[API] Unexpected warehouse response format:', JSON.stringify(response.data));
        return null;
      }
    } catch (error) {
      if (error instanceof AxiosError) {
        console.error('[API] Error fetching warehouse:', error?.response?.data?.error || error.message);
        
        // Additional debug information
        console.error('[API] Request URL:', url);
        console.error('[API] Response status:', error.response?.status);
        console.error('[API] Response data:', JSON.stringify(error.response?.data));
      } else {
        console.error('[API] Unknown error fetching warehouse:', error);
      }
      return null; // Return null on error
    }
  },

  getCapacity: async (): Promise<any | null> => {
    const url = `/api/admin/fetchAll-capacity`;
    try {
      const response: AxiosResponse<ApiRes<any>> = await api.get<
        ApiRes<any>
      >(url);
      return response.data.data;
    } catch (error) {
      if (error instanceof AxiosError) {
        console.error('Error fetching  warehouses:', error?.response?.data.error);
      } else {
        // console.log(error);
      }
      return null;
    }
  },
  getCommodities: async (): Promise<any | null> => {
    const url = `/api/warehouse/get/allCommodities`;
    try {
      const response: AxiosResponse<ApiRes<any>> = await api.get<
        ApiRes<any>
      >(url);
      return response.data.data;
    } catch (error) {
      if (error instanceof AxiosError) {
        console.error('Error fetching  warehouses:', error?.response?.data.error);
      } else {
        // console.log(error);
      }
      return null;
    }
  },

  getPledgeCount: async (): Promise<any | null> => {
    const url = `/api/admin/post-harvest-loan`;
    try {
      const response: AxiosResponse<ApiRes<any>> = await api.get<
        ApiRes<any>
      >(url);
      return response.data.data;
    } catch (error) {
      if (error instanceof AxiosError) {
        console.error('Error fetching  warehouses:', error?.response?.data.error);
      } else {
        // console.log(error);
      }
      return null;
    }
  },

  getUsers: async (): Promise<any | null> => {
    const url = `/api/admin/get-Userlist`;
    try {
      const response: AxiosResponse<ApiRes<any>> = await api.get<
        ApiRes<any>
      >(url);
      return response.data.data;
    } catch (error) {
      if (error instanceof AxiosError) {
        console.error('Error fetching  warehouses:', error?.response?.data.error);
      } else {
        // console.log(error);
      }
      return null;
    }
  },

  getAllWarehousesForOwner: async (page: number = 1, limit: number = 10): Promise<{data: Warehouse[], meta: any} | null> => {
    const url = `/api/warehouse/owner`;
    try {
      const response: AxiosResponse<ApiRes<Warehouse[]>> = await api.get<
        ApiRes<Warehouse[]>
      >(url, {
        params: {
          page,
          limit
        }
      });
      
      // Return both the data and metadata for pagination
      return {
        data: response.data.data,
        meta: response.data.meta || {
          currentPage: page,
          totalPages: 1,
          totalItems: response.data.data?.length || 0,
          pageSize: limit
        }
      };
    } catch (error: any) {
      logger.error('Error fetching all warehouses:', error?.response?.data);
      return null;
    }
  },

  getAllWarehousesForManager: async (page: number = 1, limit: number = 10): Promise<{data: Warehouse[], meta: any} | null> => {
    const url = `/api/warehouse/manager-wh`;
    try {
      const response: AxiosResponse<ApiRes<Warehouse[]>> = await api.get<
        ApiRes<Warehouse[]>
      >(url, {
        params: {
          page,
          limit
        }
      });
      
      // Return both the data and metadata for pagination
      return {
        data: response.data.data,
        meta: response.data.meta || {
          currentPage: page,
          totalPages: 1,
          totalItems: response.data.data?.length || 0,
          pageSize: limit
        }
      };
    } catch (error: any) {
      logger.error('Error fetching all warehouses:', error);
      return null;
    }
  },

  getWarehouseByLatLong: async (
    lat: number,
    long: number,
  ): Promise<Warehouse[] | null> => {
    const url = `/api/warehouse/fetchWarehouseBylatlongkm`;
    try {
      const response: AxiosResponse<ApiRes<Warehouse[]>> = await api.get<
        ApiRes<Warehouse[]>
      >(url, { params: { lat, long } });
      return response.data.data;
    } catch (error) {
      console.error(
        `Error fetching warehouse at lat: ${lat}, long: ${long}`,
        error,
      );
      return null; // or handle error as needed
    }
  },

  searchWarehouses: async (params: {
    locality_area?: string;
    landmark?: string;
    pincode?: string;
    city?: string;
    State?: string;
    mobile_number?: string;
    bags?: number;
    weight?: string;
    commodity_name?: string;
  }): Promise<Warehouse[] | null> => {
    const url = `/api/warehouse/search`;
    const searchParams = new URLSearchParams(params as any).toString();
    // console.log(`${url}?${searchParams}`);

    try {
      const response: AxiosResponse<ApiRes<Warehouse[]>> = await api.get<
        ApiRes<Warehouse[]>
      >(`${url}?${searchParams}`);
      return response.data.data;
    } catch (error) {
      console.error('Error searching warehouses:', error);
      return null;
    }
  },
  updateItemsInWarehouse: async (
    data: AddCommodity,
    id: string,
  ): Promise<AxiosResponse<ApiResponse>> => {
    // console.log("data in add commodity api :", data);

    try {
      const url = `/api/warehouse/commodity/${id}`;
      // console.log(url);
      const response = await api.put<ApiResponse>(url, data);
      return response.data.data;
    } catch (error) {
      throw error;
    }
  },

  AddRating: async (
    rating: number,
    warehouseId: string,
  ): Promise<AxiosResponse<ApiResponse>> => {
    // console.log("data in add commodity api :", {
    //   warehouseId,
    //   rating
    // });

    try {
      const url = `/api/warehouse/rating`;
      const response = await api.post<ApiResponse>(url, {
        warehouseId,
        rating
      });
      return response.data.data;
    } catch (error: any) {
      // console.log(error.response.data.error);
      throw error;
    }
  },

  AddBank: async (
    banks: string,
    warehouseId: string,
  ): Promise<AxiosResponse<ApiResponse>> => {
    // console.log("data in add commodity api :", {
    //   warehouseId,
    //   banks
    // });

    try {
      const url = `/api/warehouse/banks/${warehouseId}`;
      // console.log({
      //   "bankAccount": banks
      // });

      const response = await api.put<ApiResponse>(url, {
        "bankAccount": banks
      });
      return response?.data?.data;
    } catch (error: any) {
      // console.log('[AddBank-error]',error?.response.data);
      throw error;
    }
  },

  FETCH_ALL_WAREHOUSES_BY_WAREHOUSE_OWNER_ID: (
    id: string,
  ): Promise<AxiosResponse<ApiResponse>> => {
    const url = `/api/warehouse/owner/${id}`;
    return api.get<ApiResponse>(url);
  },
};


// Shipping API
const shippingApi = {
  addShipping: (
    warehouseId: string,
    bookingId: string,
    data: any,
  ): Promise<AxiosResponse<ApiResponse>> => {
    const url = `/api/shipping/${warehouseId}/${bookingId}`;
    console.log("url", url);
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

  updateShipping: (
    id: string,
    data: any,
  ): Promise<AxiosResponse<ApiResponse>> => {
    const url = `/api/shipping/update/${id}`;
    // console.log(url);

    return api.put<ApiResponse>(url, data);
  },

  getShippingDetailsByWithdrawlId: (
    withdrawlId: string,
  ): Promise<AxiosResponse<ApiResponse>> => {
    const url = `/api/shipping/${withdrawlId}`;
    return api.get<ApiResponse>(url);
  },
};

const GradeAndDeposit = {
  addDeposit: async (payload: addDeposit) => {
    // console.log("add deposit", payload)
    try {
      const url = `/api/deposit/add`;
      const response = await api.post<ApiResponse>(url, payload);
      // console.log(response.data, "hoohoo");
    } catch (error: any) {
      // console.log(error.response.data);

      throw error;
    }
  },
  get_deposit_by_status: (
    status: string,
  ): Promise<AxiosResponse<ApiResponse>> => {
    const url = `/api/deposit/status/${status}`;
    return api.get<ApiResponse>(url);
  },
  get_deposit_by_deposit_Id: async (
    id: string,
  ): Promise<AxiosResponse<ApiResponse>> => {
    const url = `/api/deposit/${id}`;
    return api.get<ApiResponse>(url);
  },
  add_grade: async (
    id: string,
    assignerName: string,
    gradeDate: string,
    foreignMatter: number,
    otherFoodGrain: number,
    other: number,
    damagedGrain: number,
    immatureGrain: number,
    weevilledGrain: number,
    grade: string,
  ): Promise<AxiosResponse<ApiResponse>> => {
    try {
      // console.log(id, assignerName, gradeDate, otherFoodGrain, other, foreignMatter, damagedGrain, grade, immatureGrain, weevilledGrain, 2020);

      const url = `/api/grade/add/${id}`;
      // console.log(url);

      const response = await api.put<ApiResponse>(url, {
        assignerName: assignerName,
        gradeDate: gradeDate,
        // "images": [

        // ],
        foreignMatter: foreignMatter,
        otherFoodGrain: otherFoodGrain,
        other: other,
        damagedGrain: damagedGrain,
        immatureGrain: immatureGrain,
        weevilledGrain: weevilledGrain,
        grade: grade,
      });
      // console.log(response.data.message);
      return response.data.message;
    } catch (error) {
      if (error instanceof AxiosError) {
        // console.log(error.response?.data);
      }
      throw error;
    }
  },
  get_deposit: async (page: number = 1, limit: number = 10): Promise<{data: addDeposit[], meta: any}> => {
    try {
      const url = `/api/deposit/`;
      const response = await api.get<ApiRes<addDeposit[]>>(url, {
        params: {
          page,
          limit
        }
      });
      
      // Return both data and pagination metadata
      return {
        data: response.data.data,
        meta: response.data.meta || {
          currentPage: page,
          totalPages: 1,
          totalItems: response.data.data?.length || 0,
          pageSize: limit
        }
      };
    } catch (error) {
      logger.error('Error fetching deposits:', error);
      throw error;
    }
  },
  get_grading: async (): Promise<GradingDetails[]> => {
    try {
      const url = `/api/grade/fetch-all`;
      const response = await api.get<ApiResponse>(url);
      return response.data.data;
    } catch (error) {
      throw error;
    }
  },
  get_deposit_farmer: async (page: number = 1, limit: number = 10): Promise<{data: addDeposit[], meta: any}> => {
    try {
      const url = `/api/deposit/farmer`;
      const response = await api.get<ApiRes<addDeposit[]>>(url, {
        params: {
          page,
          limit
        }
      });
      
      // Return both data and pagination metadata
      return {
        data: response.data.data,
        meta: response.data.meta || {
          currentPage: page,
          totalPages: 1,
          totalItems: response.data.data?.length || 0,
          pageSize: limit
        }
      };
    } catch (error) {
      logger.error('Error fetching farmer deposits:', error);
      throw error;
    }
  }
};
const Booking = {
  get_all_bookings: async (page: number = 1, limit: number = 10): Promise<{data: FarmerBooking[], meta: any}> => {
    try {
      const url = `/api/booking/owner-warehouses/all-bookings`;
      // const url = `/api/booking/all-bookings`;
      const response = await api.get<ApiRes<FarmerBooking[]>>(url, {
        params: {
          page,
          limit
        }
      });
      
      // Return both data and pagination metadata
      return {
        data: response.data.data,
        meta: response.data.meta || {
          currentPage: page,
          totalPages: 1,
          totalItems: response.data.data?.length || 0,
          pageSize: limit
        }
      };
    } catch (error) {
      logger.error('Error fetching bookings:', error);
      throw error;
    }
  },
  get_all_bookings_farmer: async (page: number = 1, limit: number = 10): Promise<{data: FarmerBooking[], meta: any}> => {
    try {
      const url = `/api/booking`;

      const response = await api.get<ApiRes<FarmerBooking[]>>(url, {
        params: {
          page,
          limit
        }
      });
      
      // Return both data and pagination metadata
      return {
        data: response.data.data,
        meta: response.data.meta || {
          currentPage: page,
          totalPages: 1,
          totalItems: response.data.data?.length || 0,
          pageSize: limit
        }
      };
    } catch (error) {
      logger.error('Error fetching farmer bookings:', error);
      throw error;
    }
  },
  get_bookings_by_booking_id: async (id: string): Promise<FarmerBooking[]> => {
    console.log(id);

    try {
      const url = `api/booking/booking/${id}`;
      const response = await api.get<ApiRes<FarmerBooking[]>>(url);
      console.log("res1",response);
      return response.data.data;
    } catch (error: any) {
      console.log(error);
      throw error;
    }
  },
  get_bookings_by_bookingid: async (id: string): Promise<FarmerBooking> => {
    // console.log(id, 'bessing');

    try {
      const url = `api/booking/bookingId?bookingId=${id}`;
      const response = await api.get<ApiRes<FarmerBooking>>(url);
      return response.data.data;
    } catch (error: any) {
      // console.log(error);
      throw error;
    }
  },
  accept_booking: async (id: string) => {
    const token = await getToken();
    try {
      const url = `api/booking/${id}/accept`;
      const response = await api.put<ApiResponse>(url, {
        acceptedBy: token,
      });
      // console.log(response);
    } catch (error) {
      if (error instanceof AxiosError) {
        console.error("Axios error: ", error.message);
        console.error("Response data: ", error.response?.data);
        console.error("Status: ", error.response?.status);
        Toast.show({
          type: 'error',
          text1: "An error occured !",
          text2: error.response?.data?.error
        })
      } else {
        console.error("Unknown error: ", error);
        Toast.show({
          type: 'error',
          text1: "An error occured !",
          //text2:error.response?.data?.error
        })
      }
      throw error;
    }
  },
  reject_booking: async (id: string, reason: string) => {
    const token = await getToken();
    try {
      const url = `api/booking/${id}/reject`;

      const response = api.put<ApiResponse>(url, {
        rejectedBy: token,
        reasonOfRejected: reason,
      });
      // console.log(response);
    } catch (error) {
      if (error instanceof AxiosError) {
        console.error("Axios error: ", error.message);
        console.error("Response data: ", error.response?.data);
        console.error("Status: ", error.response?.status);
        Toast.show({
          type: 'error',
          text1: "An error occured !",
          text2: error.response?.data?.error
        })
      } else {
        console.error("Unknown error: ", error);
        Toast.show({
          type: 'error',
          text1: "An error occured !",
          //text2:error.response?.data?.error
        })
      }
      // // console.log(error, 1);
      throw error;
    }
  },

  cancel_booking: async (
    id: string,
    reason: string,
  ): Promise<AxiosResponse<ApiResponse>> => {
    const url = `/api/booking/cancel/${id}`;
    try {
      const res = await api.post<ApiResponse>(url, {
        reason: reason,
      });
      return res.data.data;
    } catch (err) {
      throw err;
    }
  },
  create_booking: async (
    id: string,
    data: ICreateBooking,
  ): Promise<any> => {

    const url = `/api/booking/farmer/${id}`;
    // console.log('[url]', url)
    // console.log('[payload]', data)
    try {
      const res = await api.post<ApiResponse>(url, data);
      return res.data.data;
    } catch (err) {
      Toast.show({
        type: "error",
        text1: "Oops",
        text2: (err as AxiosError<ErrorResponse>).response?.data?.error
      })
      throw err;
    }
  },
};

const Weighbridge = {
  get_all_details: async (): Promise<WeighbridgeDetails[]> => {
    try {
      const url = `api/weighbridge`;
      const response = await api.get<ApiResponse>(url);
      return response.data.data;
    } catch (error) {
      throw error;
    }
  },
  add_details: async (
    booking_id: string,
    gross_weight: string,
    gross_weight_unit: string,
    tore_weight: string,
    tore_weight_unit: string,
    time: string,
    truck_number?: string,
    driver_name?: string,
  ) => {
    const today = new Date().toISOString().substring(0, 10).replaceAll('-', '');
    try {
      const url = `api/weighbridge/add`;
      const response = await api.post<ApiResponse>(url, {
        bookingId: booking_id,
        today_date: today,
        time: time,
        gross_weight: gross_weight,
        gross_weight_unit: gross_weight_unit,
        tore_weight: tore_weight,
        tore_weight_unit: tore_weight_unit,
        truck_number: 'MH 47A\n2345',
        driver_name: 'Arjun',
      });
      // console.log('12==wre',response.data);
    } catch (error) {
      if (error instanceof AxiosError) {
        console.error("Axios error: ", error.message);
        console.error("Response data: ", error.response?.data);
        console.error("Status: ", error.response?.status);
        Toast.show({
          type: 'error',
          text1: "An error occured !",
          text2: error.response?.data?.error,
          visibilityTime: 4000

        })
      } else {
        console.error("Unknown error: ", error);
        Toast.show({
          type: 'error',
          text1: "An error occured !",
          //text2:error.response?.data?.error
        })
      }
      // console.log(error, 1);
      throw error;
    }
  },
};

const Withdrawalapi = {
  get_all_withdrawal: async (): Promise<WithdrawalDetails[]> => {
    try {
      const url = `api/shipping/getWithdrawl`;
      const response = await api.get<ApiResponse>(url);
      return response.data.data;
    } catch (error) {
      throw error;
    }
  },
  add_shipping: async (payload: addShipping, params: addShippingParams) => {
    // console.log("Withdrawal payload : ", payload);

    try {
      const url = `api/shipping/${params.warehouse_id?._id}/${params.booking_id}`;
      console.log("urlllll",url);
      const response = await api.post<ApiResponse>(url, payload);
      // console.log(response.data.message);
    } catch (error) {
      if (error instanceof AxiosError) {
        console.error("Axios error: ", error.message);
        console.error("Response data: ", error.response?.data);
        console.error("Status: ", error.response?.status);
        Toast.show({
          type: 'error',
          text1: "An error occured !",
          text2: error.response?.data?.error,
          visibilityTime: 4000

        })
      } else {
        console.error("Unknown error: ", error);
        Toast.show({
          type: 'error',
          text1: "An error occured !",
          //text2:error.response?.data?.error
        })
      }
      // console.log(error, 1);
      throw error;
    }
  },
  sendOTP: async (phone: string) => {
    try {
      const url = `api/shipping/send-otp`;
      // console.log(url, phone, 11);
      const response = await api.post<ApiResponse>(url, { phone: phone });
    } catch (error) {
      // console.log(error, 1);
      throw error;
    }
  },
  verifyOTP: async (otp: string, phone: string) => {
    try {
      const url = `api/shipping/verify-otp`;
      const response = await api.post<ApiResponse>(url, {
        phone: phone,
        otp: otp,
      });
      if (response.status === 200) {
        return response.data;
      }
      return false;
    } catch (error: any) {
      return error.response.data.error
      throw error;
    }
  },
};
const DashboardData = async (timeLine: string) => {
  const base = 'api/booking/';
  const filter = `?filter=${timeLine.split(" ").join("")}`
  try {
    const url1 = base + `current-booking/count` + filter;
    const url2 = base + 'total-booking/count' + filter;
    const url3 = base + 'totalGoods-count' + filter;
    const url4 = base + `pending-count` + filter;
    const url5 = base + `accepted-count` + filter;
    const url6 = base + 'rejected-count' + filter;
    const response1 = await api.get<ApiResponse>(url1);
    const response2 = await api.get<ApiResponse>(url2);
    const response3 = await api.get<ApiResponse>(url3);
    const response4 = await api.get<ApiResponse>(url4);
    const response5 = await api.get<ApiResponse>(url5);
    const response6 = await api.get<ApiResponse>(url6);
    // // console.log(url1, url2, url3, url4, url5, url6);

    return [
      response1.data.data,
      response2.data.data,
      response3.data.data + ' MT',
      response4.data.data,
      response5.data.data,
      response6.data.data,
    ];
  } catch (error) {
    throw error;
  }
};
const DashboardGraph = async (timeLine: string) => {
  try {
    const url = `current-booking/count?filter=${timeLine}`;
    const response = await api.get<ApiResponse>(url);
    return response.data.data;
  } catch (error) {
    throw error;
  }
}

const InvoiceApi = {
  get_all_invoice: async (): Promise<Invoice[]> => {
    console.log('[API] Fetching all invoices from /api/invoice/fetch-all');
    try {
      const url = `/api/invoice/fetch-all`;
      const response = await api.get<ApiRes<Invoice[]>>(url);
      console.log('[API] get_all_invoice response status:', response.status);
      console.log('[API] get_all_invoice data count:', response.data.data?.length || 0);
      return response.data.data;
    } catch (error: any) { // Type cast error for debugging purposes
      console.error('[API] Error in get_all_invoice:', error);
      if (error.response) {
        console.error('[API] Error response:', error.response.status, error.response.data);
      }
      throw error;
    }
  },
  get_all_invoice_and_bill: async (params: any = {}, page: number = 1, limit: number = 10): Promise<{data: Invoice[], meta: any}> => {
    // Add pagination parameters to existing params
    const paginatedParams = {
      ...params,
      page,
      limit
    };
    
    const searchParams = new URLSearchParams(paginatedParams as any).toString();
    try {
      const url = `/api/invoice/fetch-invoice-bill`;
      const response = await api.get<ApiRes<Invoice[]>>(`${url}?${searchParams}`);
      
      // Return both data and pagination metadata
      return {
        data: response.data.data,
        meta: response.data.meta || {
          currentPage: page,
          totalPages: 1,
          totalItems: response.data.data?.length || 0,
          pageSize: limit
        }
      };
    } catch (error) {
      logger.error('Error fetching invoices and bills:', error);
      throw error;
    }
  },
  get_invoice_by_invoice_id: async (id: string): Promise<Invoice[]> => {
    console.log('[API] Fetching invoice by ID from api/invoice/fetchOne/', id);
    try {
      const url = `api/invoice/fetchOne/${id}`;
      const response = await api.get<ApiRes<Invoice[]>>(url);
      console.log('[API] get_invoice_by_invoice_id response status:', response.status);
      console.log('[API] get_invoice_by_invoice_id data count:', response.data.data?.length || 0);
      
      // Log full response for debugging
      console.log('[API] Full response:', JSON.stringify(response.data, null, 2));

      return response.data.data;
    } catch (error: any) { // Type cast error for debugging purposes
      console.error('[API] Error in get_invoice_by_invoice_id:', error);
      if (error.response) {
        console.error('[API] Error response:', error.response.status, error.response.data);
      }
      throw error;
    }
  },
  mark_as_paid: async (id: string) => {
    try {
      const url = `api/invoice/mark/${id}`;
      const response = await api.patch<ApiResponse>(url, {
        status: "paid"
      });
      // console.log(response);
    } catch (error) {
      if (error instanceof AxiosError) {
        console.error("Axios error: ", error.message);
        console.error("Response data: ", error.response?.data);
        console.error("Status: ", error.response?.status);
        Toast.show({
          type: 'error',
          text1: "An error occured !",
          text2: error.response?.data?.error
        })
      } else {
        console.error("Unknown error: ", error);
        Toast.show({
          type: 'error',
          text1: "An error occured !",
          //text2:error.response?.data?.error
        })
      }
      throw error;
    }
  },

  create_invoice: async (
    data: InvoiceDetails,
  ): Promise<Invoice> => {
    const url = `api/invoice/onboard`;
    // console.log(data)
    try {
      const res = await api.post<ApiRes<Invoice>>(url, data);
      // console.log(res.data);

      return res.data.data;
    } catch (err) {
      Toast.show({
        type: "error",
        text1: "Oops",
        text2: (err as AxiosError<ErrorResponse>).response?.data?.error
      })
      throw err;
    }
  },

  create_bill: async (
    data: BillDetails,
  ): Promise<Invoice> => {
    const url = `api/invoice/bill`;
    // console.log(data)
    try {
      const res = await api.post<ApiRes<Invoice>>(url, data);
      // console.log(res.data);

      return res.data.data;
    } catch (err) {
      Toast.show({
        type: "error",
        text1: "Oops",
        text2: (err as AxiosError<ErrorResponse>).response?.data?.error
      })
      throw err;
    }
  },

  get_all_invoice_farmer: async () => {
    const url = '/api/invoice/farmer-invoices'
    console.log('[API] Fetching farmer invoices from:', url);
    try {
      const res = await api.get(url);
      console.log('[API] Farmer invoices response status:', res.status);
      console.log('[API] Farmer invoices data structure:', Object.keys(res.data));
      console.log('[API] Farmer invoices count:', res.data.invoices?.length || 0);
      
      if (!res.data.invoices) {
        console.error('[API] No invoices property in response:', res.data);
        return [];
      }
      
      return res.data.invoices;
    } catch (error: any) {
      console.error('[API] Error fetching farmer invoices:', error);
      if (error.response) {
        console.error('[API] Error response:', error.response.status, error.response.data);
      }
      throw error;
    }
  },
  get_all_bills_farmer: async () => {
    const url = '/api/invoice/farmer-bills'
    console.log('[API] Fetching farmer bills from:', url);
    try {
      const res = await api.get(url);
      console.log('[API] Farmer bills response status:', res.status);
      console.log('[API] Farmer bills data structure:', Object.keys(res.data));
      console.log('[API] Farmer bills count:', res.data.invoices?.length || 0);
      
      if (!res.data.invoices) {
        console.error('[API] No invoices property in response:', res.data);
        return [];
      }
      
      return res.data.invoices;
    } catch (error: any) {
      console.error('[API] Error fetching farmer bills:', error);
      if (error.response) {
        console.error('[API] Error response:', error.response.status, error.response.data);
      }
      throw error;
    }
  }
};

const getNotification = async () => {
  try {
    const url = `/api/notification`;
    const response = await api.get<ApiRes<Notification[]>>(url);
    // console.log(response.data.data);
    return response.data.data;
  } catch (error) {
    if (error instanceof AxiosError) {
      // console.log(error.response?.data.error);
      throw error.response?.data.error
    } else {
      // console.log(error);
      // console.log('An error occurred!');
      throw 'An error occurred!';
    }
  }
}

export const Mark_as_read = async (id: string) => {
  try {
    const url = `/api/notification/update-status?id=${id}`
    const response = await api.patch<ApiRes<Notification[]>>(url, {
      messageStatus: "read"
    });
    return response.data.data;
  } catch (error) {
    throw error
  }
}

// Interface for loan application
interface LoanApplicationBody {
  warehouseName: string;
  commodity: string;
  quantity: number;
  price: number;
  loanAmount: number;
  [key: string]: any; // For any additional fields
}

const applyLoan = async (body: LoanApplicationBody) => {
  try {
    const url = '/api/loan/apply';
    const response = await api.post<ApiRes<any>>(url, body);
    return response;
  } catch (error) {
    if (error instanceof AxiosError) {
      // console.log(error.response?.data.error);
      Toast.show({
        type: 'error',
        text1: 'oops!',
        text2: error.response?.data.error
      })
      throw error.response?.data.error;
    } else {
      // console.log(error);
      // console.log('An error occurred!');
      throw 'An error occurred!';
    }
  }
};

const getLoansSummary = async () => {
  try {
    const url = '/api/loan/get-loan-summary';
    const response = await api.get<ApiRes<any>>(url);
    return response.data;
  } catch (error) {
    if (error instanceof AxiosError) {
      // console.log(error.response?.data.error);
      throw error.response?.data.error;
    } else {
      // console.log(error);
      // console.log('An error occurred!');
      throw 'An error occurred!';
    }
  }
};

const getLoansStatus = async () => {
  try {
    const url = '/api/loan/get-loan-status';
    const response = await api.get<ApiRes<any>>(url);
    return response.data;
  } catch (error) {
    if (error instanceof AxiosError) {
      // console.log(error.response?.data.error);
      throw error.response?.data.error;
    } else {
      // console.log(error);
      // console.log('An error occurred!');
      throw 'An error occurred!';
    }
  }
};

const getLoanRequests = async () => {
  try {
    const url = '/api/loan/all-loans';
    const response = await api.get<ApiRes<any>>(url);
    return response.data;
  } catch (error) {
    if (error instanceof AxiosError) {
      // console.log(error.response?.data.error);
      throw error.response?.data.error;
    } else {
      // console.log(error);
      // console.log('An error occurred!');
      throw 'An error occurred!';
    }
  }
};

// Interface for loan request actions
interface LoanRequestActionBody {
  status?: string;
  message?: string;
  [key: string]: any; // For any additional fields
}

const rejectLoanRequests = async (body: LoanRequestActionBody, loanId: string) => {
  try {
    const url = `/api/loan/reject-loan/${loanId}`;
    const response = await api.put<ApiRes<any>>(url, body);
    return response.data;
  } catch (error) {
    if (error instanceof AxiosError) {
      // console.log(error.response?.data.error);
      throw error.response?.data.error;
    } else {
      // console.log(error);
      // console.log('An error occurred!');
      throw 'An error occurred!';
    }
  }
};

const acceptLoanRequests = async (body: LoanRequestActionBody, loanId: string) => {
  try {
    const url = `/api/loan/accept-loan/${loanId}`;
    const response = await api.put<ApiRes<any>>(url, body);
    return response.data;
  } catch (error) {
    if (error instanceof AxiosError) {
      // console.log(error.response?.data.error);
      throw error.response?.data.error;
    } else {
      // console.log(error);
      // console.log('An error occurred!');
      throw 'An error occurred!';
    }
  }
};

const SendMlmessage = async (bookingId: string) => {
  try {
    const url = `/api/shipping/fetch-booking`;
    const response = await api.post<ApiRes<any>>(url, {
      "bookingId": bookingId
    });
    return response.data;
  } catch (error) {
    if (error instanceof AxiosError) {
      // console.log(error.response?.data.message);
      throw error.response?.data.message;
    } else {
      // console.log(error);
      // console.log('An error occurred!');
      throw 'An error occurred!';
    }
  }
};

const AddCommodityAdmin = async (name: string, bagSize: string[]) => {
  try {
    const url = `/api/commodity/add-commodity`;
    const response = await api.post<ApiRes<any>>(url, {
      "name": name,
      "bags": bagSize
    });
    return response.data;
  } catch (error) {
    if (error instanceof AxiosError) {
      // console.log(error.response?.data.message);
      throw error.response?.data.message;
    } else {
      // console.log(error);
      // console.log('An error occurred!');
      throw 'An error occurred!';
    }
  }
};

const editCommodityAdmin = async (id: string, name: string, bagSize: string[]) => {
  try {
    // console.log(id, name, bagSize)
    const url = `/api/commodity/edit-commodity/${id}`;
    const response = await api.patch<ApiRes<any>>(url, {
      name: name,
      bags: bagSize,
    });
    return response.data;
  } catch (error) {
    if (error instanceof AxiosError) {
      // console.log(error.response?.data.message);
      throw error.response?.data.message;
    } else {
      // console.log(error);
      // console.log('An error occurred!');
      throw 'An error occurred!';
    }
  }
};

const AddBagsizeAdmin = async (id: string, bagSize: string[]) => {
  try {
    const url = `/api/commodity/add-bag/${id}`;
    const response = await api.post<ApiRes<any>>(url, {
      "bags": bagSize
    });
    return response.data;
  } catch (error) {
    if (error instanceof AxiosError) {
      // console.log(error.response?.data.message);
      throw error.response?.data.message;
    } else {
      // console.log(error);
      // console.log('An error occurred!');
      throw 'An error occurred!';
    }
  }
};

const getallCommodity = async () => {
  const url = '/api/commodity/fetch-all'

  try {
    const response = await api.get<ApiRes<any>>(url);
    return response.data.data;
  } catch (error: any) {
    // console.log(error.response.data.error);
    throw error;
  }
}



const getallBookings = async (page: number = 1, limit: number = 10): Promise<{data: any[], meta: any}> => {
  const url = '/api/admin/get-all-bookings'

  try {
    const response = await api.get<ApiRes<any[]>>(url, {
      params: {
        page,
        limit
      }
    });
    
    // Return both data and pagination metadata
    return {
      data: response.data.data,
      meta: response.data.meta || {
        currentPage: page,
        totalPages: 1,
        totalItems: response.data.data?.length || 0,
        pageSize: limit
      }
    };
  } catch (error: any) {
    // console.log(error.response.data.error);
    throw error;
  }
}

// const getallWarehousesForFarmer = async () => {
//   const url = '/api/admin/get-all-bookings'

//   try {
//     const response = await api.get<ApiRes<Bookings[]>>(url);
//     return response.data.data;
//   } catch (error: any) {
//     // console.log(error.response.data.error);
//     throw error;
//   }
// }

const searchWarehousesForFarmer = async (city: string, total_capacity: number, state: string, facilities:string) => { // total_capacity: number,
  const params = new URLSearchParams();

  if (city) params.append("city", city);
  if (total_capacity) params.append("total_capacity", `${total_capacity}`);
  if (state) params.append("State", state);
  if (facilities) params.append("Facilities", facilities);

  const url = `/api/warehouse/search?${params.toString()}`;
  try {
    const response = await api.get<ApiRes<Warehouse[]>>(url, {
      headers: {
        Authorization: `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJkYXRhIjp7Il9pZCI6IjY3NTE3YTg3ZDczZTg0YTVmOTI5ZDc5YyIsImVtYWlsIjoicmF1bmFrbWFyMjAwNUBnbWFpbC5jb20iLCJyb2xlIjoiV2FyZWhvdXNlIG93bmVyIiwiZmlyc3ROYW1lIjoiUmF1bmFrIEt1bWFyICIsImxhc3ROYW1lIjoiU2luZ2gifSwiaWF0IjoxNzM4MjYyNDc4LCJleHAiOjE3MzgzNDg4Nzh9.OF5b7X7rDuDHOY6zPtpy1AA0FX0xtAJxCbcH7vOOTew`,
      },
    });
    return response.data.data;
  } catch (error: any) {
    // console.log(error.response?.data?.error || 'Error searching warehouses');
    throw error;
  }
};

const getallusers = async (page: number = 1, limit: number = 10): Promise<{data: User[], meta: any}> => {
  const url = '/api/admin/getAll/users';
  const token = await getToken();
  
  try {
    const response = await api.get<ApiRes<User[]>>(url, {
      params: {
        page,
        limit
      }
    });
    
    // Return both data and pagination metadata
    return {
      data: response.data.data,
      meta: response.data.meta || {
        currentPage: page,
        totalPages: 1,
        totalItems: response.data.data?.length || 0,
        pageSize: limit
      }
    };
  } catch (error: any) {
    logger.error('Error fetching users:', error);
    throw error;
  }
}

const updateUserStatus = async (userId: string, status: string) => {
  try {
    const token = await getToken();
    console.log('Updating user status:', { userId, status });

    const config: AxiosRequestConfig = {
      headers: { Authorization: `Bearer ${token}` },
    };

    const url = `/api/admin/update-user-status/${userId}`;
    console.log('Request URL:', url);

    // Create the request body based on the selected status
    const isActive = status === 'Active';
    const requestBody = {
      isActive: isActive
    };
    console.log('Request Body:', requestBody);

    const response = await api.put<ApiResponse>(
      url,
      requestBody,
      config
    );

    console.log('Update user status response:', response.data);
    return response.data;
  } catch (error: unknown) {
    // Log the full error to inspect the response
    console.error('Error updating user status:', error);
    if (error && typeof error === 'object' && 'response' in error) {
      // If the server responded, log the response details
      const axiosError = error as AxiosError<any>;
      console.error('Error response:', axiosError.response?.data);
    }
    throw error;
  }
};

const AdminSideUpdateBank = async (bankId: string, status: string) => {
  try {
    const token = await getToken();
    // console.log('Token:', token);

    const config: AxiosRequestConfig = {
      headers: { Authorization: `Bearer ${token}` },
    };

    const url = `/api/admin/all-bank-users/${bankId}`;
    // console.log('Request URL:', url);

    // // Log the request body to verify it's correct
    // // console.log(status === 'Active')
    const requestBody = {
      status: status  // === 'Active' // status.toLowerCase(), // Ensure status is lowercase ("active" or "inactive")
    };

    // console.log('Token:', token, "bankId", bankId, "status", status);
    const response = await api.put<ApiResponse>(
      url,
      requestBody,
      config
    );

    return response.data;
  } catch (error: unknown) {
    // Log the full error to inspect the response
    console.error('Error:', error);
    if (error && typeof error === 'object' && 'response' in error) {
      // If the server responded, log the response details
      console.error('Error Response:', (error as any).response);
    }
    return error;
  }
};


// const AdminSideUpdateBank = async (bankId: string, status: string) => {
//   try {
//     const token = await getToken();
//     // console.log('Token:', token, "bankId", bankId, "status", status);

//     const config: AxiosRequestConfig = {
//       headers: { Authorization: `Bearer ${token}` },
//     };

//     const url = `/api/admin/update-bank-status/`;
//     // console.log('Request URL:', url);

//     // // Log the request body to verify it's correct
//     // // console.log(status === 'Active')
//     const requestBody = {
//       bankId: bankId,
//       isActive: status === 'Active' // status.toLowerCase(), // Ensure status is lowercase ("active" or "inactive")
//     };
//     // console.log('Request Body:', requestBody);

//     const response = await api.put<ApiResponse>(
//       url,
//       requestBody,
//       config
//     );

//     return response.data;
//   } catch (error) {
//     // Log the full error to inspect the response
//     console.error('Error:', error);
//     if (error.response) {
//       // If the server responded, log the response details
//       console.error('Error Response:', error.response);
//     }
//     return error;
//   }
// }

// const updateUserStatus = async (userId: string, status: string) => {
//   try {
//     const token = await getToken();
//     // console.log('Token:', token);

//     const config: AxiosRequestConfig = {
//       headers: { Authorization: `Bearer ${token}` },
//     };

//     const url = `/api/admin/update-user-status/${userId}`;
//     // console.log('Request URL:', url);

//     // console.log(status === 'Active')
//     // Log the request body to verify it's correct
//     const requestBody = {
//       isActive: status === 'Active',//status.toLowerCase(), // Ensure status is lowercase ("active" or "inactive")
//     };
//     // console.log('Request Body:', requestBody);

//     const response = await api.put<ApiResponse>(
//       url,
//       requestBody,
//       config
//     );

//     return response.data;
//   } catch (error) {
//     // Log the full error to inspect the response
//     console.error('Error:', error);
//     if (error.response) {
//       // If the server responded, log the response details
//       console.error('Error Response:', error.response);
//     }
//     return error;
//   }
// };

const getallWarehouses = async (page: number = 1, limit: number = 10): Promise<{data: Warehouse[], meta: any}> => {
  const url = '/api/admin/fetchAll-warehouses';

  try {
    const response = await api.get<ApiRes<Warehouse[]>>(url, {
      params: {
        page,
        limit
      }
    });
    
    // Return both data and pagination metadata
    return {
      data: response.data.data,
      meta: response.data.meta || {
        currentPage: page,
        totalPages: 1,
        totalItems: response.data.data?.length || 0,
        pageSize: limit
      }
    };
  } catch (error: any) {
    logger.error('Error fetching warehouses:', error);
    throw error;
  }
}

const addPledge = async (data: any, id: string): Promise<AxiosResponse<ApiResponse>> => {
  // console.log(id);

  const url = `/api/admin/add-bank-user/${id}`;
  return api.put<ApiResponse>(url, data);
}

const getAllBanks = async (): Promise<AxiosResponse<ApiResponse>> => {
  const url = `/api/admin/get-all-banks`;
  return api.get<ApiResponse>(url);
}
const updateBankById = async (id: string, userData: any): Promise<AxiosResponse<ApiRes<User>>> => {
  const url = `/api/admin/update-bank-details/${id}`;
  try {
    const response = await api.put<ApiRes<User>>(url, userData);
    return response;
  } catch (error: any) {
    // console.log(error.response.data.error);
    throw error;
  }
}

const checkEmailExists = async (email: string): Promise<AxiosResponse<ApiResponse>> => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if(email == null){
    throw new Error( 'Email should not be empty'); 
  } else if (!emailRegex.test(email)) {
    throw new Error('Invalid email format');
  }
  const url = `/api/admin/check-email/${(email)}`;
  // // console.log(email)
  try {
    const response = await api.get<ApiResponse>(url);
    return response;
  } catch (error: any) {
    console.error('Error checking email:', error.response?.data?.error || error.message);
    throw error;
  }
};

const getallBankUsers = async () => {
  const url = '/api/admin/all-bank-users'

  try {
    const response = await api.get<ApiRes<User[]>>(url);
    return response.data.data;
  } catch (error: any) {
    // console.log(error.response.data.error);
    throw error;
  }
}

// userId
const updateStatus = async (userId: string) => {
  const url = '/api/admin//update-user-status'

  try {
    const response1 = await api.post<ApiRes<User[]>>(url, {
      userId,
    });

    return response1.data.data;
  } catch (error: any) {
    // console.log(error.response.data.error);
    throw error;
  }
}

const verifyKYC = async (userId: string) => {
  const url = '/api/admin/verify-kyc'

  try {
    const response1 = await api.post<ApiRes<User[]>>(url, {
      userId,
      documentType: "aadharcard",
    });


    const response2 = await api.post<ApiRes<User[]>>(url, {
      userId,
      documentType: "pancard",
    });
    return response2.data.data;
  } catch (error: any) {
    // console.log(error.response.data.error);
    throw error;
  }
}

const UpdateBank = async (status: string) => {
  const url = '/api/admin/update-bank-status'

  try {
    const response1 = await api.put<ApiRes<any>>(url, {
      status
    });

    return response1.data.data;
  } catch (error: any) {
    // console.log(error.response.data.error);
    throw error;
  }
}

const addWarehousebyAdmin = async (data: any): Promise<AxiosResponse<ApiResponse>> => {
  const url = `/api/admin/add-warehouse`;
  return api.post<ApiResponse>(url, data);
}

const addBankbyAdmin = async (name: string, status: string, type: string, ifsc: string): Promise<AxiosResponse<ApiResponse>> => {
  const url = `/api/admin/bank`;
  return api.post<ApiResponse>(url, {
    // "bankName": name,
    // "status": status
    "bankName": name,
    "ifscCode": ifsc,
    "status": status,
    "type": type
  });
}

const getliveWarehouse = async () => {
  const url = '/api/shipping/live-feed'

  try {
    const response = await api.get<ApiRes<any>>(url);
    // console.log(response.data);

    return response.data;
  } catch (error: any) {
    // console.log(error.response.data.error);
    throw error;
  }
}



export {
  authApi,
  warehouseApi,
  shippingApi,
  Booking,
  GradeAndDeposit,
  InvoiceApi,
  Weighbridge,
  Withdrawalapi,
  DashboardData,
  DashboardGraph,
  getNotification,
  applyLoan,
  getLoansSummary,
  getLoansStatus,
  getLoanRequests,
  rejectLoanRequests,
  acceptLoanRequests,
  SendMlmessage,
  getallusers,
  updateUserStatus,
  AdminSideUpdateBank,
  getallWarehouses,
  getallBankUsers,
  verifyKYC,
  getallBookings,
  addPledge,
  getAllBanks,
  updateBankById,
  addWarehousebyAdmin,
  addBankbyAdmin,
  getliveWarehouse,
  UpdateBank,
  AddCommodityAdmin,
  editCommodityAdmin,
  getallCommodity,
  AddBagsizeAdmin,
  searchWarehousesForFarmer,
  checkEmailExists
};
