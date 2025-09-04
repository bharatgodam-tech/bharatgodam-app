// types.tsx
export interface MongoDocument {
  _id: string;
  createdAt: string;
  updatedAt: string;
  __v: number;
}

interface price_perday {
  "_id": string,
  "price": number,
  "weight": string
}

// Define type for Commodity
export interface Commodity {
  name: string;
  bags: string;
  weight: string;
  AddedBy: string;
  price_perday: price_perday[];
  _id: string;
}
interface Address {
  street: string;
  landmark: string;
  pincode: string;
  city: string;
  state: string;
  buildingName: string;
}
// Define type for User
export interface User extends MongoDocument {
  name?:string;
  Address: Address;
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
  profilePicture: string;
  phone: string;
}

// Define type for Manager
export interface Manager extends MongoDocument {
  firstName?: string;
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
  warehouse: string[];
}

// Define type for Warehouse
export interface Warehouse extends MongoDocument {
  User: User | string;
  warehouse_name: string;
  warehouse_id: string;
  locality_area?: string;
  landmark?: string;
  pincode?: string;
  city?: string;
  State?: string;
  mobile_number?: string;
  total_capacity?: number;
  filled_capacity?: number;
  remainingCapacity?: number;
  wdra_certificate?: string[]; 
  wdra_certified?: boolean;
  Facilities?: string[];
  main_photo?: string[];
  other_photo?: string[];
  logo?: string;
  bank_accounts?: string[];
  isActive?: boolean;
  isArchived?: boolean;
  address?: string; // Added address field
  
  // New fields based on the updated API response
  location?: {
    coordinates?: number[];
    city?: string;
    state?: string;
    pincode?: string;
    locality_area?: string;
    landmark?: string;
    fullAddress?: string;
  };
  capacity?: {
    total?: number;
    filled?: number;
    remaining?: number;
  };
  contact?: {
    mobile?: string;
    owner?: {
      name?: string;
      email?: string;
      phone?: string;
    };
  };
  status?: {
    isActive?: boolean;
    isArchived?: boolean;
    avgRating?: number;
    wdra_certified?: boolean;
  };
  Commodity: Commodity[];
  manager: Manager | string;
  fullData?: any; // Added for API response compatibility
}

// Define type for Bookings
export interface Bookings {
  status: string;
  warehouse: Partial<Warehouse>;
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
  booking_id: any; // Updated to any to match the complex booking_id structure from API
  _id: string;
  User?: string;
  today_date?: string;
  time?: string;
  gross_weight: string;
  gross_weight_unit?: string;
  tore_weight: string;
  tore_weight_unit?: string;
  net_weight?: string;
  net_weight_unit?: string;
  truck_number?: string;
  driver_name?: string;
  createdAt?: string;
  updatedAt?: string;
  __v?: number;
}


export interface IUpdateUserRequest {
  firstName: string;
  lastName: string;
  Address: Address;
  phone: string;
  email: string;
}

export interface ICreateBooking {
  fromDate: string,
  toDate: string,
  commodity: string,
  weight: string,
  unit: string,
  noOfBags: string,
  bagSize: string,
  total_price?:number
  requestcapacity?: string
}

interface ShippingDetails {
  _id: string;
}

export interface FarmerBooking extends MongoDocument {
  user: string;
  warehouse: Partial<Warehouse>;
  Mobile_no: string;
  name: string;
  productname: string;
  requestcapacity: string;
  reason_of_rejected: string;
  total_price: number;
  totalWeight: number;
  distance: number;
  distancePrice: number;
  distanceTotal: number;
  status: string;
  isAccepted: boolean;
  acceptedBy: string;
  isRejected: boolean;
  rejectedBy: string;
  shippingDetails: ShippingDetails[];
  fromDate: number;
  fromTime: number;
  fromTimestamp: number;
  isItemInWarehouse: boolean;
  isItemOutForTransport: boolean;
  items: any[];
  toDate: number;
  toTime: number;
  toTimestamp: number;
  isBookingWithdrawn: boolean;
  Commodity: any[];
  isBookingDeposited: boolean;
  isBookingGraded: boolean;
  isBookingWeighbridgeAdded: boolean;
  bookingId ?: string;
}

export interface AddCommodity {
  name: string,
  weight: string,
  price_perday: number,
  isActive: boolean,
  isArchived: boolean
}



export interface WithdrawalDetails {
  User:string;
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

export interface GradingDetails {
  _id:string;
          commodityName:string;
          depositDate:string;
          slotNumber:string;
          revalidationDate:string;
          expiraryDate:string;
          foreignMatter:string;
          otherFoodGrain:string;
          other:string;
          damagedGrain:string;
          immatureGrain:string;
          weevilledGrain:string;
          grade:string;
          warehouseName:string,
          totalAmt:string,
          totalWeight:string
}

export interface addDeposit{
  bookingId: string,
    depositDate: string,
    slotNumber: string,
    revalidationDate?: string,
    expiraryDate: string,
    commodityType: string,
    commodityName?: string,
    // Making weighbridge optional
    weighbridge?: {
      transactionId?: string,
      weight?: string,
      date?: string,
      vehicleNumber?: string
    }
}

export interface Invoice extends MongoDocument{
  bookingId: FarmerBooking;
  User: string;
  invoice_no: string;
  invoice_due_date: string;
  transportation_charge: number;
  service_cost: number;
  grading_charge: number;
  expirydate_charge: number;
  trackingid: string;
  estimated_truck_arrival: string;
  status: string;
}

export interface InvoiceDetails {
  bookingId: string;
  invoice_due_date: string;
  transportation_charge: number;
  service_cost: number;
  grading_charge: number;
  expirydate_charge: number;
  expiry_date_monitoring_charge?: number;
  estimated_truck_arrival: string;
  fumigation_cost: number;
}

export interface BillDetails {
  bookingId: string;
  transportation_charge: number;
  service_cost: number;
  grading_charge: number;
  expiry_date_monitoring_charge?: number;
  expirydate_charge?: number;
  partial_payment : number;
  fumigation_cost: number;
}



export interface Notification extends MongoDocument{
  userId: string;
  message: string;
  type: 'info' | 'warning' | 'error';
  status: 'sent' | 'pending' | 'failed'; 
  messageStatus: 'read' | 'unread';
}

