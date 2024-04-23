import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';

import LoginMain from '../login_signup/LoginMain';
import LoginMobScreen from '../login_signup/LoginMobScreen';
import LoginOTPScreen from '../login_signup/LoginOTPScreen';
import LoginScreen from '../login_signup/LoginScreen';
import SignUpMob from '../login_signup/SignUpMob';

// this is used after home is created ,right now navigation is in App.tsx

// Define the type for navigation props
type RootStackParamList = {
  SignupMob: undefined;
  LoginAs: undefined;
  LoginMob: undefined;
  LoginOTP: undefined;
  Login: undefined;
};

const Stack = createStackNavigator<RootStackParamList>();

const LoginNavigation: React.FC = () => {
  return (
    <Stack.Navigator initialRouteName="SignupMob">
      <Stack.Screen name="SignupMob" component={SignUpMob} />
      <Stack.Screen name="LoginAs" component={LoginMain} />
      <Stack.Screen name="LoginMob" component={LoginMobScreen} />
      <Stack.Screen name="LoginOTP" component={LoginOTPScreen} />
      <Stack.Screen name="Login" component={LoginScreen} />
    </Stack.Navigator>
  );
};

export default LoginNavigation;
