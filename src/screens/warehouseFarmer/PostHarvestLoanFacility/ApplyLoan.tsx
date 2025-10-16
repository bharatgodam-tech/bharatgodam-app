import React, {useEffect, useState} from 'react';
import {
  Dimensions,
  KeyboardAvoidingView,
  Modal,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import HeaderComponent from '../../../components/Header';
import textStyles from '../../../components/textStyles';
//import {Checkbox, RadioButton} from 'react-native-paper';
import {useNavigation} from '@react-navigation/native';
import {
  CodeField,
  Cursor,
  useBlurOnFulfill,
  useClearByFocusCell,
} from 'react-native-confirmation-code-field';
import Toast from 'react-native-toast-message';
import {useSelector} from 'react-redux';
import Cross from '../../../assets/Cross';
import CustomButton from '../../../components/CustomButton';
import CustomCheckBox from '../../../components/customCheckBox';
import DropdownInput from '../../../components/customDropdown';
import CustomInputText from '../../../components/CustomInputText';
import {RootState} from '../../../redux/store';
import {applyLoan, Booking, Withdrawalapi} from '../../../service/api';
import {FarmerBooking, User} from '../../../types/entities';
import {getToken} from '../../../utils/auth';
import {convertDate} from '../../../utils/date';
import {useTranslation} from 'react-i18next';

const {width, height} = Dimensions.get('window');

const token = getToken();

const banks = [
  {id: '1', name: 'State Bank of India (SBI)'},
  {id: '2', name: 'Bank of Baroda'},
  {id: '3', name: 'Punjab National Bank (PNB)'},
  {id: '4', name: 'Bank of Maharashtra'},
  {id: '5', name: 'Canara Bank'},
  {id: '6', name: 'ICICI Bank'},
  {id: '7', name: 'Bank of India'},
  {id: '8', name: 'Central Bank of India'},
];

const ApplyLoan = () => {
  const {t} = useTranslation();
  const navigation = useNavigation();
  const [isClickedBookingId, setIsClickedBookingId] = useState<
    boolean | undefined
  >(false);
  const [SelectedBookingId, setSelectedBookingId] = useState<string>('');
  const [user, setUser] = useState<User | null>(null);
  const [Banks, setBanks] = useState<string[]>(banks.map(bank => bank.name));
  // console.log(SelectedBookingId);
  const [selectedPledge, setSelectedPledge] = useState('');
  const [estimatedLoanAmount, setEstimatedLoanAmount] = useState('');
  const [bookings, setbookings] = useState<FarmerBooking[] | []>([]);
  const [SelectedBooking, setSelectedBooking] = useState<FarmerBooking | null>(
    null,
  );
  const [otp, setOtp] = useState(false);
  const [verifyOtp, setVerifyOtp] = useState(false);
  const [code, setCode] = useState('');
  const ref = useBlurOnFulfill({value: code, cellCount: 4});
  const [props, getCellOnLayoutHandler] = useClearByFocusCell({
    value: code,
    setValue: setCode,
  });
  //const[SelectedBookingId, setSelectedBookingId] = useState()

  const fetchBookings = async () => {
    try {
      const response = await Booking.get_all_bookings_farmer();
      // Handle both old and new API response formats
      if (response && response.data) {
        // New format with pagination
        setbookings(response.data);
      } else if (Array.isArray(response)) {
        // Old format (direct array)
        setbookings(response);
      } else {
        console.error('Unexpected response format:', response);
        setbookings([]);
      }
    } catch (error) {
      console.error('Error fetching bookings:', error);
      setbookings([]);
    }
  };

  const role = useSelector((state: RootState) => state.user.role);

  useEffect(() => {
    fetchBookings();
    // console.log(bookings);
  }, []);

  useEffect(() => {
    console.log('SelectedBookingId', SelectedBookingId)
    const fetchBookings = async () => {
      const response = await Booking.get_bookings_by_bookingid(
        SelectedBookingId,
      );
      console.log(response, 11);
      setBanks(response?.warehouse?.bank_accounts);

      setSelectedBooking(response);
      //const user = await authApi.getUser(response.user)
      setUser(response.user);
    };

    fetchBookings();
    // console.log(bookings);
  }, [SelectedBookingId]);

  // const banks = [
  //   {id: '1', name: 'State Bank of India (SBI)'},
  //   {id: '2', name: 'Bank of Baroda'},
  //   {id: '3', name: 'Punjab National Bank (PNB)'},
  //   {id: '4', name: 'Bank of Maharashtra'},
  //   {id: '5', name: 'Canara Bank'},
  //   {id: '6', name: 'ICICI Bank'},
  //   {id: '7', name: 'Bank of India'},
  //   {id: '8', name: 'Central Bank of India'},
  // ];

  const allFieldsFilled =
    SelectedBookingId !== '' &&
    selectedPledge.length > 0 &&
    estimatedLoanAmount !== '';
  const today = new Date();
  const formattedToday = today
    .toLocaleDateString('en-GB')
    .split('/')
    .reverse()
    .join('-'); // Format as 'dd-mm-yyyy'

  const futureDate = new Date(today);
  futureDate.setMonth(today.getMonth() + 10);
  const formattedFutureDate = futureDate
    .toLocaleDateString('en-GB')
    .split('/')
    .reverse()
    .join('-'); // Format as 'dd-mm-yyyy'
  const handleSendRequest = async () => {
    const body = {
      bookingId: SelectedBooking?._id,
      pledge: selectedPledge,
      loanType: 'CROP-LOAN',
      loanAmount: estimatedLoanAmount,
      loanTerm: '10 months',
      interestRate: 5,
      disbursementDate: formattedToday,
      maturityDate: formattedFutureDate,
    };
    try {
      const response = await applyLoan(body);
      console.log('🚀 ~ handleSendRequest ~ response:', response.data);
      Toast.show({
        type: 'success',
        text1: t('Loan_Applied_Successfully'),
        text2: response.data.message,
      });
      navigation.goBack();
    } catch (error) {
      console.log('Error while applying for loan', error);
    }
  };
  return (
    <SafeAreaView style={styles.safeArea}>
      <HeaderComponent title={t("Apply_loan")} />
      <KeyboardAvoidingView
                style={{ flex: 1 }}
                behavior={Platform.OS === 'ios' ? 'height' : 'height'}
              >
      <ScrollView>
      <View style={{ position: 'relative', zIndex: 10, gap: SelectedBooking ? 0 : 16,
          paddingHorizontal: 16,
  }}>
        <DropdownInput
          items={bookings && bookings.length > 0 ? bookings.map(item => item.bookingId!) : []}
          selectedValue={SelectedBookingId}
          setSelectedValue={setSelectedBookingId}
          label={t("booking_id")}
          placeholder={t("booking_id")}
          topp={'45%'}
          leftt={'4%'}
        />
      {SelectedBooking && (
  <>
    <View style={styles.selectedBookingContainer}>
      <View style={styles.requestTextContainer}>
        <Text style={styles.desc}>{t('warehouse_name')}</Text>
        <Text style={styles.value}>
          {SelectedBooking.warehouse?.warehouse_name}
        </Text>
      </View>
      <View style={styles.requestTextContainer}>
        <Text style={styles.desc}>{t('Warehouse_ID')}</Text>
        <Text style={styles.value}>
          {SelectedBooking.warehouse?.warehouse_id}
        </Text>
      </View>
      <View style={styles.requestTextContainer}>
        <Text style={styles.desc}>{t('Commodity')}</Text>
        <Text style={styles.value}>
          {SelectedBooking.Commodity?.[0]?.name}
        </Text>
      </View>

      <View style={styles.requestTextContainer}>
        <Text style={styles.desc}>{t('Start Date')}</Text>
        <Text style={styles.value}>
          {convertDate(SelectedBooking.fromDate)}
        </Text>
      </View>

      <View style={styles.requestTextContainer}>
        <Text style={styles.desc}>{t('End Date')}</Text>
        <Text style={styles.value}>
          {convertDate(SelectedBooking.toDate)}
        </Text>
      </View>

      <View style={styles.requestTextContainer}>
        <Text style={styles.desc}>{t('Total weight')}</Text>
        <Text style={styles.value}>
          {SelectedBooking.totalWeight}
        </Text>
      </View>

      <View style={styles.requestTextContainer}>
        <Text style={styles.desc}>{t('Total actual weight')}</Text>
        <Text style={styles.value}>
          {SelectedBooking.totalActualWeight ?? SelectedBooking.totalWeight}
        </Text>
      </View>

      <View style={styles.requestTextContainer}>
        <Text style={styles.desc}>{t('Total no of bags')}</Text>
        <Text style={styles.value}>
          {SelectedBooking.noOfBags}
        </Text>
      </View>

      <View style={styles.requestTextContainer}>
        <Text style={styles.desc}>{t('Bag size')}</Text>
        <Text style={styles.value}>
          {SelectedBooking.bagSize ? SelectedBooking.bagSize.replace(/ kg$/i, '') : SelectedBooking.bagSize}
        </Text>
      </View>

      <View style={styles.requestTextContainer}>
        <Text style={styles.desc}>{t('KYC_verification')}</Text>
        <Text style={styles.value}>
          {SelectedBooking.kycVerified ? 'Yes' : 'No'}
        </Text>
      </View>
    </View>

    <Text
      style={[
        textStyles.headingH7,
        { color: '#1C1C1C', zIndex: -5, marginVertical: 20 },
      ]}
    >
      {t('Select_pledge')}
    </Text>

    <View style={styles.container}>
      <ScrollView>
        {Banks?.map((bank, index) => (
          <View key={index} style={styles.bankContainer}>
            {selectedPledge === bank ? (
              <CustomCheckBox
                style={{
                  width: 24,
                  height: 24,
                  borderRadius: 4,
                  borderColor: '#707371',
                  justifyContent: 'center',
                  alignItems: 'center',
                  marginHorizontal: 6,
                  marginVertical: 6,
                }}
                value={true}
                onPress={() =>
                  setSelectedPledge(selectedPledge === bank ? '' : bank)
                }
              />
            ) : (
              <TouchableOpacity
                style={styles.uncheckedBox}
                onPress={() => setSelectedPledge(bank)}
              >
                <View style={styles.innerUncheckedBox} />
              </TouchableOpacity>
            )}
            <Text style={[textStyles.bodyB3, { color: '#08090A' }]}>
              {bank}
            </Text>
          </View>
        ))}
      </ScrollView>
    </View>

    <View style={styles.inputWrapper}>
      <CustomInputText
        PlaceHolder={t("Estimated_loan_amount")}
        txt={estimatedLoanAmount}
        onTextChange={setEstimatedLoanAmount}
        keyboard="numeric"
      />
    </View>
  </>
)}


        <View style={{alignItems:'center'}}>
          <CustomButton
            role="iButton"
            text={t("send_Request")}
            txtcolor="#FFFFFF"
            bgcolor="#0C447D"
            borderColor="#0C447D"
            onPress={async () => {
              if (role === 'user') {
                handleSendRequest();
              } else {
                await Withdrawalapi.sendOTP(user?.phone || '');
                setVerifyOtp(true);
              }
            }}
            disabled={!allFieldsFilled}
          />
        </View>
      </View>
      <Modal transparent={true} visible={verifyOtp}>
        <TouchableOpacity
          style={styles.modalContainer}
          onPress={() => setVerifyOtp(!verifyOtp)}>
          <View style={[styles.modalInnerContainer, {height: '40%'}]}>
            <TouchableOpacity
              style={{alignItems: 'flex-end'}}
              onPress={() => setVerifyOtp(!verifyOtp)}>
              <Cross />
            </TouchableOpacity>
            <Text style={[styles.selectedText, {textAlign: 'center'}]}>
             {t("verify_otp")}
            </Text>
            <Text style={styles.otpPrompt}>
             {t("enter_otp")}
            </Text>
            <CodeField
              ref={ref}
              {...props}
              value={code}
              onChangeText={setCode}
              cellCount={4}
              rootStyle={styles.codeFieldRoot}
              keyboardType="number-pad"
              textContentType="oneTimeCode"
              renderCell={({index, symbol, isFocused}) => (
                <Text
                  key={index}
                  style={[styles.cell, isFocused && styles.focusCell]}
                  onLayout={getCellOnLayoutHandler(index)}>
                  {symbol || (isFocused ? <Cursor /> : null)}
                </Text>
              )}
            />
            {code.length === 4 ? (
              <TouchableOpacity style={styles.OTPButton}>
                <Text
                  style={styles.acceptText}
                  onPress={async () => {
                    try {
                      const response = await Withdrawalapi.verifyOTP(
                        code,
                        user?.phone!,
                      );
                      if (response) {
                        setVerifyOtp(false);
                        handleSendRequest();
                      } else {
                        Toast.show({
                          type: 'error',
                          text1: t('Error'),
                          text2: t('Incorrect_OTP'),
                        });
                      }
                    } catch (error) {
                      console.log(error);
                      Toast.show({
                        type: 'error',
                        text1: t('Error'),
                        text2: t('Invalid_OTP'),
                      });
                    }
                  }}>
                  {t("verify_otp")}
                </Text>
              </TouchableOpacity>
            ) : (
              <TouchableOpacity
                style={[styles.OTPButton, {backgroundColor: '#989E9A'}]}>
                <Text style={[styles.rejectText, {color: 'black'}]} disabled>
                {t("verify_otp")}
                </Text>
              </TouchableOpacity>
            )}
          </View>
        </TouchableOpacity>
      </Modal>
      </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default ApplyLoan;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    height: '100%',
    backgroundColor: '#fff',
  },
  selectedBookingContainer: {
    backgroundColor: '#F7F7F7',
    paddingHorizontal: '2%',
    paddingVertical: '4%',
    borderRadius: 8,
    marginTop: 16,
    zIndex: -10,
  },
  container: {
    zIndex: -5,
    gap: 24,
    paddingHorizontal: 16,
  },
  bookingIdDropDown: {
    borderWidth: 0.5,
    width: '100%',
    borderRadius: 8,
    height: 56,
    paddingLeft: 9.5,
    flexDirection: 'row',
    alignItems: 'center',
  },
  bookingIdInnerContainer: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 6,
  },
  commodityScrollView: {
    backgroundColor: 'white',
    width: '100%',
    zIndex: 10,
    position: 'absolute',
    top: '105%',
    // left: '4.8%',
    // height: 228,
    borderWidth: 0.5,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: {width: 5, height: 2},
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  downArrow: {
    marginRight: 6,
  },

  bankContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  inputWrapper: {
    marginVertical: '5%',
    borderWidth: 1,
    borderRadius: 7,
    borderColor: '#707371',
    zIndex: -5,
  },
  requestContainer: {
    width: '100%',
    height: 'auto',
    alignSelf: 'center',
    // borderColor: '#C1C4C2',
    // borderWidth: 1,
    borderRadius: 8,
    paddingLeft: '5%',
    paddingTop: '5%',
    zIndex: -2,
    backgroundColor: '#F7F7F7',
    // marginTop: 24,
  },
  requestTextContainer: {
    height: height * 0.045,
    flexDirection: 'row',
  },
  desc: {
    fontFamily: 'NotoSerif-Regular',
    color: '#1C1C1C',
    fontSize: 14,
    flex: 1,
    lineHeight: 16.8,
  },
  value: {
    fontFamily: 'Poppins-SemiBold',
    color: '#1C1C1C',
    fontSize: 14,
    flex: 1,
    lineHeight: 16.8,
  },
  uncheckedBox: {
    width: 24,
    height: 24,
    borderRadius: 4,
    borderWidth: 2,
    borderColor: '#707371', // Color of the border for unchecked state
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 6,
    marginVertical: 6,
  },
  innerUncheckedBox: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: 'white',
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
    backgroundColor: '#CEDAE5',
    borderRadius: 10,
  },
  focusCell: {
    borderColor: '#000',
  },
  otpPrompt: {color: 'black', fontSize: 14, fontFamily: 'NotoSerif-Regular'},
  OTPButton: {
    width: '50%',
    height: '20%',
    backgroundColor: '#07294B',
    alignSelf: 'center',
    marginTop: 16,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  acceptText: {
    color: 'white',
    fontFamily: 'Poppins-SemiBold',
    fontSize: 16,
  },
  rejectText: {
    color: '#07294B',
    fontFamily: 'Poppins-SemiBold',
    fontSize: 16,
  },
  modalContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modalInnerContainer: {
    width: '90%',
    height: '25%',
    backgroundColor: 'white',
    borderWidth: 1,
    borderRadius: 8,
    padding: '5%',
  },
  selectedText: {color: 'black', fontFamily: 'Poppins-SemiBold', fontSize: 16},
});
