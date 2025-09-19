import {NavigationProp, useNavigation} from '@react-navigation/native';
import {AxiosError} from 'axios';
import React, {useState} from 'react';
import {
  Dimensions,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import Toast from 'react-native-toast-message';
import {useDispatch} from 'react-redux';
import CustomButton from '../../components/CustomButton';
import CustomInputText from '../../components/CustomInputText';
import HeaderComponent from '../../components/Header';
import CustomModal from '../../components/LoadingModal';
import PasswordInput from '../../components/PasswordInput';
import textStyles from '../../components/textStyles';
import Layout from '../../layouts/layout';
import {
  setName,
  setRole,
  setToken,
  updateLoggedIn,
} from '../../redux/slices/user';
import {authApi} from '../../service/api';
import {storeName, storeRole, storeToken} from '../../utils/auth';
import { useTranslation } from 'react-i18next';
import HomeHeader from '../../components/HomeHeader';
import Google from '../../assets/Google';
import IPhone from '../../assets/Phone';

const Home = () => {
  const {width, height} = Dimensions.get('window');
  const [Pass, setPass] = useState<string>('');
  const [Email, setEmail] = useState<string>('');
  const [isVisible, setisVisible] = useState<boolean>(false);
  const [err, setErr] = useState<string | null>(null);
  const dispatch = useDispatch();
  const navigation = useNavigation<NavigationProp<Record<string, object>>>();
  const {t} = useTranslation(); 

  const isValidEmail = (email: string) => {
    const emailPattern = /^[a-zA-Z0-9._%+-]+@([a-zA-Z0-9.-]+\.)+com$/;
    return emailPattern.test(email);
  };

  const handleValidation = (text: string) => {
    console.log('📧 EMAIL VALIDATION - Input:', text);
    const lowerCaseText = text.toLowerCase(); // Convert to lowercase
    console.log('📧 EMAIL VALIDATION - Lowercase:', lowerCaseText);
    
    if (isValidEmail(lowerCaseText)) {
      console.log('✅ Email is valid');
      setEmail(lowerCaseText); // Store the lowercase version
      setErr(''); // Clear error message if email is valid
    } else {
      console.log('❌ Email is invalid');
      setErr('Please enter a valid email id');
    }
  };

  const handleLogin = async () => {
    console.log('🔐 LOGIN ATTEMPT STARTED');
    console.log('📧 Email:', Email);
    console.log('🔑 Password length:', Pass.length);
    setisVisible(true);
    try {
      console.log('🚀 Calling authApi.LOGIN_WITH_EMAIL...');
      const response = await authApi.LOGIN_WITH_EMAIL(Email, Pass);
      console.log('✅ API Response received:', response);
      console.log('📊 Response status:', response.status);
      console.log('📦 Response data:', JSON.stringify(response.data, null, 2));

      if (response.data.data.role === 'Pledge') {
        console.log('❌ User role is Pledge - showing error');
        Toast.show({
          type: 'error',
          text1: 'Invalid credentials',
        });
      }

      if (response.data && response.data.data.role !== 'Pledge') {
        console.log('✅ Valid user role detected:', response.data.data.role);
        const role =
          response.data.data.role === 'Farmer'
            ? 'user'
            : response.data.data.role === 'manager'
            ? 'manager'
            : response.data.data.role === 'admin'
            ? 'Admin'
            : 'owner';
        const name =
          response.data.data.role === 'manager'
            ? response.data.data.name
            : response.data.data.firstName;
        const token = (response.data as any).token || response.data.data.token;

        console.log('🏷️ Mapped role:', role);
        console.log('👤 User name:', name);
        console.log('🔐 Token received (first 20 chars):', token ? token.substring(0, 20) + '...' : 'No token found');

        console.log('💾 Storing credentials...');
        await storeRole(role);
        await storeToken(token);
        await storeName(name);
        console.log('✅ Credentials stored successfully');

        console.log('🔄 Dispatching Redux actions...');
        dispatch(updateLoggedIn(true));
        dispatch(setRole(role));
        dispatch(setToken(token));
        dispatch(setName(name));
        console.log('✅ Redux state updated');
      }
    } catch (error) {
      console.log('❌ LOGIN ERROR OCCURRED');
      console.log('🔍 Error type:', (error as any)?.constructor?.name || 'Unknown');
      console.log('📋 Full error object:', error);

      if (error instanceof AxiosError) {
        console.log('🌐 Axios Error Details:');
        console.log('  - Status:', error.response?.status || 'No status');
        console.log('  - Status Text:', error.response?.statusText || 'No status text');
        console.log('  - Response Data:', error.response?.data || 'No response data');
        console.log('  - Request URL:', error.config?.url || 'No URL');
        console.log('  - Request Method:', error.config?.method || 'No method');
        console.log('  - Error Message:', error.message || 'No message');
        console.log('  - Error Code:', error.code || 'No code');

        // Log specific error details
        if (error.response?.data) {
          console.log('📊 Response Data Details:');
          console.log('  - Error field:', error.response.data.error);
          console.log('  - Message field:', error.response.data.message);
          console.log('  - Full response:', JSON.stringify(error.response.data, null, 2));
        }

        // Show toast with error
        const errorMessage = error.response?.data?.error || error.response?.data?.message || error.message || 'Unknown error';
        console.log('🔔 Toast Error Message:', errorMessage);

        Toast.show({
          type: 'error',
          text1: 'An error occurred',
          text2: errorMessage,
        });
      } else {
        console.log('🔍 Non-Axios Error:', error);
        console.error('Full error object:', error);
      }
    } finally {
      console.log('🏁 LOGIN PROCESS COMPLETED');
      setisVisible(false);
    }
  };

  return (
    <Layout>
          <HeaderComponent title={t("Login")} />
      <View style={styles.container}>
        <SafeAreaProvider>
          <View style={{gap: 24, marginHorizontal: 10}}>
            <View>
              <View
                style={[
                  styles.inputContainer,
                  {
                    borderColor:
                      err == null || err == '' ? '#707371' : '#CC0000',
                  },
                ]}>
                <CustomInputText
                  PlaceHolder={t("Email")}
                  onTextChange={handleValidation}
                  color={err == null || err == '' ? '#707371' : '#CC0000'}
                  keyboard="email-address"
                />
              </View>
              {err == null || err == '' ? null : (
                <Text
                  style={[
                    textStyles.bodyB3,
                    {color: err == null || err == '' ? 'black' : '#CC0000'},
                  ]}>
                  {err}
                </Text>
              )}
            </View>
            <PasswordInput
              onTextChange={text => setPass(text)}
              PlaceHolder={t("Password")}
            />
          </View>
          <TouchableOpacity
            style={styles.forgotPassword}
            onPress={() => navigation.navigate('ResetPassword', {Email})}>
            <Text style={styles.forgotPasswordText}>{t('Forgot password')}</Text>
          </TouchableOpacity>
          <View style={styles.loginButton}>
            <CustomButton
              role="iButton"
              text={t("Login")}
              txtcolor="#FFFFFF"
              bgcolor="#0C447D"
              borderColor="#0C447D"
              onPress={handleLogin}
              disabled={err != '' || err == null || Pass == ''}
            />
          </View>
          <View style={styles.signUpContainer}>
            <Text style={[styles.signUpText, textStyles.bodyB3]}>
              {t('Don’t have an account?')}{''}
            </Text>
            <TouchableOpacity
              onPress={() => navigation.navigate('SignupEmail', {})}>
              <Text style={[styles.signUpLink, textStyles.buttonTextUnderline]}>
                {t('Signup')}
              </Text>
            </TouchableOpacity>
          </View>
          <View style={styles.dividerContainer}>
            <View style={styles.divider} />
            <Text style={[styles.dividerText, textStyles.bodyB3]}>
              {t('or continue with')}
            </Text>
            <View style={styles.divider} />
          </View>
          <View style={styles.socialButtonsContainer}>
            <CustomButton
              role="iButton"
              text={t("Mobile number")}
              borderColor="#0A3664"
              txtcolor="#1C1C1C"
              onPress={() => navigation.navigate('LoginMob', {})}
              component={() => <IPhone />}
            />
            <CustomButton
              role="iButton"
              text={t("Google")}
              borderColor="#0A3664"
              txtcolor="#1C1C1C"
              component={() => <Google />}
            />
          </View>
          <CustomModal isVisible={isVisible} setIsVisible={setisVisible} />
        </SafeAreaProvider>
      </View>
    </Layout>
  );
};

const styles = StyleSheet.create({
  inputContainer: {
    borderWidth: 1,
    borderRadius: 8,
    borderColor: '#707371',
  },
  container: {
    flex: 1,
    backgroundColor: 'white',
    alignItems: 'center',
  },
  forgotPassword: {
    padding: 8,
  },
  forgotPasswordText: {
    fontSize: 14,
    lineHeight: 14,
    color: '#0C447D',
    fontWeight: '600',
    textDecorationLine: 'underline',
  },
  loginButton: {
    padding: 10,
  },
  signUpContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    marginTop: 5,
    marginLeft: 7,
    alignItems: 'center',
  },
  signUpText: {
    fontSize: 14,
    color: '#1C1C1C',
  },
  signUpLink: {
    fontSize: 14,
    color: '#0C447D',
    textDecorationLine: 'underline',
  },
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
    marginTop: '10%',
  },
  divider: {
    borderTopWidth: 1,
    flex: 1,
    height: 1,
    borderColor: '#E0E1E1',
  },
  dividerText: {
    fontSize: 14,
  },
  socialButtonsContainer: {
    flexDirection: 'column',
    alignItems: 'center',
    gap: 20,
    marginTop: '9%',
    justifyContent: 'center',
  },
});

export default Home;
