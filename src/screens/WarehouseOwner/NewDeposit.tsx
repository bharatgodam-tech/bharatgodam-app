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
import {PaperProvider} from 'react-native-paper';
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
import {getToken} from '../../utils/auth';
import {BASE_URL} from '@env';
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
      console.log('DEBUG: formatDate called with empty string');
      return '';
    }
    console.log('DEBUG: formatDate input:', date);

    const parts = date.split(' ');
    console.log('DEBUG: formatDate parts:', parts);

    if (parts.length !== 3) {
      console.log('DEBUG: formatDate - invalid date format, not 3 parts');
      return '';
    }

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
    const formatted = `${year}-${monthNumber}-${day}`;
    console.log('DEBUG: formatDate output:', formatted);
    return formatted;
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
      let temp: any[];
      if (response && response.data) {
        temp = response.data;
      } else if (Array.isArray(response)) {
        temp = response;
      } else {
        console.error('Unexpected response format:', response);
        temp = [];
      }
      
      console.log('DEBUG: All bookings before filtering:', temp);
      console.log('DEBUG: First booking structure:', temp[0]);
      console.log('DEBUG: First booking user field:', temp[0]?.user);
      
      temp = temp.filter(item => item.isAccepted);
      console.log('DEBUG: After isAccepted filter:', temp.length, 'bookings');
      
      temp = temp.filter(item => !item.isBookingDeposited);
      console.log('DEBUG: After isBookingDeposited filter:', temp.length, 'bookings');
      
      // Check different possible user field names
      temp = temp.filter(item => item.user); // Use lowercase 'user' as per FarmerBooking interface
      console.log('DEBUG: After user field filter:', temp.length, 'bookings');
      
      console.log('temp[0]', temp[0]);
      setBooking(temp.map(item => item.bookingId!));
      setBookingId(temp.map(item => item._id!));
      setStaticData(temp);
    };
    getData();
    console.log(booking);
  }, []);

  // Helper to validate date format
  const isValidDate = (dateString: string) => {
    if (!dateString) {
      console.log('DEBUG: isValidDate - empty dateString');
      return false;
    }
    // Check if it matches YYYY-MM-DD format
    const isValid = /^\d{4}-\d{2}-\d{2}$/.test(dateString);
    console.log('DEBUG: isValidDate - input:', dateString, 'isValid:', isValid);
    return isValid;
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
  const handleSelected = async (item: string | string[]) => {
    const selectedItem = Array.isArray(item) ? item[0] : item;
    try {
      console.log('[item]', selectedItem);
      console.log('Available bookings:', booking);
      console.log('Available bookingIds:', bookingId);

      const bookingIndex = booking.indexOf(selectedItem);
      console.log('Booking index found:', bookingIndex);

      if (bookingIndex === -1) {
        console.error('Booking not found in array!');
        Toast.show({
          type: 'error',
          text1: 'Booking Not Found',
          text2: 'The selected booking ID was not found in the available bookings.',
        });
        return;
      }

      const selectedBookingId = bookingId[bookingIndex];
      console.log('Selected bookingId:', selectedBookingId);

      if (!selectedBookingId) {
        console.error('Selected booking ID is empty or undefined');
        Toast.show({
          type: 'error',
          text1: 'Invalid Booking ID',
          text2: 'The selected booking has an invalid ID.',
        });
        return;
      }

      setSelectedCommodity(selectedItem);
      setbookingid(selectedBookingId);
      console.log('✅ Successfully set bookingid to:', selectedBookingId);

      const temp: WithdrawalDetails = StaticData[bookingIndex];
      console.log('Selected booking data:', temp);

      if (!temp) {
        console.error('Booking data is null or undefined');
        Toast.show({
          type: 'error',
          text1: 'Invalid Booking Data',
          text2: 'The selected booking data is corrupted. Please try another booking.',
        });
        return;
      }

      // if (!temp.User) {
      //   console.error('Booking missing User field:', temp);
      //   Toast.show({
      //     type: 'warning',
      //     text1: 'Incomplete Booking',
      //     text2: 'This booking is missing user information. Please select another booking.',
      //   });
      //   return;
      // }

      const user_id = temp.User;
      console.log('Fetching user details for user_id:', user_id);

      let userDetails;
      try {
        userDetails = await authApi.getUser(user_id);
        console.log('User details fetched:', userDetails);
      } catch (userError) {
        console.error('Error fetching user details:', userError);
        // Toast.show({
        //   type: 'error',
        //   text1: 'User Data Error',
        //   text2: 'Failed to load user information for this booking.',
        // });
        return;
      }

      if (!temp.warehouse) {
        console.error('Booking missing warehouse field:', temp);
        Toast.show({
          type: 'warning',
          text1: 'Incomplete Booking',
          text2: 'This booking is missing warehouse information.',
        });
        return;
      }

      if (!temp.commodity || temp.commodity.length === 0) {
        console.error('Booking missing commodity field:', temp);
        Toast.show({
          type: 'warning',
          text1: 'Incomplete Booking',
          text2: 'This booking is missing commodity information.',
        });
        return;
      }

      setBookingDetails([
        userDetails?.firstName || 'N/A',
        userDetails?.email || 'N/A',
        temp.warehouse?.warehouse_name || 'N/A',
        temp.commodity[0]?.itemName || 'N/A',
        convertDate(temp.bookingId?.fromDate) || 'N/A',
        convertDate(temp.bookingId?.toDate) || 'N/A',
        (temp.commodity[0]?.quantity || 'N/A') + 'MT',
        (temp.commodity[0]?.quantity || 'N/A') + 'MT',
        temp.bookingId?.noOfBags || temp.noOfBags || 'N/A',
        temp.bookingId?.bagSize || 'N/A',
      ]);
      console.log('Booking details set successfully');
      setIsClickedCommodity(!isClickedCommodity);
    } catch (error) {
      console.error('Error selecting booking:', error);
      Toast.show({
        type: 'error',
        text1: 'Selection Error',
        text2: 'An unexpected error occurred while selecting the booking. Please try again.',
      });
    }
  };
  const handleSubmit = async () => {
    console.log(bookingDetails);

    console.log('DEBUG: Current bookingid value:', bookingid);
    console.log('DEBUG: bookingid type:', typeof bookingid);
    console.log('DEBUG: bookingid length:', bookingid ? bookingid.length : 'null/undefined');

    if (!bookingid || bookingid.trim() === '') {
      Toast.show({
        type: 'error',
        text1: 'No Booking Selected',
        text2: 'Please select a booking first.',
      });
      return;
    }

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
    console.log('DEBUG: bookingIndex found:', bookingIndex);
    console.log('DEBUG: Available bookingIds:', bookingId);
    
    if (bookingIndex === -1) {
      console.log('DEBUG: Booking ID not found in array');
      Toast.show({
        type: 'error',
        text1: 'Invalid Booking',
        text2: 'Selected booking not found. Please select a valid booking.',
      });
      return;
    }

    // Double-check that the booking hasn't been deposited already
    // Note: WithdrawalDetails interface may not have isBookingDeposited property
    // const selectedBooking = StaticData[bookingIndex];
    // if (selectedBooking && selectedBooking.isBookingDeposited === true) {
    //   Toast.show({
    //     type: 'error',
    //     text1: 'Already Deposited',
    //     text2: 'This booking has already been deposited.',
    //   });
    //   return;
    // }

        // Format dates first
    const depositDateFormatted = formatDate(DepositDate);
    const expiryDateFormatted = formatDate(ExpiryDate);
    
    console.log('DEBUG: Raw dates - DepositDate:', DepositDate, 'ExpiryDate:', ExpiryDate);
    console.log('DEBUG: Formatted dates - depositDate:', depositDateFormatted, 'expiryDate:', expiryDateFormatted);
    
    if (!isValidDate(depositDateFormatted) || !isValidDate(expiryDateFormatted)) {
      console.log('DEBUG: Date validation failed');
      Toast.show({
        type: 'error',
        text1: 'Invalid Dates',
        text2: 'Please ensure all dates are in the correct format (YYYY-MM-DD)',
      });
      return;
    }

    // Get the selected booking data to extract commodity information
    const selectedBooking = StaticData[bookingIndex];
    console.log('DEBUG: Selected booking data:', selectedBooking);
    console.log('DEBUG: Selected booking commodity:', selectedBooking?.commodity);
    console.log('DEBUG: Selected booking full structure:', JSON.stringify(selectedBooking, null, 2));

    let commodityName = '';
    if (selectedBooking?.commodity && selectedBooking.commodity.length > 0) {
      commodityName = selectedBooking.commodity[0]?.itemName || 'Unknown Commodity';
      console.log('DEBUG: Found commodity name from commodity array:', commodityName);
    } else {
      console.log('DEBUG: No commodity information found in booking');
    }

    console.log('DEBUG: Final extracted commodity name:', commodityName);

    if (!commodityName || commodityName === '' || commodityName === 'Unknown Commodity') {
      console.warn('WARNING: Commodity name is empty or unknown! This might cause API issues.');
      Toast.show({
        type: 'warning',
        text1: 'Missing Commodity Information',
        text2: 'The selected booking has incomplete commodity data. Please try selecting a different booking or contact support.',
      });
      // Don't return here, let the user proceed but with a warning
    }

    // Use proper field name (expiraryDate as per the API definition)
    const payload: addDeposit = {
      bookingId: bookingid,
      depositDate: depositDateFormatted,
      slotNumber: SlotNo,
      expiraryDate: expiryDateFormatted,  // Keep the field name as in the type definition
      commodityType: checked,
      commodityName: commodityName,
      // Remove weighbridge data for now - API expects it to exist separately
      // weighbridge: {
      //   date: formatDate(DepositDate),
      //   weight: bookingDetails[6]?.replace('MT', '').trim() || "0",
      //   transactionId: `WB-${SlotNo}-${Date.now().toString().slice(-6)}`,
      //   vehicleNumber: `VH-${SlotNo}`,
      // }
    };

    console.log('DEBUG: Final payload to be sent:', JSON.stringify(payload, null, 2));
    console.log('DEBUG: bookingId in payload:', payload.bookingId);
    console.log('DEBUG: bookingId is empty?', !payload.bookingId || payload.bookingId.trim() === '');

    if (checked !== 'exchangeCommodity') {
      console.log(checked);
      payload.revalidationDate = formatDate(RevalidationDate);
    }

    try {
      console.log("Submitting deposit with payload:", JSON.stringify(payload, null, 2));
      
      // Log additional debugging info for tech lead
      const token = await getToken();
      console.log("🔍 DEBUG INFO FOR TECH LEAD:");
      console.log("📡 URL:", `${BASE_URL}/api/deposit/add`);
      console.log("📦 PAYLOAD:", JSON.stringify(payload, null, 2));
      console.log("🔑 TOKEN:", token ? `${token.substring(0, 20)}...` : "No token found");
      console.log("🔍 END DEBUG INFO");
      
      // Additional validation for dates
      const depositDateFormatted = formatDate(DepositDate);
      const expiryDateFormatted = formatDate(ExpiryDate);
      
      console.log('DEBUG: Raw dates - DepositDate:', DepositDate, 'ExpiryDate:', ExpiryDate);
      console.log('DEBUG: Formatted dates - depositDate:', depositDateFormatted, 'expiryDate:', expiryDateFormatted);
      
      if (!isValidDate(depositDateFormatted) || !isValidDate(expiryDateFormatted)) {
        console.log('DEBUG: Date validation failed');
        Toast.show({
          type: 'error',
          text1: 'Invalid Dates',
          text2: 'Please ensure all dates are in the correct format (YYYY-MM-DD)',
        });
        return;
      }
      
      // Make sure we have weighbridge data
      // Note: Weighbridge data should be created separately before deposit
      // if (!payload.weighbridge) {
      //   Toast.show({
      //     type: 'error',
      //     text1: 'Missing Weighbridge Data',
      //     text2: 'Weighbridge data is required for deposit.',
      //   });
      //   return;
      // }
      
      const response = await GradeAndDeposit.addDeposit(payload);
      console.log("Deposit response:", response);
      
      if (tobeGraded) {
        navigation.navigate('Pending transitions', {});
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
        console.error('❌ DEPOSIT API ERROR DETAILS:');
        console.error('Status:', error.response?.status);
        console.error('Status Text:', error.response?.statusText);
        console.error('Full Response:', JSON.stringify(error.response?.data, null, 2));
        console.error('Request URL:', error.config?.url);
        console.error('Request Method:', error.config?.method);
        console.error('Request Headers:', error.config?.headers);
        console.error('❌ END ERROR DETAILS');
        
        // Handle the specific Wedbridge error
        if (error.response?.data?.error?.includes('Weighbridge data not found') || 
            error.response?.data?.message?.includes('Weighbridge data not found')) {
          Toast.show({
            type: 'error',
            text1: 'Weighbridge Data Required',
            text2: 'This booking requires weighbridge data to be created first. Please ensure weighbridge entry exists before creating deposit.',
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
              <TouchableOpacity
                style={styles.androidRadioButton}
                onPress={() => setChecked('exchangeCommodity')}
              >
                <View style={styles.androidRadioOuter}>
                  {checked === 'exchangeCommodity' && <View style={styles.androidRadioInner} />}
                </View>
                <Text style={styles.radioButtonText}>
                  {t('Exchange commodity')}
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.androidRadioButton}
                onPress={() => setChecked('non-exchangeCommodity')}
              >
                <View style={styles.androidRadioOuter}>
                  {checked === 'non-exchangeCommodity' && <View style={styles.androidRadioInner} />}
                </View>
                <Text style={styles.radioButtonText}>
                  {t('Non-exchange commodity')}
                </Text>
              </TouchableOpacity>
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
              <TouchableOpacity
                style={styles.androidRadioButton}
                onPress={() => settobeGraded(true)}
              >
                <View style={styles.androidRadioOuter}>
                  {tobeGraded === true && <View style={styles.androidRadioInner} />}
                </View>
                <Text style={styles.radioButtonText}>{t('Yes')}</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.androidRadioButton}
                onPress={() => settobeGraded(false)}
              >
                <View style={styles.androidRadioOuter}>
                  {tobeGraded === false && <View style={styles.androidRadioInner} />}
                </View>
                <Text style={styles.radioButtonText}>{t('No')}</Text>
              </TouchableOpacity>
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
  androidRadioButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 4,
  },
  androidRadioOuter: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#0C447D',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  androidRadioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#0C447D',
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
