import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';

import LoginMain from '../screens/login_signup/LoginMain';
import LoginMobScreen from '../screens/login_signup/LoginMobScreen';
import LoginOTPScreen from '../screens/login_signup/LoginOTPScreen';
import LoginScreen from '../screens/login_signup/LoginScreen';

// Define the type for navigation props
type RootStackParamList = {
  LoginAs: undefined;
  LoginMob: undefined;
  LoginOTP: undefined;
  Login: undefined;
};

const Stack = createStackNavigator<RootStackParamList>();

const LoginNavigation: React.FC = () => {
  return (
    <Stack.Navigator initialRouteName="LoginAs">
      <Stack.Screen name="LoginAs" component={LoginMain} />
      <Stack.Screen name="LoginMob" component={LoginMobScreen} />
      <Stack.Screen name="LoginOTP" component={LoginOTPScreen} />
      <Stack.Screen name="Login" component={LoginScreen} />
    </Stack.Navigator>
  );
};

export default LoginNavigation;
