import { BASE_URL } from '@env';
import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse } from 'axios';
import { ICreateBooking, IUpdateUserRequest, User, Warehouse } from '../types/entities';
import { getToken } from '../utils/auth';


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
interface ApiRes<T> {
  data: T;
  status: number;
  message:string
}
// Authentication API
const authApi = {
  signupByPhone: (phone: string): Promise<AxiosResponse<ApiResponse>> => {
    const url = `/api/auth/signup/phone`;
    return api.post<ApiResponse>(url, {
      phone: '91' + phone,
    });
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
      headers: {Authorization: `Bearer ${token}`},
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
      headers: {Authorization: `Bearer ${token}`},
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
      headers: {Authorization: `Bearer ${token}`},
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
      headers: {Authorization: `Bearer ${token}`},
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
      headers: {Authorization: `Bearer ${token}`},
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
    const url = `/api/auth/signupFarmer`;
    const config: AxiosRequestConfig = {
      headers: {Authorization: `Bearer ${token}`},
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
      headers: {Authorization: `Bearer ${token}`},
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
      headers: {Authorization: `Bearer ${token}`},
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
      headers: {Authorization: `Bearer ${token}`},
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
      headers: {Authorization: `Bearer ${token}`},
    };
    return api.post<ApiResponse>(
      url,
      {
        otp: otp,
      },
      config,
    );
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

  // updateUser: (
  //   id: string,
  //   data: any,
  //   token: string,
  // ): Promise<AxiosResponse<ApiResponse>> => {
  //   const url = `/api/auth/${id}`;
  //   const config: AxiosRequestConfig = {
  //     headers: {Authorization: `Bearer ${token}`},
  //   };
  //   return api.put<ApiResponse>(url, data, config);
  // },
  updateUser:async  (userData : IUpdateUserRequest,token:string): Promise<User> => {
    const url = `/api/auth/update`;
    const config: AxiosRequestConfig = {
      headers: {Authorization: `Bearer ${token}`},
    };
    try{
      const response = await api.put<ApiRes<User>>(url, userData,config);
      return response.data.data;
    }catch(err){
      console.log("Error in useUser : ",err);
      throw new Error('Error fetching user info');
    }
  },

  getUser: async (token : string): Promise<User> => {
    try {
      const url = `/api/auth/fetchUserInfo`;
      const config: AxiosRequestConfig = {
        headers: {Authorization: `Bearer ${token}`},
      };
      const response = await api.get<ApiRes<User>>(url,config);
      return response.data.data;
    } catch (error) {
      throw error;
    }
  },
};

// Warehouse API
const warehouseApi = {
  getAllWarehouses: async (): Promise<string[]> => {
    try {
      const url = `api/warehouse`;
      const response = await api.get<ApiResponse>(url);
      return response.data.data;
    } catch (error) {
      throw error;
    }
  },

  getWarehouseByLatLong: async (lat: number, long: number): Promise<Warehouse[] | null> => {
    const url = `/api/warehouse/fetchWarehouseBylatlongkm`;
    try {
      const response: AxiosResponse<ApiRes<Warehouse[]>> = await api.get<ApiRes<Warehouse[]>>(url, { params: { lat, long } });
      return response.data.data;
    } catch (error) {
      console.error(`Error fetching warehouse at lat: ${lat}, long: ${long}`, error);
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
  }): Promise<Warehouse[] | null> => {
    const url = `/api/warehouse/search`;
    const searchParams = new URLSearchParams(params as any).toString();
    console.log(`${url}?${searchParams}`);
    
    try {
      const response: AxiosResponse<ApiRes<Warehouse[]>> = await api.get<ApiRes<Warehouse[]>>(`${url}?${searchParams}`);
      return response.data.data;
    } catch (error) {
      console.error('Error searching warehouses:', error);
      return null;
    }
  },


  addItemsToWarehouse: (
    data: any,
    token: string,
  ): Promise<AxiosResponse<ApiResponse>> => {
    const url = `/api/auth/warehouse/addItems`;
    const config: AxiosRequestConfig = {
      headers: {Authorization: `Bearer ${token}`},
    };
    return api.post<ApiResponse>(url, data, config);
  },

  updateItemsInWarehouse: (
    data: any,
    token: string,
  ): Promise<AxiosResponse<ApiResponse>> => {
    const url = `/api/auth/warehouse/updateItems`;
    const config: AxiosRequestConfig = {
      headers: {Authorization: `Bearer ${token}`},
    };
    return api.put<ApiResponse>(url, data, config);
  },

  FETCH_ALL_WAREHOUSES_BY_WAREHOUSE_OWNER_ID: (
    id: string,
  ): Promise<AxiosResponse<ApiResponse>> => {
    const url = `/api/warehouse/owner/${id}`;
    return api.get<ApiResponse>(url);
  },

  updateWarehouse: (
    data: any,
    token: string,
  ): Promise<AxiosResponse<ApiResponse>> => {
    const url = `/api/auth/warehouse/update`;
    const config: AxiosRequestConfig = {
      headers: {Authorization: `Bearer ${token}`},
    };
    return api.put<ApiResponse>(url, data, config);
  },

  updatePrice: (
    data: any,
    token: string,
  ): Promise<AxiosResponse<ApiResponse>> => {
    const url = `/api/auth/warehouse/updatePrice`;
    const config: AxiosRequestConfig = {
      headers: {Authorization: `Bearer ${token}`},
    };
    return api.put<ApiResponse>(url, data, config);
  },

  addImagesToWarehouse: (
    data: any,
    token: string,
  ): Promise<AxiosResponse<ApiResponse>> => {
    const url = `/api/auth/warehouse/updateImages`;
    const config: AxiosRequestConfig = {
      headers: {Authorization: `Bearer ${token}`},
    };
    return api.post<ApiResponse>(url, data, config);
  },

  deleteItemFromWarehouse: (
    warehouseId: string,
    itemId: string,
    token: string,
  ): Promise<AxiosResponse<ApiResponse>> => {
    const url = `/api/auth/warehouse/${warehouseId}/items/${itemId}`;
    const config: AxiosRequestConfig = {
      headers: {Authorization: `Bearer ${token}`},
    };
    return api.delete<ApiResponse>(url, config);
  },

  deletePriceFromWarehouse: (
    data: any,
    token: string,
  ): Promise<AxiosResponse<ApiResponse>> => {
    const url = `/api/auth/warehouse/deletePrice`;
    const config: AxiosRequestConfig = {
      headers: {Authorization: `Bearer ${token}`},
      data,
    };
    return api.delete<ApiResponse>(url, config);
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
  addDeposit: (
    bookingId: string,
    depositDate: string,
    slotNumber: number,
    revalidationDate: string,
    expiraryDate: string,
    commodityType: string,
  ): Promise<AxiosResponse<ApiResponse>> => {
    const url = `/api/deposit/add`;
    return api.post<ApiResponse>(url, {
      bookingId: bookingId,
      depositDate: depositDate,
      slotNumber: slotNumber,
      revalidationDate: revalidationDate,
      expiraryDate: expiraryDate,
      commodityType: commodityType,
    });
  },
  get_deposit_by_status: (
    status: string,
  ): Promise<AxiosResponse<ApiResponse>> => {
    const url = `/api/deposit/status/${status}`;
    return api.get<ApiResponse>(url);
  },
  get_deposit_by_deposit_Id: (
    id: string,
  ): Promise<AxiosResponse<ApiResponse>> => {
    const url = `/api/deposit/${id}`;
    return api.get<ApiResponse>(url);
  },
  add_grade: (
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
    const url = `/api/grade/add-grade/${id}`;
    return api.put<ApiResponse>(url, {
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
  },
};
const Booking = {
  get_all_bookings: async (): Promise<string[]> => {
    try {
      const url = `/api/booking/`;
      const response = await api.get<ApiResponse>(url);
      return response.data.data;
    } catch (error) {
      throw error;
    }
  },
  get_bookings_by_booking_id: (
    id: string,
  ): Promise<AxiosResponse<ApiResponse>> => {
    const url = `/api/booking/booking/${id}`;
    return api.get<ApiResponse>(url);
  },
  accept_booking: (id: string, token: string) => {
    try {
      const url = `api/booking/${id}/accept`;
      console.log(url);
      const response = api.put<ApiResponse>(url, {
        acceptedBy: token,
      });
      console.log(response);
    } catch (error) {
      console.log(error, 1);
      throw error;
    }
  },
  reject_booking: (id: string, token: string, reason: string) => {
    try {
      const url = `api/booking/${id}/reject`;
      console.log(url);
      const response = api.put<ApiResponse>(url, {
        rejectedBy: token,
        reasonOfRejected: reason,
      });
      console.log(response);
    } catch (error) {
      console.log(error, 1);
      throw error;
    }
  },

  get_all_bookings_farmer: async (): Promise<string[]> => {
    try {
      const url = `/api/booking/farmer/allData`;
      const response = await api.get<ApiResponse>(url);
      return response.data.data;
    } catch (error) {
      throw error;
    }
  },

  create_booking:async (
    token:string,
    id : string,
    data : ICreateBooking
  ): Promise<AxiosResponse<ApiResponse>> => {
    const config: AxiosRequestConfig = {
      headers: {Authorization: `Bearer ${token}`},
    };
    const url = `/api/booking/booking/farmer/${id}`;
    const res =  await api.post<ApiResponse>(url,data,config);
    return res.data.data;
  },
};

const Weighbridge = {
  get_all_details: async (): Promise<string[]> => {
    try {
      const url = `api/weighbridge`;
      const response = await api.get<ApiResponse>(url);
      return response.data.data;
    } catch (error) {
      throw error;
    }
  },
  add_details: (
    booking_id: string,
    gross_weight: string,
    gross_weight_unit: string,
    tore_weight: string,
    tore_weight_unit: string,
  ) => {
    try {
      const url = `api/weighbridge/add`;
      console.log(url);
      const response = api.post<ApiResponse>(url, {
        booking_id: booking_id,
        today_date: "2024-05-29T00:00:00.000Z",
        time: "2024-05-29T00:00:00.000Z",
        gross_weight: gross_weight,
        gross_weight_unit: gross_weight_unit,
        tore_weight: tore_weight,
        tore_weight_unit: tore_weight_unit,
      });
      console.log(response);
    } catch (error) {
      console.log(error, 1);
      throw error;
    }
  },
};
export {
  authApi,
  warehouseApi,
  shippingApi,
  Booking,
  GradeAndDeposit,
  Weighbridge,
};
