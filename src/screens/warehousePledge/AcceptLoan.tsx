import {
  Dimensions,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useState} from 'react';
import HeaderComponent from '../../components/Header';
import textStyles from '../../components/textStyles';
import {useNavigation, useRoute} from '@react-navigation/native';
import CustomInputText from '../../components/CustomInputText';
import {acceptLoanRequests} from '../../service/api';
import Toast from 'react-native-toast-message';
import { useTranslation } from 'react-i18next';

const {width, height} = Dimensions.get('window');

const AcceptLoan = () => {
      const {t} = useTranslation();
  const navigation = useNavigation();
  const route = useRoute();
  const [loanAmount, setLoanAmount] = useState('');
  const [interestRate, setInterestRate] = useState('');
  const [repayTermsInMonths, setRepayTermsInMonths] = useState('');

  const allFieldsFilled =
    loanAmount !== '' && repayTermsInMonths !== '' && interestRate !== '';

  const onClickAcceptLoanRequest = async () => {
    try {
      const body = {
        loanAmount: loanAmount,
        interestRate: interestRate,
        repayTermsInMonths: repayTermsInMonths
      };
      const response = await acceptLoanRequests(body, route.params?.loanId);
      console.log('🚀 ~ onClickAcceptLoanRequest ~ response:', response);
      Toast.show({
        type: 'success',
        text1: 'Loan Request Accepted',
        text2: response.message,
      });
      navigation.goBack();
    } catch (error) {
      console.log('🚀 ~ onClickAcceptLoanRequest ~ error:', error);
    }
  };

  console.log('[route.params]', route.params);
  return (
    <SafeAreaView style={styles.safeArea}>
      <HeaderComponent title="Accept loan" />
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{flex:1}}>
        <ScrollView contentContainerStyle={{ flexGrow: 1 }} keyboardShouldPersistTaps="handled">
      <View style={styles.container}>
      
        <View>
          <View style={{flexDirection: 'row', marginVertical: 8}}>
            <View style={{width: '50%', alignItems: 'flex-start'}}>
              <Text style={[textStyles.bodyTable, {color: '#1C1C1C'}]}>
                {t("booking_id")}
              </Text>
            </View>
            <View style={{width: '50%', alignItems: 'flex-start'}}>
              <Text style={[textStyles.headingH8, {color: '#1C1C1C'}]}>
                #244465
              </Text>
            </View>
          </View>
          <View style={{flexDirection: 'row', marginVertical: 8}}>
            <View style={{width: '50%', alignItems: 'flex-start'}}>
              <Text style={[textStyles.bodyTable, {color: '#1C1C1C'}]}>
                {t("Date of booking")}
              </Text>
            </View>
            <View style={{width: '50%', alignItems: 'flex-start'}}>
              <Text style={[textStyles.headingH8, {color: '#1C1C1C'}]}>
                {t("20 Mar, Wed")}
              </Text>
            </View>
          </View>
        </View>
        <Text style={[textStyles.bodyB3, {color: '#1C1C1C'}]}>
          {t("loanInfo")}
        </Text>
        
        <View style={styles.inputWrapper}>
          <CustomInputText
            PlaceHolder={t("Enter loan amount")}
            txt={loanAmount}
            onTextChange={setLoanAmount}
            keyboard="numeric"
          />
        </View>
        <View style={styles.inputWrapper}>
          <CustomInputText
            PlaceHolder={t("Enter interest rate")}
            txt={interestRate}
            onTextChange={setInterestRate}
            keyboard="numeric"
          />
        </View>
        <View style={styles.inputWrapper}>
          <CustomInputText
            PlaceHolder={t("Enter repayment terms")}
            txt={repayTermsInMonths}
            onTextChange={setRepayTermsInMonths}
            keyboard="numeric"
          />
        </View>
        <View style={styles.buttonModalContainer}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={[styles.reject, {borderColor: '#07294B'}]}
            activeOpacity={0.7}>
            <Text style={[styles.rejectText, {color: '#07294B'}]}>{t("Back")}</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={onClickAcceptLoanRequest}
            style={[
              styles.accept,
              {backgroundColor: '#0C447D'},
              !allFieldsFilled && styles.disabledContainer,
            ]}
            activeOpacity={0.7}
            disabled={!allFieldsFilled}>
            <Text
              style={[
                styles.acceptText,
                {color: '#FFFFFF'},
                !allFieldsFilled && styles.disabledText,
              ]}>
              {t("Accept loan")}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default AcceptLoan;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    gap: 12,
  },
  disabledContainer: {
    backgroundColor: '#989E9A',
    borderColor: '#989E9A',
  },
  disabledText: {
    color: 'black',
  },
  buttonModalContainer: {
    // height: '7%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: width * 0.89,
    // marginBottom: 20,
    marginTop: 12,
    alignSelf: 'center',
  },
  reject: {
    width: '45%',
    borderColor: '#07294B',
    borderWidth: 1,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 15,
  },
  rejectText: {
    fontFamily: 'Poppins-SemiBold',
    color: '#07294B',
    fontSize: 16,
  },
  accept: {
    width: '45%',
    backgroundColor: '#0C447D',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 15,
  },
  acceptText: {
    fontFamily: 'Poppins-SemiBold',
    color: 'white',
    fontSize: 16,
  },
  inputWrapper: {
    marginVertical: '2%',
    borderWidth: 1,
    borderRadius: 7,
    zIndex: -1,
    borderColor: '#707371',
  },
});