// UserStack.tsx
import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import Home from '../warehouseFarmer/Home';
import SearchResult from '../warehouseFarmer/SearchResult';
import WarehouseDetails from '../warehouseFarmer/WarehouseDetails';
import Filter from '../warehouseFarmer/Filter';
import KycFarmer from '../warehouseFarmer/KycFarmer';
import Profile from '../warehouseFarmer/Profile';
import BookWarehouse from '../warehouseFarmer/BookWarehouse';
import MyBooking from '../warehouseFarmer/MyBooking';
import CancelBooking from '../warehouseFarmer/CancelBooking';
import AcceptedBookingDetails from '../warehouseFarmer/AcceptedBookingDetails';
import RejectedBookingDetails from '../warehouseFarmer/RejectedBookingDetails';
import Dashboard from '../warehouseFarmer/Dashboard';
import WarehouseDetailsOwner from '../WarehouseOwner/WarehouseDetailsOwner';
import Warehouse from '../WarehouseOwner/Warehouse';
import KycOwner from '../WarehouseOwner/KycOwner';
import AddWarehouse from '../WarehouseOwner/AddWarehouse';
import ParentComponent from '../Test';
import ViewDetail from '../WarehouseOwner/ViewDetail';
import WOBookWarehouse from '../WarehouseOwner/WOBookWarehouse';
import Bookings from '../WarehouseOwner/Bookings';
import Action from '../WarehouseOwner/Action';
import Reasons from '../WarehouseOwner/Reasons';
import { RootStackParamList } from '../../types/navigationTypes';

const Stack = createStackNavigator<RootStackParamList>();

const UserStack = () => {
    return (
        <Stack.Navigator initialRouteName="Home" screenOptions={{ headerShown: false }}>
            <Stack.Screen name="Home" component={Home} />
            <Stack.Screen name="SearchResult" component={SearchResult} />
            <Stack.Screen name="WarehouseDetails" component={WarehouseDetails} />
            <Stack.Screen name="Warehouse" component={Warehouse} />
            <Stack.Screen name="WarehouseDetailOwner" component={WarehouseDetailsOwner} />
            <Stack.Screen name="Filter" component={Filter} />
            <Stack.Screen name="KycFarmer" component={KycFarmer} />
            <Stack.Screen name="KycOwner" component={KycOwner} />
            <Stack.Screen name="Profile" component={Profile} />
            <Stack.Screen name="BookWarehouse" component={BookWarehouse} />
            <Stack.Screen name="WOBookWarehouse" component={WOBookWarehouse} />
            <Stack.Screen name="MyBooking" component={MyBooking} />
            <Stack.Screen name="CancelBooking" component={CancelBooking} />
            <Stack.Screen name="AcceptedBookingDetails" component={AcceptedBookingDetails} />
            <Stack.Screen name="RejectedBookingDetails" component={RejectedBookingDetails} />
            <Stack.Screen name="Dashboard" component={Dashboard} />
            <Stack.Screen name="AddWarehouse" component={AddWarehouse} />
            <Stack.Screen name="ViewDetails" component={ViewDetail} />
            <Stack.Screen name="Test" component={ParentComponent} />
            <Stack.Screen name="Bookings" component={Bookings} />
            <Stack.Screen name="Action" component={Action} />
            <Stack.Screen name="Reasons" component={Reasons} />
        </Stack.Navigator>
    );
};

export default UserStack;
