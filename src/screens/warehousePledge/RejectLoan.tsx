import {
  Dimensions,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import React, {useState} from 'react';
import HeaderComponent from '../../components/Header';
import textStyles from '../../components/textStyles';
import {useNavigation, useRoute} from '@react-navigation/native';
import {rejectLoanRequests} from '../../service/api';
import Toast from 'react-native-toast-message';
import { useTranslation } from 'react-i18next';

const {width, height} = Dimensions.get('window');

const RejectLoan = () => {
    const {t} = useTranslation();
  const navigation = useNavigation();
  const route = useRoute();
  const [rejectReason, setRejectReason] = useState('');

  const allFieldsFilled = rejectReason !== '';

  const onClickRejectLoanRequest = async () => {
    try {
      const body = {
        reasonOfRejection: rejectReason,
      };
      const response = await rejectLoanRequests(body, route.params?.loanId);
      console.log('🚀 ~ onClickRejectLoanRequest ~ response:', response);
      Toast.show({
        type: 'success',
        text1: t('loan_request_rejected'),
        text2: response.message,
      });
      navigation.goBack();
    } catch (error) {
      console.log('🚀 ~ onClickRejectLoanRequest ~ error:', error);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <HeaderComponent title={t("Reject loan")} />
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.container}>
        <View>
          <View style={styles.row}>
            <View style={styles.columnLeft}>
              <Text style={[textStyles.bodyTable, styles.textColor]}>
                {t("Booking ID")}
              </Text>
            </View>
            <View style={styles.columnRight}>
              <Text style={[textStyles.headingH8, styles.textColor]}>
                #244465
              </Text>
            </View>
          </View>

          <View style={styles.row}>
            <View style={styles.columnLeft}>
              <Text style={[textStyles.bodyTable, styles.textColor]}>
                {t("Booking Date")}
              </Text>
            </View>
            <View style={styles.columnRight}>
              <Text style={[textStyles.headingH8, styles.textColor]}>
                {t("20 Mar, Wed")}
              </Text>
            </View>
          </View>
        </View>

        <Text style={[textStyles.bodyB3, styles.textColor]}>
          {t("Pleasementionreasons")}
        </Text>

        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
          <TextInput
            multiline={true}
            placeholder={t("reject_reason_placeholder")}
            placeholderTextColor={'#CCCCCC'}
            style={[
              rejectReason === '' ? textStyles.bodyB3 : textStyles.headingH8,
              styles.textInput,
            ]}
            onChangeText={text => setRejectReason(text)}
            value={rejectReason}
            onKeyPress={(e) => {
              if (e.nativeEvent.key === 'Enter' || e.nativeEvent.key === 'return') {
                Keyboard.dismiss();
              }
            }}
          />
        </KeyboardAvoidingView>
        <View style={styles.buttonModalContainer}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={[styles.reject, {borderColor: '#07294B'}]}
            activeOpacity={0.7}>
            <Text style={[styles.rejectText, {color: '#07294B'}]}>{t("Back")}</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={onClickRejectLoanRequest}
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
              {t("Reject loan")}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
      </TouchableWithoutFeedback>
    </SafeAreaView>
  );
};

export default RejectLoan;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    gap: 20,
  },
  row: {
    flexDirection: 'row',
    marginVertical: 8,
  },
  columnLeft: {
    width: '50%',
    alignItems: 'flex-start',
  },
  columnRight: {
    width: '50%',
    alignItems: 'flex-start',
  },
  textColor: {
    color: '#1C1C1C',
    paddingVertical:3
  },
  textInput: {
    width: '100%',
    height: 140,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#9F9F9F',
    color: 'black',
    padding: 16,
    backgroundColor: 'white',
    textAlignVertical: 'top',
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