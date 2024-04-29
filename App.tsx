import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { SafeAreaProvider } from 'react-native-safe-area-context'; // Import SafeAreaProvider

import LoginMain from './src/screens/login_signup/LoginMain';
import LoginMobScreen from './src/screens/login_signup/LoginMobScreen';
import LoginOTPScreen from './src/screens/login_signup/LoginOTPScreen';
import LoginScreen from './src/screens/login_signup/LoginScreen';
import WelcomeBGScreen from './src/screens/login_signup/WelcomeBGScreen';
import SignUpMob from './src/screens/login_signup/SignUpMob';
import { TouchableOpacity } from 'react-native-gesture-handler';
import Register from './src/screens/login_signup/Finish_creating_account';
import ChooseRoleScreen from './src/screens/login_signup/Select_role';

// Define the type for navigation props
type RootStackParamList = {
  LoginAs: undefined;
  LoginMob: undefined;
  LoginOTP: undefined;
  Login: undefined;
  SignupMob: undefined;
  FinishCreatingAccount: undefined;
  SelectRole:undefined;
};

const Stack = createStackNavigator<RootStackParamList>();

const App: React.FC = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="LoginAs" screenOptions={{ headerShown: false }}>
        <Stack.Screen name="LoginAs" component={WelcomeBGScreen} />
        <Stack.Screen name="LoginMob" component={LoginMobScreen} />
        <Stack.Screen name="LoginOTP" component={LoginOTPScreen} />
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="FinishCreatingAccount" component={Register} />
        <Stack.Screen name="SelectRole" component={ChooseRoleScreen} />
        <Stack.Screen
        name="SignupMob"
        component={SignUpMob}
      />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default App;

