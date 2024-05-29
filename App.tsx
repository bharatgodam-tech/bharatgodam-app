import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { SafeAreaProvider } from 'react-native-safe-area-context'; // Import SafeAreaProvider

import LoginMain from './src/screens/login_signup/LoginMain';
import LoginMobScreen from './src/screens/login_signup/LoginMobScreen';
import LoginOTPScreen from './src/screens/login_signup/LoginOTPScreen';
import LoginScreen from './src/screens/login_signup/LoginEmailScreen';
import WelcomeBGScreen from './src/screens/login_signup/WelcomeBGScreen';
import SignUpMob from './src/screens/login_signup/SignUpMob';
import { TouchableOpacity } from 'react-native-gesture-handler';
import Register from './src/screens/login_signup/Finish_creating_account';
import ChooseRoleScreen from './src/screens/login_signup/Select_role';
import SignUpEmail from './src/screens/login_signup/SignUpEmail';
import Home from './src/screens/warehouseFarmer/Home';
import VerifyEmail from './src/screens/login_signup/VerifyEmail';
import FinishWithEmail from './src/screens/login_signup/FinishCreatingAccountEmail';
import VerifyMob from './src/screens/login_signup/VerifyMob';
import ResetOtp from './src/screens/login_signup/ResetOtp';
import ResetPassword from './src/screens/login_signup/ResetPassword';
import ResetAndLogin from './src/screens/login_signup/ResetAndLogin';
import SearchResult from './src/screens/warehouseFarmer/SearchResult';
import WarehouseDetails from './src/screens/warehouseFarmer/WarehouseDetails';
import Filter from './src/screens/warehouseFarmer/Filter';
import KycPersonalDetail from './src/components/KycPersonalDetail';
import KycFarmer from './src/screens/warehouseFarmer/KycFarmer';
import Profile from './src/screens/warehouseFarmer/Profile';
import BookWarehouse from './src/screens/warehouseFarmer/BookWarehouse';
import MyBooking from './src/screens/warehouseFarmer/MyBooking';
import CancelBooking from './src/screens/warehouseFarmer/CancelBooking';
import AcceptedBookingDetails from './src/screens/warehouseFarmer/AcceptedBookingDetails';
import RejectedBookingDetails from './src/screens/warehouseFarmer/RejectedBookingDetails';
import Dashboard from './src/screens/warehouseFarmer/Dashboard';
import WarehouseDetailsOwner from './src/screens/WarehouseOwner/WarehouseDetailsOwner';
import Warehouse from './src/screens/WarehouseOwner/Warehouse';
import KycOwner from './src/screens/WarehouseOwner/KycOwner';
import AddWarehouse from './src/screens/WarehouseOwner/AddWarehouse';
import ParentComponent from './src/screens/Test';
import ViewDetail from './src/screens/WarehouseOwner/ViewDetail';
import WOBookWarehouse from './src/screens/WarehouseOwner/WOBookWarehouse';
import Bookings from './src/screens/WarehouseOwner/Bookings';
import Action from './src/screens/WarehouseOwner/Action';
import Reasons from './src/screens/WarehouseOwner/Reasons';

// Define the type for navigation props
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
  SearchResult: undefined;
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
};

const Stack = createStackNavigator<RootStackParamList>();

const App: React.FC = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="LoginAs"
        screenOptions={{ headerShown: false }}>
        <Stack.Screen name="LoginAs" component={WelcomeBGScreen} />
        <Stack.Screen name="LoginMob" component={LoginMobScreen} />
        <Stack.Screen name="LoginOTP" component={LoginOTPScreen} />
        <Stack.Screen name="LoginEmail" component={LoginScreen} />
        <Stack.Screen name="FinishCreatingAccountPhone" component={Register} />
        <Stack.Screen
          name="FinishCreatingAccountEmail"
          component={FinishWithEmail}
        />
        <Stack.Screen name="SelectRole" component={ChooseRoleScreen} />
        <Stack.Screen name="SignupMob" component={SignUpMob} />
        <Stack.Screen name="SignupEmail" component={SignUpEmail} />
        <Stack.Screen name="Home" component={Home} />
        <Stack.Screen name="SearchResult" component={SearchResult} />
        <Stack.Screen name="WarehouseDetails" component={WarehouseDetails} />
        <Stack.Screen name="Warehouse" component={Warehouse} />
        <Stack.Screen
          name="WarehouseDetailOwner"
          component={WarehouseDetailsOwner}
        />
        <Stack.Screen name="Filter" component={Filter} />
        <Stack.Screen name="VerifyEmail" component={VerifyEmail} />
        <Stack.Screen name="VerifyMob" component={VerifyMob} />
        <Stack.Screen name="ResetPassword" component={ResetPassword} />
        <Stack.Screen name="ResetOtp" component={ResetOtp} />
        <Stack.Screen name="ResetAndLogin" component={ResetAndLogin} />
        <Stack.Screen name="KycFarmer" component={KycFarmer} />
        <Stack.Screen name="KycOwner" component={KycOwner} />
        <Stack.Screen name="Profile" component={Profile} />
        <Stack.Screen name="BookWarehouse" component={BookWarehouse} />
        <Stack.Screen name="WOBookWarehouse" component={WOBookWarehouse} />
        <Stack.Screen name="MyBooking" component={MyBooking} />
        <Stack.Screen name="CancelBooking" component={CancelBooking} />
        <Stack.Screen
          name="AcceptedBookingDetails"
          component={AcceptedBookingDetails}
        />
        <Stack.Screen
          name="RejectedBookingDetails"
          component={RejectedBookingDetails}
        />
        <Stack.Screen name="Dashboard" component={Dashboard} />
        <Stack.Screen name="AddWarehouse" component={AddWarehouse} />
        <Stack.Screen name="ViewDetails" component={ViewDetail} />
        <Stack.Screen name="Test" component={ParentComponent} />
        <Stack.Screen name="Bookings" component={Bookings} />
        <Stack.Screen name="Action" component={Action} />
        <Stack.Screen name="Reasons" component={Reasons} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default App;

// // App.js
// import React, { useEffect, useState } from 'react';
// import { NavigationContainer } from '@react-navigation/native';
// import { SafeAreaProvider } from 'react-native-safe-area-context';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import AuthStack from './src/screens/navigation/AuthStack';
// import UserStack from './src/screens/navigation/UserStack';

// const App: React.FC = () => {
//   const [loggedIn, setLoggedIn] = useState(false);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const storedData = await AsyncStorage.getItem('responseData');
//         if (storedData !== null) {
//           // Assume loggedIn is determined by presence of data
//           setLoggedIn(true);
//         }
//       } catch (error) {
//         console.error('Error fetching data', error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchData();
//   }, []);

//   if (loading) {
//     return null; // or a loading spinner, etc.
//   }

//   return (
//     <SafeAreaProvider>
//       <NavigationContainer>
//         {loggedIn ? <UserStack /> : <AuthStack />}
//       </NavigationContainer>
//     </SafeAreaProvider>
//   );
// };

// export default App;

