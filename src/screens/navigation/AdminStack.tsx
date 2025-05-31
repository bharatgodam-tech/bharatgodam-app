// AdminStack.tsx
import {createStackNavigator} from '@react-navigation/stack';
import React from 'react';
import {RootStackParamList} from '../../types/navigationTypes';
import AddBank from '../admin/Add_bank';
import AddUser from '../admin/Add_user';
import AddCommodity from '../admin/AddCommodity';
import AddWarehouse from '../admin/AddWarehouse';
import Bank_table from '../admin/BankTable';
import Commodity_table from '../admin/Commodity_Table';
import Transition_Table from '../admin/TransitionDetails';
import UserTable from '../admin/UserTable';
import Warehouse_table from '../admin/Warehouse_Table';
import ListManager from '../WarehouseOwner/ListManager';
import WarehouseDetailsOwner from '../WarehouseOwner/WarehouseDetailsOwner';
import EditBank from '../admin/EditBank';
import Languages from '../warehouseFarmer/Languages';
import EditManager from '../WarehouseOwner/EditManager';
import EditCommodity from '../admin/EditCommodity';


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
      <Stack.Screen name="Edit Commodity" component={EditCommodity} />
      <Stack.Screen name="ListManager" component={ListManager} />
      <Stack.Screen name="Language" component={Languages} />
      <Stack.Screen name="Add Manager" component={EditManager} />
      <Stack.Screen
        name="WarehouseDetailOwner"
        component={WarehouseDetailsOwner}
      />
    </Stack.Navigator>
  );
};

export default AdminStack;
