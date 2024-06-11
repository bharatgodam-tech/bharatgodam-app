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
interface Address {
    street: string;
    landmark: string;
    pincode: string;
    city: string;
    state: string;
    buildingName: string;
  }
// Define type for User
export interface User extends MongoDocument{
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
export interface Manager extends MongoDocument{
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
export interface Warehouse extends MongoDocument{
    User : User | string;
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
    manager : Manager | string;
}


export interface IUpdateUserRequest {
    firstName: string;
    lastName: string;
    Address: Address;
    phone: string;
    email: string;
}

export interface ICreateBooking{
    fromDate:string,
    toDate:string,
    commodity:string,
    weight:number,
    unit:string,
    noOfBags:string,
    bagSize:string,
}
