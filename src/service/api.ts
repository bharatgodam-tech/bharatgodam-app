import {BASE_URL} from '@env';
import axios, {AxiosInstance, AxiosRequestConfig, AxiosResponse} from 'axios';
import { ICreateBooking, IUpdateUserRequest, User,Bookings, Warehouse, WeighbridgeDetails, FarmerBooking, AddCommodity, WithdrawalDetails, addShipping, addShippingParams, GradingDetails, addDeposit} from '../types/entities';
import {useSelector} from 'react-redux';
import {RootState} from '../redux/store';
import {getToken} from '../utils/auth';


// an Axios instance
const token = getToken();

const api: AxiosInstance = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${token}`,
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
  message: string;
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

  getUser: async (user_id: string): Promise<User> => {
    try {
      const url = `api/auth/fetch/${user_id}`;
      const response = await api.get<ApiRes<User>>(url);
      return response.data.data;
    } catch (error) {
      throw error;
    }
  },
};

// Warehouse API
const warehouseApi = {
  addWarehouse: async (data: any): Promise<AxiosResponse<ApiResponse>> => {
    const token = await getToken()
    const config: AxiosRequestConfig = {
      headers: {Authorization: `Bearer ${token}`},
    };
    const url = `/api/warehouse`;
    return api.post<ApiResponse>(url, data,config);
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

  getAllWarehousesforOwner: async (): Promise<Warehouse[] | null> => {
    const token = await getToken();
    console.log(token);
    
    const url = `/api/warehouse/owner`;
    const config: AxiosRequestConfig = {
      headers: {Authorization: `Bearer ${token}`},
    };
    try {
      const response: AxiosResponse<ApiRes<Warehouse[]>> = await api.get<
        ApiRes<Warehouse[]>
      >(url,config);
      return response.data.data;
    } catch (error) {
      console.error('Error fetching all warehouses:', error);
      return null; // or handle error as needed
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
      >(url, {params: {lat, long}});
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
  }): Promise<Warehouse[] | null> => {
    const url = `/api/warehouse/search`;
    const searchParams = new URLSearchParams(params as any).toString();
    console.log(`${url}?${searchParams}`);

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

  updateItemsInWarehouse: async (
    data: AddCommodity,
    id:string,
  ): Promise<AxiosResponse<ApiResponse>> => {
    const token = await getToken();
    console.log(token);
    try {
      const url = `/api/warehouse/commodity/${id}`;
      const config: AxiosRequestConfig = {
        headers: {Authorization: `Bearer ${token}`},
      };
      const response = await api.put<ApiResponse>(url,data, config);
      return response.data.data;
    } catch (error) {
      throw error;
    }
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
  addDeposit: async(payload:addDeposit) => {
    const token = await getToken();
    console.log("Auth token :",token);
    console.log(payload)
    try {
      const url = `/api/deposit/add`;
      const config: AxiosRequestConfig = {
        headers: {Authorization: `Bearer ${token}`},
      };
      const response = await api.post<ApiResponse>(url,payload,config);
     console.log(response.data)
    } catch (error) {
      throw error;
    }
  },
  get_deposit_by_status: (
    status: string,
  ): Promise<AxiosResponse<ApiResponse>> => {
    const url = `/api/deposit/status/${status}`;
    return api.get<ApiResponse>(url);
  },
  get_deposit_by_deposit_Id: async(
    id: string,
  ): Promise<AxiosResponse<ApiResponse>> => {
    const token = await getToken();
    const config: AxiosRequestConfig = {
      headers: {Authorization: `Bearer ${token}`},
    }
    console.log("Auth token :",token);
    const url = `/api/deposit/${id}`;
    return api.get<ApiResponse>(url,config);
  },
  add_grade: async(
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
    const token = await getToken();
    console.log("Auth token :",token);
    console.log({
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
    },990)
    try {
      const url = `/api/grade/add/${id}`;
      const config: AxiosRequestConfig = {
        headers: {Authorization: `Bearer ${token}`},
      };
      const response = await api.put<ApiResponse>(url,{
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
      }, config);
      console.log(response.data.message)
      return response.data.message;
    } catch (error) {
      throw error;
    }
  },
  get_deposit: async (): Promise<addDeposit[]> => {
    const token = await getToken();
    console.log("Auth token :",token);
    
    try {
      const url = `/api/deposit/`;
      const config: AxiosRequestConfig = {
        headers: {Authorization: `Bearer ${token}`},
      };
      const response = await api.get<ApiResponse>(url, config);
      return response.data.data;
    } catch (error) {
      throw error;
    }
  },
  get_grading: async (): Promise<GradingDetails[]> => {
    const token = await getToken();
    console.log("Auth token :",token);
    
    try {
      const url = `/api/grade/fetch-all`;
      const config: AxiosRequestConfig = {
        headers: {Authorization: `Bearer ${token}`},
      };
      const response = await api.get<ApiResponse>(url, config);
      return response.data.data;
    } catch (error) {
      throw error;
    }
  },
};
const Booking = {
  get_all_bookings: async (): Promise<FarmerBooking[]> => {
    const token = await getToken();
    console.log("Auth token :",token);
    
    try {
      const url = `/api/booking/`;
      // const url = `api/booking/farmer/allData`
      const config: AxiosRequestConfig = {
        headers: {Authorization: `Bearer ${token}`},
      };
      const response = await api.get<ApiRes<FarmerBooking[]>>(url, config);
      console.log(response.data.data,34)
      return response.data.data;
    } catch (error) {
      throw error;
    }
  },
  get_all_warehouse_owner_bookings: async (): Promise<FarmerBooking[]> => {
    const token = await getToken();
    console.log("Auth token :",token);
    
    try {
      const url = `/api/booking/owner-warehouses/all-bookings`;
      const config: AxiosRequestConfig = {
        headers: {Authorization: `Bearer ${token}`},
      };
      const response = await api.get<ApiRes<FarmerBooking[]>>(url, config);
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
  accept_booking: async (id: string) => {
    const token = await getToken();
    const config: AxiosRequestConfig = {
      headers: {Authorization: `Bearer ${token}`},
    };
    try {
      const url = `api/booking/${id}/accept`;
      console.log(url);
      const response = api.put<ApiResponse>(
        url,
        {
          acceptedBy: token,
        },
        config,
      );
      console.log(response);
    } catch (error) {
      console.log(error, 1);
      throw error;
    }
  },
  reject_booking: async (id: string, reason: string) => {
    const token = await getToken();
    const config: AxiosRequestConfig = {
      headers: {Authorization: `Bearer ${token}`},
    };
    try {
      const url = `api/booking/${id}/reject`;
      console.log(url);
      const response = api.put<ApiResponse>(
        url,
        {
          rejectedBy: token,
          reasonOfRejected: reason,
        },
        config,
      );
      console.log(response);
    } catch (error) {
      console.log(error, 1);
      throw error;
    }
  },
 
  cancel_booking:async (
    id : string,
    reason : string
  ): Promise<AxiosResponse<ApiResponse>> => {
    
    
    const token = await getToken()
    const config: AxiosRequestConfig = {
      headers: {Authorization: `Bearer ${token}`},
    };
    const url = `/api/booking/cancel/${id}`;
    try{
      const res =  await api.post<ApiResponse>(url,{
        "reason" : reason
      },config);
      return res.data.data;
    }catch(err){
      throw err;
    }
    
  },
  // get_all_bookings_farmer: async (): Promise<FarmerBooking[]> => {
  //   try {
  //     const url = `/api/booking`;
  //     const response = await api.get<ApiRes<FarmerBooking[]>>(url);
  //     return response.data.data;
  //   } catch (error) {
  //     throw error;
  //   }
  // },

  create_booking:async (
    id : string,
    data : ICreateBooking
  ): Promise<AxiosResponse<ApiResponse>> => {
    console.log("Data in create Booking : ",data);
    
    const token = await getToken()
    const config: AxiosRequestConfig = {
      headers: {Authorization: `Bearer ${token}`},
    };
    const url = `/api/booking/farmer/${id}`;
    try{
      const res =  await api.post<ApiResponse>(url,data,config);
      return res.data.data;
    }catch(err){
      throw err;
    }
    
  },
};

const Weighbridge = {
  get_all_details: async (): Promise<WeighbridgeDetails[]> => {
    const token = await getToken();
    const config: AxiosRequestConfig = {
      headers: {Authorization: `Bearer ${token}`},
    };
    try {
      const url = `api/weighbridge`;
      const response = await api.get<ApiResponse>(url, config);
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
    const token = await getToken();
    const config: AxiosRequestConfig = {
      headers: {Authorization: `Bearer ${token}`},
    };
    const today = new Date().toISOString().substring(0, 10).replaceAll('-', '');

    try {
      const url = `api/weighbridge/add`;

      const response = api.post<ApiResponse>(
        url,
        {
          booking_id: booking_id,
          today_date: today,
          time: time,
          gross_weight: gross_weight,
          gross_weight_unit: gross_weight_unit,
          tore_weight: tore_weight,
          tore_weight_unit: tore_weight_unit,
          truck_number: 'MH 47A\n2345',
          driver_name: 'Arjun',
        },
        config,
      );
      console.log(response);
    } catch (error) {
      console.log(error, 1);
      throw error;
    }
  },
};

const Withdrawalapi = {
  get_all_withdrawal: async(): Promise<WithdrawalDetails[]> => {
    const token = await getToken();
    const config: AxiosRequestConfig = {
      headers: {Authorization: `Bearer ${token}`},
    };
    try {
      const url = `api/shipping/getWithdrawl`;
      const response = await api.get<ApiResponse>(url, config);
      return response.data.data;
    } catch (error) {
      throw error;
    }
  },
  add_shipping: async(payload:addShipping,params:addShippingParams) => {
    const token = await getToken();
    const config: AxiosRequestConfig = {
      headers: {Authorization: `Bearer ${token}`},
    };
    console.log(payload)
    try {
      const url = `api/shipping/${params.warehouse_id}/${params.booking_id}`;
      console.log(url);
      const response = await api.post<ApiResponse>(
        url,
        payload,
        config,
      );
      console.log(response.data.message);
    } catch (error) {
      console.log(error, 1);
      throw error;
    }
  },
  sendOTP:async(phone:string) => {
    try {
      const url = `https://backend.bharatgodam.com/api/shipping/send-otp`;
      console.log(url);
      const response = await api.post<ApiResponse>(
        url,
        {phone:phone}
      );
    } catch (error) {
      console.log(error, 1);
      throw error;
    }
  },
  verifyOTP:async(otp:string,phone:string) => {
    try {
      const url = `https://backend.bharatgodam.com/api/shipping/verify-otp`;
      console.log(url);
      const response = await api.post<ApiResponse>(
        url,
        {phone:phone,
          otp:otp
        }
      );
      if(response.status === 200){
        return true
      }
      return false
    } catch (error) {
      console.log(error, 1);
      throw error;
    }
  }
}

export {
  authApi,
  warehouseApi,
  shippingApi,
  Booking,
  GradeAndDeposit,
  Weighbridge,
  Withdrawalapi
};
