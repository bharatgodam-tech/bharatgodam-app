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
import Toast from 'react-native-toast-message';
import SplashScreen from './src/screens/splash';
import PledgeStack from './src/screens/navigation/PledgeStack';
import { I18nextProvider } from 'react-i18next';
import i18n from './src/i18n/i18n';
import { initializeI18n } from './src/i18n/i18n';
import AdminStack from './src/screens/navigation/AdminStack';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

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

  if (loading) {
    return <SplashScreen />;
  }

  return (
    <SafeAreaProvider>
      <I18nextProvider i18n={i18n}>
        <NavigationContainer>
          {loggedIn ? (
            role === 'Pledge' ? (
              <PledgeStack />
            ) : role === 'Admin' ? (
              <AdminStack />
            ):(
              <UserStack />
            )
          ) : (
            <AuthStack />
          )}
          
          <Toast />
        </NavigationContainer>
      </I18nextProvider>
    </SafeAreaProvider>
  );
};

const App: React.FC = () => (
  <Provider store={store}>
    <GestureHandlerRootView style={{flex:1}}>
    <AppContent />
    </GestureHandlerRootView>
  </Provider>
);

export default App;
