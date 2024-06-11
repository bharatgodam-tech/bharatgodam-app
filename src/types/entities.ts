// types.tsx
export interface MongoDocument {
  _id: string;
  createdAt: string;
  updatedAt: string;
  __v: number;
}

// Define type for Commodity
export interface Commodity {
  name: string;
  bags: string;
  weight: string;
  AddedBy: string;
  price_perday: string;
  _id: string;
}

// Define type for User
export interface User extends MongoDocument {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  role: string;
  isDocumentsVerified: boolean;
  isAddressVerified: boolean;
  isKycDone: boolean;
  lastLoginTime: string;
  isEmailVerified: boolean;
  isMobileVerified: boolean;
  isActive: boolean;
  isArchived: boolean;
  isVerified: boolean;
  isRejected: boolean;
}

// Define type for Manager
export interface Manager extends MongoDocument {
  name: string;
  email: string;
  password: string;
  role: string;
  isDocumentsVerified: boolean;
  isAddressVerified: boolean;
  isKycDone: boolean;
  lastLoginTime: string;
  isEmailVerified: boolean;
  isMobileVerified: boolean;
  isActive: boolean;
  isArchived: boolean;
  isVerified: boolean;
  isRejected: boolean;
  warehouse: string;
}

// Define type for Warehouse
export interface Warehouse extends MongoDocument {
  User: User | string;
  warehouse_name: string;
  warehouse_id: string;
  locality_area: string;
  landmark: string;
  pincode: string;
  city: string;
  State: string;
  mobile_number: string;
  total_capacity: number;
  filled_capacity: number;
  remainingCapacity: number;
  wdra_certificate: string[]; // Assuming it's an array of strings
  wdra_certified: boolean;
  Facilities: string[]; // Assuming it's an array of strings
  main_photo: string[];
  other_photo: string[];
  isActive: boolean;
  isArchived: boolean;
  Commodity: Commodity[];
  manager: Manager | string;
}

// Define type for Bookings
export interface Bookings {
  warehouse: {
    warehouse_name: string;
  };
  isAccepted: boolean;
  isRejected: boolean;
  productname: string;
  fromDate: string;
  toDate: string;
  totalWeight: string;
  total: string;
  name: string;
  _id: string;
}

export interface WeighbridgeDetails {
  booking_id: {
    isItemInWarehouse: boolean;
    name: string;
    fromDate: string;
    fromTime: string;
    totalWeight: string;
    productname: string;
  };
  _id: string;
  gross_weight: string;
  tore_weight: string;
  truck_number?: string;
  driver_name?: string;
}

export interface WithdrawalDetails {
  commodity: {itemName: string; quantity: string}[];
  warehouse: {_id: string; warehouse_name: string};
  noOfBags: string;
  totalBags: string;
  truckNumber: string;
  driverName: string;
  bookingId: {
    _id: string;
    fromDate: string;
    toDate: string;
    noOfBags: string;
    bagSize: string;
  };
}

export interface addShipping {
  driverName: string;
  truckNumber: string;
  commodity: {itemName: string; quantity: string}[];
  totalBags: string;
}

export interface addShippingParams {
  warehouse_id: string;
  booking_id: string;
}
