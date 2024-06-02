import { View, Text, StyleSheet } from 'react-native';
import React, { useState } from 'react';
import {
  CodeField,
  Cursor,
  useBlurOnFulfill,
  useClearByFocusCell,
} from 'react-native-confirmation-code-field';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import { useDispatch } from 'react-redux';
import AsyncStorage from '@react-native-async-storage/async-storage';
import HeaderComponent from '../../components/Header';
import CustomButton from '../../components/CustomButton';
import textStyles from '../../components/textStyles';
import { authApi } from '../../service/api';
import { updateLoggedIn, setRole } from '../../redux/slices/user';
import CustomModal from '../../components/LoadingModal';

const CELL_COUNT = 4;

const Otp = ({ route }) => {
  const { token } = route?.params;
  const [isVisible, setisVisible] = useState<boolean>(false);
  const navigation = useNavigation<NavigationProp<Record<string, object>>>();
  const [code, setCode] = useState('');
  const ref = useBlurOnFulfill({ value: code, cellCount: CELL_COUNT });
  const [props, getCellOnLayoutHandler] = useClearByFocusCell({
    value: code,
    setValue: setCode
  });
  const dispatch = useDispatch();

  const handleVerifyPhone = async () => {
    try {
      setisVisible(true)
      // Call the verifyOtpByEmail function
      const response = await authApi.VERIFY_OTP_LOGIN_PHONE(code, token);
      if (response.data) {
        console.log(response.data.data.role, 14);
        const role = response.data.data.role;

        // Store the response data in AsyncStorage
        await AsyncStorage.setItem('responseData', JSON.stringify(response.data));

        // Update the login status and role in Redux
        dispatch(updateLoggedIn(true));
        dispatch(setRole(role));

        // If verification is successful, navigate to the next screen
        if (role === 'Farmer/FPO/Trader') {
          navigation.navigate('SelectRole', {});
        } else if (role === 'Warehouse owner') {
          navigation.navigate('Dashboard', { variant: 'owner' });
        }
      }
    } catch (error) {
      // Handle error if verification fails
      console.error('Verification failed:', error);
    } finally { setisVisible(false) }
  };

  return (
    <View style={styles.container}>
      <HeaderComponent title='Verify OTP' />
      <View style={styles.content}>
        <Text style={[textStyles.bodyB3, styles.infoText]}>Enter the 4 digit code sent in sms</Text>
        <CodeField
          ref={ref}
          {...props}
          value={code}
          onChangeText={setCode}
          cellCount={CELL_COUNT}
          rootStyle={styles.codeFieldRoot}
          keyboardType="number-pad"
          textContentType="oneTimeCode"
          renderCell={({ index, symbol, isFocused }) => (
            <Text
              key={index}
              style={[styles.cell, isFocused && styles.focusCell]}
              onLayout={getCellOnLayoutHandler(index)}>
              {symbol || (isFocused ? <Cursor /> : null)}
            </Text>
          )}
        />
        <Text style={[textStyles.bodyB3, styles.resendText]}>You didn't receive the code? Resend</Text>
        <CustomButton role='iButton' text='Verify OTP'
          bgcolor='#0C447D'
          txtcolor='#FFFFFF'
          borderColor='#0C447D' onPress={handleVerifyPhone}
          disabled={code.length !== 4} />
      </View>
      <CustomModal isVisible={isVisible} setIsVisible={setisVisible} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  content: {
    padding: 20,
    backgroundColor: "white",
    flex: 1,
  },
  infoText: {
    color: 'black',
  },
  codeFieldRoot: {
    marginTop: 20,
  },
  cell: {
    width: 64,
    height: 72,
    color: '#1C1C1C',
    lineHeight: 69,
    fontSize: 24,
    textAlign: 'center',
    backgroundColor: "#CEDAE5",
    borderRadius: 10,
  },
  focusCell: {
    borderColor: '#000',
  },
  resendText: {
    color: 'black',
    marginTop: "8%",
    marginBottom: '8%',
  },
});

export default Otp;
