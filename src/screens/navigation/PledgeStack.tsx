import React, {useEffect, useState} from 'react';
import {createStackNavigator} from '@react-navigation/stack';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {ActivityIndicator} from 'react-native';
import {useDispatch} from 'react-redux';
import {getName, getRole, getToken} from '../../utils/auth';
import {
  setName,
  setRole,
  setToken,
  updateLoggedIn,
} from '../../redux/slices/user';
import LoanRequestsHomePage from '../warehousePledge/LoanRequestsHomePage';
import AcceptLoan from '../warehousePledge/AcceptLoan';
import RejectLoan from '../warehousePledge/RejectLoan';
import LoanRequest from '../warehousePledge/LoanRequest';
import LoanRequestsTabel from '../warehousePledge/LoanRequestsTabel';
import HomeAcInAc from '../../assets/HomeAcInAc';
import PledgeLoanIcon from '../../assets/PledgeLoanIcon';
import Profile from '../../assets/Profile';
import { Profile as ProfileScreen } from '../warehouseFarmer/Profile';
import KycOwner from '../WarehouseOwner/KycOwner';
import Languages from '../warehouseFarmer/Languages';
import { useTranslation } from 'react-i18next';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

const HomeStack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen
        name="LoanRequestsHomePage"
        component={LoanRequestsHomePage}
        options={{ headerShown: false }}
      />
      <Stack.Screen name="AcceptLoan" component={AcceptLoan} />
      <Stack.Screen name="RejectLoan" component={RejectLoan} />
      <Stack.Screen name="LoanRequest" component={LoanRequest} />
      <Stack.Screen name="KycOwner" component={KycOwner} />
      <Stack.Screen name="Language" component={Languages} />

    </Stack.Navigator>
  );
};

const PledgeStack = () => {
  const dispatch = useDispatch();
  const [isLoading, setIsLoading] = useState(true);
  const {t} = useTranslation();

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
    return <ActivityIndicator style={{flex: 1}} />;
  }

  return (
    <Tab.Navigator
      initialRouteName="LoanRequestsHomePage"
      screenOptions={({route}) => ({
        tabBarIcon: ({focused, color, size}) => {
          let icon;
          if (route.name === 'LoanRequestsHomePage') {
            icon = (
              <HomeAcInAc
                isActive={focused}
                activeColor="#0C447D"
                inactiveColor="#545554"
              />
            );
          } else if (route.name === 'LoanRequestsTabel') {
            icon = (
              <PledgeLoanIcon
                isActive={focused}
                activeColor="#0C447D"
                inactiveColor="#545554"
              />
            );
          } else if (route.name === 'Profile') {
            icon = <Profile width={size} height={size} fill={color} />;
          }
          return icon;
        },
        tabBarActiveTintColor: '#0C447D',
        tabBarInactiveTintColor: '#545554',
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: 'normal',
          fontFamily: 'NotoSerif-Regular',
        },
        tabBarStyle: {
          height: 80,
        },
        headerShown: false,
      })}>
      <Tab.Screen
        name="LoanRequestsHomePage"
        component={HomeStack}
        options={{tabBarLabel: t('Home')}}
      />
      <Tab.Screen
        name="LoanRequestsTabel"
        component={LoanRequestsTabel}
        options={{tabBarLabel: t('Loan')}}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{tabBarLabel: t('Profile')}}
      />
      
    </Tab.Navigator>
  );
};

export default PledgeStack;
