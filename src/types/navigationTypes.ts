import { Warehouse } from "./entities";

// navigationTypes.ts
export type RootStackParamList = {
  Test: undefined;
  LoginAs: undefined;
  LoginMob: undefined;
  LoginOTP: undefined;
  LoginEmail: undefined;
  SignupMob: undefined;
  SignupEmail: undefined;
  FinishCreatingAccountPhone: undefined;
  FinishCreatingAccountEmail: undefined;
  SelectRole: undefined;
  Home: undefined;
  SearchResult: {warehouses: Warehouse[]};
  WarehouseDetails: {
    WarehouseName: string;
    warehouseLocation: string;
    availableCapacity: number;
    totalCapacity: number;
    price: number;
    bagSize: number;
    transportCharge: number;
  };
  WarehouseDetailOwner: undefined;
  Filter: undefined;
  VerifyEmail: undefined;
  VerifyMob: undefined;
  ResetPassword: undefined;
  ResetOtp: undefined;
  ResetAndLogin: undefined;
  KycFarmer: undefined;
  KycOwner: undefined;
  Profile: undefined;
  Warehouse: undefined;
  BookWarehouse: undefined;
  WOBookWarehouse: undefined;
  MyBooking: undefined;
  CancelBooking: undefined;
  AcceptedBookingDetails: undefined;
  RejectedBookingDetails: undefined;
  'New deposit': undefined;
  'WeightBridgeData': undefined;
  PendingTransitions: undefined;
  Grading: undefined;
  Bookings: {
    variant: string;
  };
  Dashboard: {
    variant: string;
  };
  AddWarehouse: undefined;
  ViewDetails: undefined;
  Action: {
    data: string[];
  };
  Reasons: {};
  "Grading and expiry details":{};
  Withdrawal:{};
  "Weighbridge details": {
    variant: string
  },
  "New weighbridge data":{}
};
