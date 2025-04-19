// AdminStack.tsx
import React from 'react';
import {createStackNavigator} from '@react-navigation/stack';
import LoginMobScreen from '../login_signup/LoginMobScreen';
import LoginOTPScreen from '../login_signup/LoginOTPScreen';
import LoginScreen from '../login_signup/LoginEmailScreen';
import WelcomeBGScreen from '../login_signup/WelcomeBGScreen';
import SignUpMob from '../login_signup/SignUpMob';
import Register from '../login_signup/Finish_creating_account';
import ChooseRoleScreen from '../login_signup/Select_role';
import SignUpEmail from '../login_signup/SignUpEmail';
import VerifyEmail from '../login_signup/VerifyEmail';
import FinishWithEmail from '../login_signup/FinishCreatingAccountEmail';
import VerifyMob from '../login_signup/VerifyMob';
import ResetOtp from '../login_signup/ResetOtp';
import ResetPassword from '../login_signup/ResetPassword';
import ResetAndLogin from '../login_signup/ResetAndLogin';
import Dashboard from '../warehouseFarmer/Dashboard';

import {RootStackParamList} from '../../types/navigationTypes';
import UserTable from '../admin/UserTable';
import Bank_table from '../admin/BankTable';
import Warehouse_table from '../admin/Warehouse_Table';
import Commodity_table from '../admin/Commodity_Table';
import AddBank from '../admin/Add_bank';
import AddUser from '../admin/Add_user';
import AddWarehouse from '../admin/AddWarehouse';
import Transition_Table from '../admin/TransitionDetails';
import WarehouseDetailsOwner from '../WarehouseOwner/WarehouseDetailsOwner';
import AddCommodity from '../admin/AddCommodity';
import ListManager from '../WarehouseOwner/ListManager';
import EditBank from '../admin/EditBank';


const Stack = createStackNavigator<RootStackParamList>();

const AdminStack = () => {
  return (
    <Stack.Navigator
      initialRouteName="User and KYC details"
      screenOptions={{headerShown: false}}>
      <Stack.Screen name="User and KYC details " component={UserTable} />
      <Stack.Screen name="Bank User details" component={Bank_table} />
      <Stack.Screen name="Warehouses" component={Warehouse_table} />
      <Stack.Screen name="Commodities" component={Commodity_table} />
      <Stack.Screen name="AddBank" component={AddBank} />
      <Stack.Screen name="EditBank" component={EditBank} />
      <Stack.Screen name="AddUser" component={AddUser} />
      <Stack.Screen name="Addwarehouse" component={AddWarehouse} />
      <Stack.Screen name="Transition details" component={Transition_Table} />
      <Stack.Screen name="Add Commodity" component={AddCommodity} />
      <Stack.Screen name="ListManager" component={ListManager} />
      <Stack.Screen
        name="WarehouseDetailOwner"
        component={WarehouseDetailsOwner}
      />
    </Stack.Navigator>
  );
};

export default AdminStack;
