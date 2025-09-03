import {NavigationProp, useNavigation} from '@react-navigation/native';
import {AxiosError} from 'axios';
import React, {useEffect, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {
  Dimensions,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {PaperProvider, RadioButton} from 'react-native-paper';
import Toast from 'react-native-toast-message';
import Calender from '../../assets/Calender';
import CalendarModal from '../../components/Calendar';
import CustomButton from '../../components/CustomButton';
import CustomInputText from '../../components/CustomInputText';
import HeaderComponent from '../../components/Header';
import textStyles from '../../components/textStyles';
import Layout from '../../layouts/layout';
import {Booking, GradeAndDeposit, authApi} from '../../service/api';
import {WithdrawalDetails, addDeposit} from '../../types/entities';
import {convertDate} from '../../utils/date';
import DropdownInput from '../../components/customDropdown';

interface DateObject {
  dateString: string;
  day: number;
  month: number;
  timestamp: number;
  year: number;
}
const {width, height} = Dimensions.get('window');
const NewDeposit = () => {
  const {t} = useTranslation();
  const [isClickedCommodity, setIsClickedCommodity] = useState<
    boolean | undefined
  >(false);
  const [SelectedCommodity, setSelectedCommodity] = useState<string>('');
  const [showCalender, setshowCalender] = useState<boolean>(false);
  const [ModalType, setModalType] = useState<string>('');
  const [DepositDate, setDepositDate] = useState<string>('');
  const [RevalidationDate, setRevalidationDate] = useState<string>('');
  const [ExpiryDate, setExpiryDate] = useState<string>('');
  const [SlotNo, setSlotNo] = useState<string>('');
  const navigation = useNavigation<NavigationProp<Record<string, object>>>();
  const [checked, setChecked] = useState('');
  const [booking, setBooking] = useState<string[]>([]);
  const [StaticData, setStaticData] = useState<WithdrawalDetails[]>([]);
  const [bookingDetails, setBookingDetails] = useState<string[]>([]);
  const [bookingId, setBookingId] = useState<string[]>([]);
  const [bookingid, setbookingid] = useState<string>('');
  const [tobeGraded, settobeGraded] = useState<boolean>(true);
  // Temp fix
  const formatDate = (date: string) => {
    if (date === '') {
      return '';
    }
    console.log(date);

    const parts = date.split(' ');
    console.log(parts);

    const day = parts[0].padStart(2, '0');
    const month = parts[1];
    const year = parts[2];
    const months: {[key: string]: string} = {
      Jan: '01',
      Feb: '02',
      Mar: '03',
      Apr: '04',
      May: '05',
      Jun: '06',
      Jul: '07',
      Aug: '08',
      Sept: '09',
      Sep: '09',
      Oct: '10',
      Nov: '11',
      Dec: '12',
    };
    const monthNumber = months[month];
    return `${year}-${monthNumber}-${day}`;
  };
  const Booking_ID = [
    {booking_ID: '#78877'},
    {booking_ID: '#78878'},
    {booking_ID: '#78879'},
    {booking_ID: '#78880'},
    {booking_ID: '#88877'},
    {booking_ID: '#18877'},
    {booking_ID: '#68877'},
  ];

  useEffect(() => {
    const getData = async () => {
      const response = await Booking.get_all_bookings_farmer();
      
      // Handle paginated response format
      let temp;
      if (response && response.data) {
        temp = response.data;
      } else if (Array.isArray(response)) {
        temp = response;
      } else {
        console.error('Unexpected response format:', response);
        temp = [];
      }
      
      temp = temp.filter(item => item.isAccepted);
      temp = temp.filter(item => !item.isBookingDeposited);
      console.log(temp[0], 103);
      setBooking(temp.map(item => item.bookingId!));
      setBookingId(temp.map(item => item._id!));
      setStaticData(temp);
    };
    getData();
    console.log(booking);
  }, []);

  // Helper to validate date format
  const isValidDate = (dateString: string) => {
    if (!dateString) return false;
    // Check if it matches YYYY-MM-DD format
    return /^\d{4}-\d{2}-\d{2}$/.test(dateString);
  };

  const handleChangeDate = (date: DateObject) => {
    setshowCalender(false);
    const selectedDate = new Date(date.dateString);
    const month = selectedDate.toLocaleString('default', {
      month: 'short',
    });
    const day = selectedDate.getDate();
    const year = selectedDate.getFullYear();

    ModalType === 'Deposit date'
      ? setDepositDate(`${day} ${month} ${year}`)
      : ModalType === 'Revalidation date'
      ? setRevalidationDate(`${day} ${month} ${year}`)
      : setExpiryDate(`${day} ${month} ${year}`);
    setModalType('');
  };

  const handlePressedDepositDate = () => {
    if (ModalType === 'Revalidation date' || ModalType === 'Expiry date') {
      setModalType('Deposit date');
      setshowCalender(true);
    } else {
      setshowCalender(!showCalender);
      setModalType('Deposit date');
    }
  };

  const handlePressedRevalidationDate = () => {
    if (ModalType === 'Deposit date' || ModalType === 'Expiry date') {
      setModalType('Revalidation date');
      setshowCalender(true);
    } else {
      setshowCalender(!showCalender);
      setModalType('Revalidation date');
    }
  };

  const handlePressedExpiryDate = () => {
    if (ModalType === 'Deposit date' || ModalType === 'Revalidation date') {
      setModalType('Expiry date');
      setshowCalender(true);
    } else {
      setshowCalender(!showCalender);
      setModalType('Expiry date');
    }
  };

  useEffect(() => {
    checked == 'exchangeCommodity' ? setRevalidationDate('') : null;
  }, [checked]);

  const allFieldsFilled =
    SlotNo !== '' &&
    SelectedCommodity !== '' &&
    DepositDate !== '' &&
    ExpiryDate !== '' &&
    checked !== '' && // Make sure commodity type is selected
    (checked === 'non-exchangeCommodity' ? RevalidationDate !== '' : true);

  console.log(bookingDetails,  868);
  const heading = [
    'Name',
    'Email id',
    'Warehouse name',
    'Commodity',
    'Start date',
    'End date',
    'Total weight',
    'Total actual weight',
    'Total no of bags',
    'Bag size',
  ];
  const renderText = (item: string, index: number) => {
    return (
      <View style={styles.requestTextContainer}>
        <Text style={styles.desc}>{item}</Text>
        <Text style={styles.value}>{bookingDetails[index]}</Text>
      </View>
    );
  };
  const handleSelected = async (item: string) => {
    try {
      console.log('[item]', item);
      setSelectedCommodity(item);
      setbookingid(bookingId[booking.indexOf(item)]);
      const temp: WithdrawalDetails = StaticData[booking.indexOf(item)];
      console.log(temp, 990);
      
      if (!temp || !temp.user) {
        Toast.show({
          type: 'warning',
          text1: 'Incomplete Booking',
          text2: 'This booking may be missing required data. Please select another booking.',
        });
        return;
      }
      
      const user_id = temp.user;
      const userDetails = await authApi.getUser(user_id);
      
      if (!temp.warehouse || !temp.Commodity || temp.Commodity.length === 0) {
        Toast.show({
          type: 'warning',
          text1: 'Incomplete Booking',
          text2: 'This booking is missing warehouse or commodity data.',
        });
        return;
      }
      
      setBookingDetails([
        userDetails.firstName || 'N/A',
        userDetails.email || 'N/A',
        temp.warehouse?.warehouse_name || 'N/A',
        temp.Commodity[0]?.name || 'N/A',
        convertDate(temp.fromDate) || 'N/A',
        convertDate(temp.toDate) || 'N/A',
        (temp.totalWeight || 'N/A') + 'MT',
        (temp.totalWeight || 'N/A') + 'MT',
        temp.noOfBags || 'N/A',
        temp.bagSize || 'N/A',
      ]);
      console.log(1);
      setIsClickedCommodity(!isClickedCommodity);
    } catch (error) {
      console.error('Error selecting booking:', error);
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: 'Failed to load booking details. Please try another booking.',
      });
    }
  };
  const handleSubmit = async () => {
    console.log(bookingDetails);

    if (!checked) {
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: 'Please select a commodity type (Exchange or Non-exchange)',
      });
      return;
    }

    // Check if the booking exists in the StaticData
    const bookingIndex = bookingId.indexOf(bookingid);
    if (bookingIndex === -1) {
      Toast.show({
        type: 'error',
        text1: 'Invalid Booking',
        text2: 'Selected booking not found. Please select a valid booking.',
      });
      return;
    }

    // Double-check that the booking hasn't been deposited already
    const selectedBooking = StaticData[bookingIndex];
    if (selectedBooking && selectedBooking.isBookingDeposited === true) {
      Toast.show({
        type: 'error',
        text1: 'Already Deposited',
        text2: 'This booking has already been deposited.',
      });
      return;
    }

    // Use proper field name (expiraryDate as per the API definition)
    const payload: addDeposit = {
      bookingId: bookingid,
      depositDate: formatDate(DepositDate),
      slotNumber: SlotNo,
      expiraryDate: formatDate(ExpiryDate),  // Keep the field name as in the type definition
      commodityType: checked,
      // Add weighbridge data in the exact format expected by the API
      weighbridge: {
        date: formatDate(DepositDate),
        weight: bookingDetails[6]?.replace('MT', '').trim() || "0",
        transactionId: `WB-${SlotNo}-${Date.now().toString().slice(-6)}`,
        vehicleNumber: `VH-${SlotNo}`,
      }
    };

    if (checked !== 'exchangeCommodity') {
      console.log(checked);
      payload.revalidationDate = formatDate(RevalidationDate);
    }

    try {
      console.log("Submitting deposit with payload:", JSON.stringify(payload));
      
      // Additional validation for dates
      if (!isValidDate(payload.depositDate) || !isValidDate(payload.expiraryDate)) {
        Toast.show({
          type: 'error',
          text1: 'Invalid Dates',
          text2: 'Please ensure all dates are in the correct format (YYYY-MM-DD)',
        });
        return;
      }
      
      // Make sure we have weighbridge data
      if (!payload.weighbridge) {
        Toast.show({
          type: 'error',
          text1: 'Missing Weighbridge Data',
          text2: 'Weighbridge data is required for deposit.',
        });
        return;
      }
      
      const response = await GradeAndDeposit.addDeposit(payload);
      console.log("Deposit response:", response);
      
      if (tobeGraded) {
        navigation.navigate('Pending transition', {});
      } else {
        navigation.goBack();
      }
      Toast.show({
        type: 'success',
        text2: 'Deposit added successfully !',
        text1: 'Success!',
      });
    } catch (error) {
      if (error instanceof AxiosError) {
        console.error('Axios error: ', error.message);
        console.error('Response data: ', error.response?.data);
        console.error('Status: ', error.response?.status);
        
        // Log the full error for debugging
        console.log('Full error details:', JSON.stringify(error.response?.data));
        
        // Handle the specific Wedbridge error
        if (error.response?.data?.error?.includes('Wedbridge data not found') || 
            error.response?.data?.message?.includes('Wedbridge data not found')) {
          Toast.show({
            type: 'error',
            text1: 'Weighbridge Data Missing',
            text2: 'This booking requires specific weighbridge data. Please contact support.',
          });
        } else {
          Toast.show({
            type: 'error',
            text1: 'An error occurred!',
            text2: error.response?.data?.error || error.response?.data?.message || 'Unknown error',
          });
        }
      } else {
        console.error('Unknown error: ', error);
        Toast.show({
          type: 'error',
          text1: 'An error occurred!',
          text2: 'Something went wrong. Please try again.',
        });
      }
    }
  };

  return (
    // <Layout>
    <PaperProvider>
    <SafeAreaView style={{flex: 1, backgroundColor: '#FFFFFF'}}>
      <View >
        <HeaderComponent title={'New deposit'} />
        <ScrollView scrollEnabled={true}>
          <View style={{gap: 16, paddingHorizontal: 16, marginBottom: 20, paddingBottom: 80}}>
              <DropdownInput
                selectedValue={SelectedCommodity}
                setSelectedValue={handleSelected}
                items={booking}
                label={t('Booking ID')}
                placeholder="Booking ID"
              />
            {bookingDetails.length > 0 && (
              <View style={styles.requestContainer}>
                {heading.map((item, index) => renderText(item, index))}
              </View>
            )}
            <View
              style={{
                width: '100%',
                height: 56,
                justifyContent: 'space-between',
                flexDirection: 'row',
              }}>
              <TouchableOpacity
                onPress={handlePressedDepositDate}
                style={{
                  width: '48%',
                  borderWidth: 0.5,
                  height: '100%',
                  borderRadius: 8,
                  flexDirection: 'row',
                  alignItems: 'center',
                }}>
                <View
                  style={{
                    justifyContent: 'center',
                    marginLeft: 14,
                    marginRight: 9.5,
                  }}>
                  <Calender />
                </View>
                <View>
                  {DepositDate == '' ? null : (
                    <Text style={textStyles.bodyB4}>{t('Deposit date')}</Text>
                  )}
                  <Text
                    style={
                      DepositDate == ''
                        ? textStyles.bodyB3
                        : [textStyles.headingH8, {color: 'black'}]
                    }>
                    {DepositDate == '' ? t('Deposit date') : DepositDate}
                  </Text>
                </View>
              </TouchableOpacity>
              <View
                style={{
                  width: '48%',
                  borderWidth: 0.5,
                  height: '100%',
                  borderRadius: 8,
                  flexDirection: 'row',
                  alignItems: 'center',
                }}>
                <CustomInputText
                  PlaceHolder="Slot number"
                  onTextChange={text => setSlotNo(text)}
                  //keyboard="numeric"
                />
              </View>
            </View>
            <View
              style={{
                width: '100%',
                height: 56,
                justifyContent: 'space-between',
                flexDirection: 'row',
              }}>
              {checked !== 'exchangeCommodity' ? (
                <TouchableOpacity
                  onPress={handlePressedRevalidationDate}
                  style={{
                    width: '48%',
                    borderWidth: 0.5,
                    height: '100%',
                    borderRadius: 8,
                    flexDirection: 'row',
                    alignItems: 'center',
                  }}>
                  <View
                    style={{
                      justifyContent: 'center',
                      marginLeft: 14,
                      marginRight: 9.5,
                    }}>
                    <Calender />
                  </View>
                  <View>
                    {RevalidationDate == '' ? null : (
                      <Text style={textStyles.bodyB4}>
                        {t('Revalidation date')}
                      </Text>
                    )}
                    <Text
                      style={[
                        RevalidationDate == ''
                          ? textStyles.bodyB3
                          : [textStyles.headingH8, {color: 'black'}],
                        {width: 103},
                      ]}>
                      {RevalidationDate == ''
                        ? t('Revalidation date')
                        : RevalidationDate}
                    </Text>
                  </View>
                </TouchableOpacity>
              ) : (
                <View
                  style={{
                    borderColor: '#FFFFFF',
                    width: '48%',
                    borderWidth: 0.5,
                    height: '100%',
                    borderRadius: 8,
                    flexDirection: 'row',
                    alignItems: 'center',
                    backgroundColor: '#E0E1E1',
                  }}>
                  <View
                    style={{
                      justifyContent: 'center',
                      marginLeft: 14,
                      marginRight: 9.5,
                    }}>
                    <Calender />
                  </View>
                  <View>
                    {RevalidationDate == '' ? null : (
                      <Text style={textStyles.bodyB4}>
                        {t('Revalidation date')}
                      </Text>
                    )}
                    <Text
                      style={[
                        RevalidationDate == ''
                          ? textStyles.bodyB3
                          : [textStyles.headingH8, {color: 'black'}],
                        {width: 103},
                      ]}>
                      {RevalidationDate == ''
                        ? 'Revalidation date'
                        : RevalidationDate}
                    </Text>
                  </View>
                </View>
              )}

              <TouchableOpacity
                onPress={handlePressedExpiryDate}
                style={{
                  width: '48%',
                  borderWidth: 0.5,
                  height: '100%',
                  borderRadius: 8,
                  flexDirection: 'row',
                  alignItems: 'center',
                }}>
                <View
                  style={{
                    justifyContent: 'center',
                    marginLeft: 14,
                    marginRight: 9.5,
                  }}>
                  <Calender />
                </View>
                <View>
                  {ExpiryDate == '' ? null : (
                    <Text style={textStyles.bodyB4}>{t('Expiry date')}12</Text>
                  )}
                  <Text
                    style={
                      ExpiryDate == ''
                        ? textStyles.bodyB3
                        : [textStyles.headingH8, {color: 'black'}]
                    }>
                    {ExpiryDate == '' ? t('Expiry date') : ExpiryDate}
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
            <View style={{gap: -5}}>
              <View style={styles.radioButton}>
                <RadioButton
                  value="Pledge"
                  status={
                    checked === 'exchangeCommodity' ? 'checked' : 'unchecked'
                  }
                  onPress={() => setChecked('exchangeCommodity')}
                />
                <Text style={styles.radioButtonText}>
                  {t('Exchange commodity')}
                </Text>
              </View>
              <View style={styles.radioButton}>
                <RadioButton
                  value="Pledge"
                  status={
                    checked === 'non-exchangeCommodity'
                      ? 'checked'
                      : 'unchecked'
                  }
                  onPress={() => setChecked('non-exchangeCommodity')}
                />
                <Text style={styles.radioButtonText}>
                  {t('Non-exchange commodity')}
                </Text>
              </View>

              
            </View>
            <View>
              <Text
                style={{
                  fontSize: 18,
                  fontWeight: '400',
                  color: 'black',
                }}>
                {t('Grading')}
              </Text>
            </View>

            <View style={styles.radioButtonsContainer}>
              <View style={styles.radioButton}>
                <RadioButton
                  value="Pledge"
                  status={tobeGraded === true ? 'checked' : 'unchecked'}
                  onPress={() => settobeGraded(true)}
                />
                <Text style={styles.radioButtonText}>{t('Yes')}</Text>
              </View>

              <View style={styles.radioButton}>
                <RadioButton
                  value="Pledge"
                  status={tobeGraded === false ? 'checked' : 'unchecked'}
                  onPress={() => settobeGraded(false)}
                />
                <Text style={styles.radioButtonText}>{t('No')}</Text>
              </View>
            </View>

            <CustomButton
              text="save_deposit"
              txtcolor="#FFFFFF"
              bgcolor="#0C447D"
              borderColor="#0C447D"
              role="iButton"
              onPress={() => handleSubmit()}
              disabled={!allFieldsFilled}
            />
          </View>
        </ScrollView>
      </View>
      <CalendarModal
        toggleCalendar={showCalender}
        setDate={
          ModalType === 'Deposit date'
            ? setDepositDate
            : ModalType === 'Revalidation date'
            ? setRevalidationDate
            : setExpiryDate
        }
        handleToggleCalendar={() => setshowCalender(false)}
      />
    </SafeAreaView>
    {/* // </Layout> */}
    </PaperProvider>
  );
};

export default NewDeposit;

const styles = StyleSheet.create({
  calender: {
    backgroundColor: 'white',
    width: '100%',
    zIndex: 1,
    position: 'absolute',
    top: '7%',
    left: '4.8%',
    borderWidth: 0.5,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: {width: 5, height: 2},
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  commodityScrollView: {
    backgroundColor: 'white',
    width: '100%',
    zIndex: 1,
    position: 'absolute',
    top: '105%',
    // left: '4.8%',
    height: 228,
    borderWidth: 0.5,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: {width: 5, height: 2},
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  radioButtonsContainer: {
    padding: 4,
    zIndex: 10,
  },
  radioButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  radioButtonText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1C1C1C',
  },
  // radioButton: {
  //   flexDirection: 'row',
  //   alignItems: 'center',
  // },
  // radioButtonText: {
  //   ...textStyles.bodyB3,
  //   color: '#1C1C1C',
  // },
  requestContainer: {
    width: '100%',
    height: 'auto',
    alignSelf: 'center',
    borderColor: '#C1C4C2',
    borderWidth: 1,
    borderRadius: 8,
    paddingLeft: '5%',
    paddingVertical: '5%',
    // marginTop: 24,
  },
  requestTextContainer: {
    height: height * 0.045,
    flexDirection: 'row',
  },
  desc: {
    fontFamily: 'NotoSerif-Regular',
    color: 'black',
    fontSize: 12,
    flex: 1,
  },
  value: {
    fontFamily: 'Poppins-SemiBold',
    color: 'black',
    fontSize: 11,
    flex: 1,
  },
});
