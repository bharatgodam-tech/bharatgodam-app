// App.js
import React, { useEffect, useState } from 'react';
import { Provider, useDispatch, useSelector } from 'react-redux';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import AuthStack from './src/screens/navigation/AuthStack';
import UserStack from './src/screens/navigation/UserStack';
import { store, RootState } from './src/redux/store';
import { updateLoggedIn } from './src/redux/slices/user';
import { getToken } from './src/utils/auth';
import Toast, { BaseToast } from 'react-native-toast-message';
import SplashScreen from './src/screens/splash';
import PledgeStack from './src/screens/navigation/PledgeStack';
import { I18nextProvider } from 'react-i18next';
import i18n from './src/i18n/i18n';
import { initializeI18n } from './src/i18n/i18n';
import AdminStack from './src/screens/navigation/AdminStack';
import { navigationRef } from './src/utils/navigation';
import { TouchProvider } from './src/context/TouchContext';

const AppContent: React.FC = () => {
  const dispatch = useDispatch();
  const loggedIn = useSelector((state: RootState) => state.user.loggedIn);
  const role = useSelector((state: RootState) => state.user.role);
    
  const [loading, setLoading] = useState(true);

  useEffect(() => {  
    const fetchData = async () => {
      try {
        const storedData = await getToken();
        await initializeI18n();
        console.log(storedData, 102)
        if (storedData !== null) {
          dispatch(updateLoggedIn(true));
        }
        
        
      } catch (error) {
        console.error('Error fetching data', error);
      } finally {
        setTimeout(() => {
          setLoading(false);
        }, 3000);
      }
    };
    fetchData();
  }, [dispatch]);

  const toastConfig = {
    success: (props: any) => (
      <BaseToast
        {...props}
        style={{
          borderLeftColor: 'green',
          zIndex: 9999999999,
          elevation: 1000000,
        }}
        contentContainerStyle={{ paddingHorizontal: 15 }}
        text1Style={{
          fontSize: 16,
          fontWeight: 'bold'
        }}
        text2Style={{
          fontSize: 14,
          color: '#555'
        }}
        text1NumberOfLines={2}
        text2NumberOfLines={2}
      />
    ),
    warning: (props: any) => (
      <BaseToast
        {...props}
        style={{
          borderLeftColor: 'orange',
          zIndex: 9999999999,
          elevation: 1000000,
        }}
        contentContainerStyle={{ paddingHorizontal: 15 }}
        text1Style={{
          fontSize: 16,
          fontWeight: 'bold'
        }}
        text2Style={{
          fontSize: 14,
          color: '#555'
        }}
        text1NumberOfLines={2}
        text2NumberOfLines={2}
      />
    ),
    error: (props: any) => (
      <BaseToast
        {...props}
        style={{
          borderLeftColor: 'red',
          zIndex: 9999999999,
          elevation: 1000000,
        }}
        contentContainerStyle={{ paddingHorizontal: 15 }}
        text1Style={{
          fontSize: 14,
          fontWeight: 'bold'
        }}
        text2Style={{
          fontSize: 14,
          color: '#555'
        }}
        text1NumberOfLines={2}
        text2NumberOfLines={2}
      />
    ),
  };
  if (loading) {
    return <SplashScreen />;
  }

  return (
    <SafeAreaProvider>
      <I18nextProvider i18n={i18n}>
        <NavigationContainer ref={navigationRef}>
        <TouchProvider>
          {loggedIn ? (
            role === 'Admin' ? (
              <AdminStack />
            ) : (
              <UserStack />
            )
          ) : (
            <AuthStack />
          )}
          </TouchProvider>
        </NavigationContainer>
        <Toast config={toastConfig} />
      </I18nextProvider>
    </SafeAreaProvider>
  );
};
const App: React.FC = () => (
  <Provider store={store}>
    <AppContent />
  </Provider>
);

export default App;
