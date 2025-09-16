// UserStack.tsx
import {createStackNavigator} from '@react-navigation/stack';
import React, {useEffect, useState} from 'react';
import {ActivityIndicator} from 'react-native-paper';
import {useDispatch} from 'react-redux';
import {
  setName,
  setRole,
  setToken,
  updateLoggedIn,
} from '../../redux/slices/user';
import {RootStackParamList} from '../../types/navigationTypes';
import {getName, getRole, getToken} from '../../utils/auth';
import ParentComponent from '../Test';
import AcceptedBookingDetails from '../warehouseFarmer/AcceptedBookingDetails';
import PendingBookingDetails from '../warehouseFarmer/PendingBookingDetails';
import AcceptWithdrawal from '../warehouseFarmer/AcceptWithdrawal';
import Bill from '../warehouseFarmer/Bill';
import BookWarehouse from '../warehouseFarmer/BookWarehouse';
import CancelBooking from '../warehouseFarmer/CancelBooking';
import Dashboard from '../warehouseFarmer/Dashboard';
import Filter from '../warehouseFarmer/Filter';
import GenerateInvoice from '../warehouseFarmer/GenerateInvoice';
import Invoice from '../warehouseFarmer/invoice';
import FarmerInvoiceScreen from '../warehouseFarmer/Invoice_table';
import KycFarmer from '../warehouseFarmer/KycFarmer';
import Languages from '../warehouseFarmer/Languages';
import MyBooking from '../warehouseFarmer/MyBooking';
import AllLoansStatus from '../warehouseFarmer/PostHarvestLoanFacility/AllLoansStatus';
import ApplyLoan from '../warehouseFarmer/PostHarvestLoanFacility/ApplyLoan';
import Loan from '../warehouseFarmer/PostHarvestLoanFacility/Loan';
import LoansSummary from '../warehouseFarmer/PostHarvestLoanFacility/LoansSummary';
import LoanStatus from '../warehouseFarmer/PostHarvestLoanFacility/LoanStatus';
import LoanSummary from '../warehouseFarmer/PostHarvestLoanFacility/LoanSummary';
import {Profile} from '../warehouseFarmer/Profile';
import RejectedBookingDetails from '../warehouseFarmer/RejectedBookingDetails';
import SearchResult from '../warehouseFarmer/SearchResult';
import SearchWarehouse from '../warehouseFarmer/SearchWarehouse';
import TransitionScreen from '../warehouseFarmer/TransitionScreen';
import WarehouseDetails from '../warehouseFarmer/WarehouseDetails';
import Wishlist from '../warehouseFarmer/Wishlist';
import Withdrawal from '../warehouseFarmer/Withdrawal';
import Action from '../WarehouseOwner/Action';
import AddWarehouse from '../WarehouseOwner/AddWarehouse';
import Bookings from '../WarehouseOwner/Bookings';
import CommodityDetails from '../WarehouseOwner/Commodities';
import EditManager from '../WarehouseOwner/EditManager';
import Grading from '../WarehouseOwner/Grading';
import GradingDetails from '../WarehouseOwner/GradingDetails';
import InvoiceScreen from '../WarehouseOwner/invoices';
import KycOwner from '../WarehouseOwner/KycOwner';
import ListManager from '../WarehouseOwner/ListManager';
import NewDeposit from '../WarehouseOwner/NewDeposit';
import OwnerDashboard from '../WarehouseOwner/OwnerDashboard';
import PendingTransitions from '../WarehouseOwner/PendingTransitions';
import Reasons from '../WarehouseOwner/Reasons';
import ViewDetail from '../WarehouseOwner/ViewDetail';
import Warehouse from '../WarehouseOwner/Warehouse';
import WarehouseDetailsDashboard from '../WarehouseOwner/WarehouseDetailsDashboard';
import WarehouseDetailsOwner from '../WarehouseOwner/WarehouseDetailsOwner';
import WeighbridgeDetails from '../WarehouseOwner/WeighbridgeDetails';
import weight_verification from '../WarehouseOwner/weight_verification';
import WeightBridgeData from '../WarehouseOwner/WeightBridgeData';
import WithdrawalData from '../WarehouseOwner/WithdrawalData';
import WOBookWarehouse from '../WarehouseOwner/WOBookWarehouse';
import AcceptLoan from '../warehousePledge/AcceptLoan';
import LoanRequest from '../warehousePledge/LoanRequest';
import LoanRequestsHomePage from '../warehousePledge/LoanRequestsHomePage';
import LoanRequestsTabel from '../warehousePledge/LoanRequestsTabel';
import RejectLoan from '../warehousePledge/RejectLoan';
import DocumentsScreen from '../warehouseFarmer/DocumentsScreen';

const Stack = createStackNavigator<RootStackParamList>();

const UserStack = () => {
  const dispatch = useDispatch();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const role = await getRole();
        const token = await getToken();
        const name = await getName();
        dispatch(updateLoggedIn(true));
        dispatch(setRole(role));
        dispatch(setToken(token));
        dispatch(setName(name));
      } catch (error) {
        console.error('Error fetching data', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  if (isLoading) {
    // Render a loading indicator or any placeholder while waiting for initialRoute
    return <ActivityIndicator style={{flex: 1}} />;
  }

  return (
    <Stack.Navigator
      initialRouteName={'Dashboard'}
      screenOptions={{headerShown: false}}>
      <Stack.Screen name="SearchWarehouse" component={SearchWarehouse} />
      <Stack.Screen name="SearchResult" component={SearchResult} />
      <Stack.Screen name="WarehouseDetails" component={WarehouseDetails} />
      <Stack.Screen name="Warehouse" component={Warehouse} />
      <Stack.Screen
        name="WarehouseDetailOwner"
        component={WarehouseDetailsOwner}
      />
      <Stack.Screen name="Filter" component={Filter} />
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
        name="PendingBookingDetails"
        component={PendingBookingDetails}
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
      <Stack.Screen name="New deposit" component={NewDeposit} />
      <Stack.Screen
        name="Pending transitions"
        component={PendingTransitions}
      />
      <Stack.Screen name="Grading" component={Grading} />
      <Stack.Screen
        name="Grading and expiry details"
        component={GradingDetails}
      />
      <Stack.Screen name="Withdrawal" component={Withdrawal} />
      <Stack.Screen name="WithdrawalData" component={WithdrawalData} />
      <Stack.Screen name="Weighbridge details" component={WeighbridgeDetails} />
      <Stack.Screen name="New weighbridge data" component={WeightBridgeData} />
      <Stack.Screen name="Owner Dashboard" component={OwnerDashboard} />
      <Stack.Screen
        name="WarehouseDetailsDashboard"
        component={WarehouseDetailsDashboard}
      />
      <Stack.Screen
        name="Weight Verification"
        component={weight_verification}
      />
      <Stack.Screen name="Add Manager" component={EditManager} />
      <Stack.Screen name="ListManager" component={ListManager} />
      <Stack.Screen name="Transition history" component={TransitionScreen} />
      <Stack.Screen name="Commodities" component={CommodityDetails} />
      <Stack.Screen name="Language" component={Languages} />
      <Stack.Screen name="Documents" component={DocumentsScreen} />
      <Stack.Screen name="printInvoice" component={Invoice} />
      <Stack.Screen name="generateInvoice" component={GenerateInvoice} />
      <Stack.Screen name="AcceptWithdrawal" component={AcceptWithdrawal} />
      <Stack.Screen name="Invoices" component={InvoiceScreen} />
      <Stack.Screen name="InvoiceFarmer" component={FarmerInvoiceScreen} />
      <Stack.Screen name="printBill" component={Bill} />

      {/* loan screens */}
      <Stack.Screen name="Loan" component={Loan} />
      <Stack.Screen name="ApplyLoan" component={ApplyLoan} />
      <Stack.Screen name="LoanStatus" component={LoanStatus} />
      <Stack.Screen name="LoanSummary" component={LoanSummary} />
      <Stack.Screen name="LoansSummary" component={LoansSummary} />
      <Stack.Screen name="AllLoansStatus" component={AllLoansStatus} />

      {/* pledge screens */}
      <Stack.Screen
        name="LoanRequestsHomePage"
        component={LoanRequestsHomePage}
      />
      <Stack.Screen name="AcceptLoan" component={AcceptLoan} />
      <Stack.Screen name="RejectLoan" component={RejectLoan} />
      <Stack.Screen name="LoanRequest" component={LoanRequest} />
      <Stack.Screen name="LoanRequestsTabel" component={LoanRequestsTabel} />
      <Stack.Screen name="Wishlist" component={Wishlist} />
    </Stack.Navigator>
  );
};

export default UserStack;
