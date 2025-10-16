import React, {useEffect, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {
  Dimensions,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  Alert,
  View,
  KeyboardAvoidingView,
  Platform
} from 'react-native';
import {
  CodeField,
  Cursor,
  useBlurOnFulfill,
  useClearByFocusCell,
} from 'react-native-confirmation-code-field';
import {NativeStackScreenProps} from 'react-native-screens/lib/typescript/native-stack/types';
import Toast from 'react-native-toast-message';
import {useSelector} from 'react-redux';
import Back from '../../assets/Back';
import Calender from '../../assets/Calender';
import Cross from '../../assets/Cross';
import Dropdown from '../../assets/Dropdown';
import CalendarModal from '../../components/Calendar';
import CustomInputText from '../../components/CustomInputText';
import Layout from '../../layouts/layout';
import {RootState} from '../../redux/store';
import {
  Booking,
  GradeAndDeposit,
  Withdrawalapi,
  authApi,
} from '../../service/api';
import {
  WithdrawalDetails,
  addShipping,
  addShippingParams,
} from '../../types/entities';
import {RootStackParamList} from '../../types/navigationTypes';
import {convertDate} from '../../utils/date';
import HeaderComponent from '../../components/Header';

type WithdrawalDataProps = NativeStackScreenProps<
  RootStackParamList,
  'WithdrawalData'
>;

const {width, height} = Dimensions.get('window');

const WithdrawalData: React.FC<WithdrawalDataProps> = ({navigation, route}) => {
  const variant = useSelector((state: RootState) => state.user.role);
  const today = new Date();
  const month = today.toLocaleString('default', {month: 'short'});
  const day = today.getDate();
  const year = today.getFullYear();
  const date = `${day} ${month} ${year}`;
  const [data, setData] = useState(route.params.data ? route.params.data : []);
  const [payload, setPayload] = useState<addShipping>(
    route.params.payload ? route.params.payload : ({} as addShipping),
  );
  const [params, setParams] = useState<addShippingParams>(
    route.params.params ? route.params.params : ({} as addShippingParams),
  );
  const [toggleDeposite, setToggleDeposite] = useState(false);
  const [toggleWithdrawal, setToggleWithdrawal] = useState(false);
  const [toggleCalendar, setToggleCalendar] = useState(false);
  const [toggleOTP, setToggleOTP] = useState(false);
  const [phone, setPhone] = useState('');
  const [searchID, setSearchID] = useState('');
  const [depositId, setDepositId] = useState<string[]>([]);
  const [StaticData, setStaticData] = useState<WithdrawalDetails[]>([]);
  const [withdrawal, setWithdrawal] = useState('');
  const [tentative, setTentative] = useState('');
  const [withdrawalValue, setWithdrawalValue] = useState('');
  const [otp, setOtp] = useState(false);
  const [verifyOtp, setVerifyOtp] = useState(false);
  const [error, setError] = useState(false);
  const { t, i18n } = useTranslation();
  const [condition,setCondition] = useState(false)
  const [startDate, setStartDate] = useState<Date | null>(null)
  const [endDate, setEndDate] = useState<Date | null>(null)

  const heading = [
    t('Name'),
    t('Email_id'),
    t('warehouse_name'),
    t('Commodity'),
    t('Start date'),
    t('End date'),
    t('Total weight'),
    t('Total actual weight'),
    t('Total no of bags'),
    t('Bag size'),
  ];
  const [code, setCode] = useState('');
  const ref = useBlurOnFulfill({value: code, cellCount: 4});
  const [props, getCellOnLayoutHandler] = useClearByFocusCell({
    value: code,
    setValue: (newCode: string) => {
      console.log('🔢 OTP Code Changed:', newCode, 'Length:', newCode.length);
      setCode(newCode);
    },
  });
  const renderText = (item: string, index: number) => {
    return (
      <View style={styles.requestTextContainer}>
        <Text style={styles.desc}>{item}</Text>
        <Text style={styles.value}>{data[index]}</Text>
      </View>
    );
  };

  const handleToggleDeposite = () => {
    setToggleDeposite(!toggleDeposite);
  };
  const handleToggleWithdrawal = () => {
    setToggleWithdrawal(!toggleWithdrawal);
  };
  
  // const handleSearch = async (option: string) => {
  //   try {
  //     setToggleDeposite(!toggleDeposite);
  //     setSearchID(option);    
  //     console.log('🔍 Selected Deposit ID text:', option);
  //     const tempy: WithdrawalDetails = StaticData[depositId.indexOf(option)];
  //     // console.log('tempy:', JSON.stringify(tempy));
  //     const temp = await Booking.get_bookings_by_booking_id(tempy.bookingId._id);
  //     console.log("temp", JSON.stringify(temp));        
  //     const bookingData = temp; // Get the first booking from the array
  //     console.log("bookingData",  JSON.stringify(bookingData.user));
  //     const user_id = bookingData?.user; // Use user from bookingData instead of tempy
  //     setCondition(user_id === tempy.User);
  //     // const userDetails = await authApi.getUser(user_id);
  //     const userDetails = bookingData.user;
  //     setPhone(userDetails.phone);
  //     console.log("userDetails", JSON.stringify(userDetails));
  //     setData([
  //       userDetails.firstName,
  //       userDetails.email,
  //       bookingData.warehouse.warehouse_name,
  //       bookingData.Commodity[0].name,
  //       convertDate(bookingData.fromDate),
  //       convertDate(bookingData.toDate),
  //       bookingData.totalWeight.toFixed(2) + ' MT',
  //       bookingData.totalWeight.toFixed(2) + ' MT',
  //       bookingData.requestcapacity, // Use requestcapacity instead of noOfBags
  //       bookingData.productname, // Use productname instead of bagSize
  //     ]);
  //     const startDateStr = `${bookingData.fromDate}`;
  //     const startyear = parseInt(startDateStr.substring(0, 4));
  //     const startmonth = parseInt(startDateStr.substring(4, 6)) - 1; // JavaScript months are 0-based
  //     const startday = parseInt(startDateStr.substring(6, 8));
  //     const startDateObj = new Date(startyear, startmonth, startday);
  //     setStartDate(startDateObj);

  //     const endDateStr = `${bookingData.toDate}`;
  //     const endyear = parseInt(endDateStr.substring(0, 4));
  //     const endmonth = parseInt(endDateStr.substring(4, 6)) - 1; // JavaScript months are 0-based
  //     const endday = parseInt(endDateStr.substring(6, 8));
  //     const enddateObj = new Date(endyear, endmonth, endday);
  //     setEndDate(enddateObj);

  //     setPayload({
  //       driverName: 'TN-12-9955',
  //       truckNumber: 'Riyaz Khan',
  //       commodity: bookingData.Commodity.map(item => ({
  //         itemName: item.name,
  //         quantity: item.totalWeight,
  //       })),
  //       totalBags: bookingData.requestcapacity, // Use requestcapacity instead of noOfBags
  //     });

  //     setParams({
  //       warehouse_id: bookingData.warehouse._id || '', // Handle potential undefined
  //       booking_id: tempy.bookingId._id,
  //     });
  //   } catch (error) {
  //     console.error('Error in handleSearch:', error);
  //   }
  // };

   const handleSearch = async (option: string) => {
    setToggleDeposite(!toggleDeposite);
    setSearchID(option);    
    const tempy:WithdrawalDetails = StaticData[depositId.indexOf(option)]
    const temp:WithdrawalDetails = await Booking.get_bookings_by_booking_id(tempy.bookingId._id)        
    const user_id = tempy.bookingId.user
    setCondition(user_id === tempy.User)
    const userDetails = await authApi.getUser(user_id)
    setPhone(userDetails.phone)
    setData([
      userDetails.firstName,
      userDetails.email,
      temp.warehouse.warehouse_name,
      temp.Commodity[0].name,
      convertDate(temp.fromDate),
      convertDate(temp.toDate),
      parseFloat(temp.totalWeight).toFixed(2) + ' MT',
      parseFloat(temp.totalWeight).toFixed(2) + ' MT',
      //(temp.totalWeight) + ' MT',
      temp.noOfBags,
      (temp as any).bagSize ? (temp as any).bagSize.replace(/ kg$/i, '') : (temp as any).bagSize,
    ]);
    const startDateStr = `${temp.fromDate}`;
    const startyear = parseInt(startDateStr.substring(0, 4));
    const startmonth = parseInt(startDateStr.substring(4, 6)) - 1; // JavaScript months are 0-based
    const startday = parseInt(startDateStr.substring(6, 8));
    const startDateObj = new Date(startyear, startmonth, startday);
    setStartDate(startDateObj);
  
    const endDateStr = `${temp.toDate}`;
    const endyear = parseInt(endDateStr.substring(0, 4));
    const endmonth = parseInt(endDateStr.substring(4, 6)) - 1; // JavaScript months are 0-based
    const endday = parseInt(endDateStr.substring(6, 8));
    const enddateObj = new Date(endyear, endmonth, endday);
    setEndDate(enddateObj)
  
    setPayload({
      driverName: 'TN-12-9955',
      truckNumber: 'Riyaz Khan',
      commodity: tempy.bookingId.Commodity.map(item => ({
        itemName: item.name,
        quantity: item.totalWeight,
      })),
      totalBags: tempy.noOfBags,
    });

    setParams({
      warehouse_id : tempy.bookingId.warehouse,
      booking_id : tempy.bookingId._id
    })
    };

  const handleWithdrawal = (option: string) => {
    setToggleWithdrawal(!toggleWithdrawal);
    setWithdrawal(option);
  };
  const handleToggleCalendar = () => {
    setToggleCalendar(!toggleCalendar);
    setError(false);
  };
  const handleValue = (value: string) => {
    setWithdrawalValue(value);
  };
  const handleWithdrawalRequest = async () => {
    if (data.length < 1) {
      Toast.show({
        type: 'error',
        text1: 'User Does Not exist',
      });
      return;
    }
    try {
      const payloadWithWithdrawalStatus = {
        ...payload,
        commodity: payload.commodity.map(item => ({
          ...item,
          quantity:
            withdrawal === 'Partial withdrawal'
              ? withdrawalValue
              : variant !== 'user' || condition
              ? data[7].split(' ')[0]
              : data[4].split(' ')[0],
        })),
        withdrawlStatus:
          withdrawal === 'Partial withdrawal' ? 'partial' : 'full',
      };
      await Withdrawalapi.add_shipping(payloadWithWithdrawalStatus, params);
      navigation.navigate('Dashboard');
      Toast.show({
        type: 'success',
        text1: 'Withdrawal is done',
      });
    } catch (error: any) {
      Toast.show({
        type: 'error',
        text1: 'Something went wrong',
        text2: error.response.data.error,
      });
    }
  }

  const parseDateString = (dateStr: string) => {
    const [day, monthStr, year] = dateStr.split(" ");
    
    // Month mappings for different locales
    const months: { [key: string]: number } = {
      // English months
      Jan: 0, Feb: 1, Mar: 2, Apr: 3, May: 4, Jun: 5,
      Jul: 6, Aug: 7, Sep: 8, Oct: 9, Nov: 10, Dec: 11,
      
      // Hindi months (Devanagari script - short forms used by toLocaleString)
      'जन॰': 0, 'फर॰': 1, 'मार्च': 2, 'अप्रैल': 3, 'मई': 4, 'जून': 5,
      'जुल॰': 6, 'अग॰': 7, 'सित॰': 8, 'अक्तू॰': 9, 'नव॰': 10, 'दिस॰': 11,
    };
  
    const month = months[monthStr];
    if (month === undefined) {
      console.warn(`Unknown month abbreviation: ${monthStr}. Date string: ${dateStr}`);
      return new Date(NaN); // Return invalid date to trigger validation error
    }
    
    return new Date(parseInt(year), month, parseInt(day));
  };
  const handleotp = async() => {
    // console.log('🔓 OTP MODAL OPEN ATTEMPT');
    // console.log('📅 Current Date:', today);
    // console.log('📅 Start Date:', startDate);
    // console.log('📅 End Date:', endDate);
    // console.log('📝 Tentative Date:', tentative);
    // console.log('🔄 Current OTP Modal State:', otp);

    const iniDate = new Date(today).setHours(0, 0, 0, 0);
    const sDate = startDate ? new Date(startDate) : null;
    const eDate = endDate ? new Date(endDate) : null;

    sDate?.setHours(0, 0, 0, 0);
    eDate?.setHours(0, 0, 0, 0);

    // console.log('🔍 Date Validation:');
    // console.log('  - Initial Date (normalized):', new Date(iniDate));
    // console.log('  - Start Date (normalized):', sDate);
    // console.log('  - End Date (normalized):', eDate);
    // console.log('  - Is initial date equal to start date?', sDate ? iniDate === sDate.getTime() : 'No start date');

    // throw error if initial date = start date
    if (sDate && iniDate === sDate.getTime()) {
      console.log('❌ VALIDATION ERROR: Cannot withdraw on start date');
      Alert.alert('Cannot withdraw on start date');
      return;
    }

    const withdrawalDate = new Date(parseDateString(tentative));
    console.log('📅 Parsed Withdrawal Date:', withdrawalDate);
    console.log('🔍 Withdrawal Date vs End Date:', eDate ? (withdrawalDate > eDate ? 'AFTER' : 'BEFORE/EQUAL') : 'No end date');

    // throw error if tentative withdrawal > end date
    if (eDate && withdrawalDate > eDate) {
      console.log('❌ VALIDATION ERROR: Withdrawal date cannot be greater than end date');
      Alert.alert('Withdrawal date cannot be greater than end date');
      return;
    }

    console.log('✅ All validations passed - opening OTP modal');
    setOtp(!otp);
  };
  const handleverify = async () => {
    console.log('📱 OTP SEND ATTEMPT STARTED');
    console.log('📞 Phone number:', phone);
    console.log('🔄 Modal states - verifyOtp:', verifyOtp, 'otp:', otp);

    try {
      setVerifyOtp(!verifyOtp);
      setOtp(!otp);
      console.log('🚀 Calling Withdrawalapi.sendOTP...');

      const response = await Withdrawalapi.sendOTP(phone);
      // console.log('✅ OTP Send completed successfully');
      console.log('� Phone number used:', phone);

      Toast.show({
        type: 'success',
        text1: 'OTP sent successfully',
      });
      console.log('✅ OTP sent successfully to:', phone);
    } catch (error: any) {
      // console.log('❌ OTP SEND ERROR OCCURRED');
      // console.log('🔍 Error type:', error?.constructor?.name || 'Unknown');
      // console.log('📋 Full error object:', error);
      // console.log('🌐 Error details:');
      console.log('  - Message:', error?.message);
      // console.log('  - Code:', error?.code);
      // console.log('  - Status:', error?.response?.status);
      // console.log('  - Status Text:', error?.response?.statusText);
      // console.log('  - Response Data:', error?.response?.data);
      // console.log('  - Request URL:', error?.config?.url);
      // console.log('  - Request Method:', error?.config?.method);
      // console.log('  - Request Data:', error?.config?.data);
      // console.log('  - Headers:', error?.config?.headers);

      // // Log user context for debugging
      // console.log('👤 User Context:');
      // console.log('  - Phone:', phone);
      // console.log('  - User Role:', variant);
      // console.log('  - Search ID:', searchID);
      // console.log('  - Withdrawal Type:', withdrawal);

      // Log timestamp for backend correlation
      console.log('⏰ Timestamp:', new Date().toISOString());

      let errorMessage = 'Unable to send OTP. Please try again later.';
      if (error?.response?.data?.error) {
        errorMessage = `OTP Send Failed: ${error.response.data.error}`;
        console.log('🔴 Backend Error Message:', error.response.data.error);
      } else if (error?.response?.data?.message) {
        errorMessage = `OTP Send Failed: ${error.response.data.message}`;
        console.log('🔴 Backend Error Message:', error.response.data.message);
      }

      console.log('🔔 Toast Error Message:', errorMessage);

      Toast.show({
        type: 'error',
        text1: errorMessage,
      });
    }
  };
  
  const handleverifyotp = async () => {
    // console.log('🔐 OTP VERIFICATION ATTEMPT STARTED');
    // console.log('📞 Phone number:', phone);
    // console.log('🔢 OTP Code:', code);
    // console.log('🔢 OTP Code Length:', code.length);
    // console.log('👤 User Role:', variant);
    // console.log('🔄 Modal states - verifyOtp:', verifyOtp, 'otp:', otp);
    // console.log('📋 HOW TO READ THESE LOGS:');
    // console.log('  - If response is "Invalid OTP" → Wrong OTP entered');
    // console.log('  - If response contains "success" → OTP verified successfully');
    // console.log('  - If error occurs → Network/API issue');

    try {
      // console.log('🚀 Calling Withdrawalapi.verifyOTP...');
      const response = await Withdrawalapi.verifyOTP(code, phone);
      console.log('✅ OTP Verify Response:', JSON.stringify(response));
      // console.log('📊 Response type:', typeof response);
      // console.log('📊 Response status:', (response as any)?.status);
      // console.log('📦 Response data:', JSON.stringify((response as any)?.data, null, 2));

      setCode('');

      // Handle different response formats
      if (typeof response === 'string') {
        console.log('🔍 Response is a string:', response);
        if (response.includes('success') || response.includes('Success')) {
          console.log('✅ OTP Verification Successful (string response)');
          console.log('📝 Success Message:', response);

          const payloadWithWithdrawalStatus = {
            ...payload,
            commodity: payload.commodity.map(item => ({
              ...item,
              quantity:
                withdrawal === 'Partial withdrawal'
                  ? withdrawalValue
                  : variant !== 'user'
                  ? data[7].split(' ')[0]
                  : data[4].split(' ')[0],
            })),
            withdrawlStatus:
              withdrawal === 'Partial withdrawal' ? 'partial' : 'full',
          };

          console.log('📦 Withdrawal Payload:', JSON.stringify(payloadWithWithdrawalStatus, null, 2));
          console.log('🔧 Withdrawal Params:', JSON.stringify(params, null, 2));
          await Withdrawalapi.add_shipping(payloadWithWithdrawalStatus, params);
          setVerifyOtp(!verifyOtp);
          navigation.navigate('Dashboard');

          Toast.show({
            type: 'success',
            text1: response,
          });
          console.log('✅ Withdrawal process completed successfully');
        } else {
          console.log('❌ OTP Verification Failed (string response)');
          console.log('📝 Error Response:', response);
          console.log('🔍 This appears to be an error message from the backend API');

          Toast.show({
            type: 'error',
            text1: response || 'OTP verification failed',
          });
        }
      } else if (response?.message) {
        console.log('✅ OTP Verification Successful');
        console.log('📝 Success Message:', response.message);

        const payloadWithWithdrawalStatus = {
          ...payload,
          commodity: payload.commodity.map(item => ({
            ...item,
            quantity:
              withdrawal === 'Partial withdrawal'
                ? withdrawalValue
                : variant !== 'user'
                ? data[7].split(' ')[0]
                : data[4].split(' ')[0],
          })),
          withdrawlStatus:
            withdrawal === 'Partial withdrawal' ? 'partial' : 'full',
        };

        console.log('📦 Withdrawal Payload:', JSON.stringify(payloadWithWithdrawalStatus, null, 2));
        console.log('🔧 Withdrawal Params:', JSON.stringify(params, null, 2));

        await Withdrawalapi.add_shipping(payloadWithWithdrawalStatus, params);
        setVerifyOtp(!verifyOtp);
        navigation.navigate('Dashboard');

        Toast.show({
          type: 'success',
          text1: response.message,
        });
        console.log('✅ Withdrawal process completed successfully');
      } else {
        console.log('❌ OTP Verification Failed - No success message');
        console.log('📝 Error Response:', response?.error);

        Toast.show({
          type: 'error',
          text1: response?.error || 'OTP verification failed',
        });
      }
    } catch (error: any) {
      // console.log('❌ OTP VERIFICATION ERROR OCCURRED');
      console.log('🔍 Error type:', error || 'Unknown');
      // console.log('📋 Full error object:', error);
      // console.log('🌐 Error details:');
      // console.log('  - Message:', error?.message);
      // console.log('  - Code:', error?.code);
      console.log('  - Status:', error?.response);
      // console.log('  - Status Text:', error?.response?.statusText);
      // console.log('  - Response Data:', error?.response?.data);
      // console.log('  - Request URL:', error?.config?.url);
      // console.log('  - Request Method:', error?.config?.method);
      // console.log('  - Request Data:', error?.config?.data);
      // console.log('  - Headers:', error?.config?.headers);

      // // Log user context for debugging
      // console.log('👤 User Context:');
      // console.log('  - Phone:', phone);
      // console.log('  - OTP Code:', code);
      // console.log('  - User Role:', variant);
      // console.log('  - Search ID:', searchID);
      // console.log('  - Withdrawal Type:', withdrawal);
      // console.log('  - Withdrawal Value:', withdrawalValue);
      // console.log('  - Payload:', JSON.stringify(payload, null, 2));
      // console.log('  - Params:', JSON.stringify(params, null, 2));

      // // Log timestamp for backend correlation
      // console.log('⏰ Timestamp:', new Date().toISOString());

      let errorMessage = 'Something went wrong. Please try again.';
      if (error?.response?.data?.error) {
        errorMessage = `OTP Verification Failed: ${error.response.data.error}`;
        console.log('🔴 Backend Error Message:', error.response.data.error);
      } else if (error?.response?.data?.message) {
        errorMessage = `OTP Verification Failed: ${error.response.data.message}`;
        console.log('🔴 Backend Error Message:', error.response.data.message);
      } else if (error?.response?.data && typeof error.response.data === 'string') {
        errorMessage = `OTP Verification Failed: ${error.response.data}`;
        console.log('🔴 Backend String Error:', error.response.data);
      } else if (error?.message) {
        errorMessage = `Network Error: ${error.message}`;
        console.log('🔴 Network Error:', error.message);
      } else if (typeof error === 'string') {
        errorMessage = `Error: ${error}`;
        console.log('🔴 String Error:', error);
      }

      console.log('🔔 Toast Error Message:', errorMessage);

      Toast.show({
        type: 'error',
        text1: errorMessage,
      });
    }
  };

  
  const withdrawalOptions = [t('Partial withdrawal'), t('Full withdrawal')];
  const renderDropdownOptions = (option: string, deposite?: boolean) => {
    const isSelected = searchID === option || withdrawal === option;
    
    return (
      <TouchableOpacity
        style={[
          styles.dropDownOptions, 
          deposite && {height: 56}, // Fixed height to match screenshot
          isSelected && {backgroundColor: '#F5F5F5'} // Lighter highlight for selected option
        ]}
        onPress={() => {
          deposite ? handleSearch(option) : handleWithdrawal(option);
        }}>
        <Text style={[
          styles.dropDownText,
          isSelected && {fontWeight: 'bold'} // Make selected text bold
        ]}>{option}</Text>
      </TouchableOpacity>
    );
  };

  useEffect(() => {
    const getData = async () => {
      if (data.length > 0) {
        return;
      }
      try {
        const response = await GradeAndDeposit.get_deposit();
        if (response && response.data && Array.isArray(response.data)) {
          // Use bookingId.bookingId (string) for dropdown options
          const filtered = response.data.filter((item: any) => 
            item && 
            item.bookingId && 
            typeof item.bookingId === 'object' && 
            item.bookingId.bookingId
          );
          const depositIds = filtered.map((item: any) => item.bookingId.bookingId || 'N/A');
          setDepositId(depositIds);
          // Type cast to match the expected type
          setStaticData(filtered as unknown as WithdrawalDetails[]);
        } else {
          console.error("Unexpected deposit data format:", response);
        }
      } catch (error) {
        console.error("Error fetching deposit data:", error);
      }
    };
    getData();
  }, []);

  return (
    <Layout>
 <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          keyboardVerticalOffset={Platform.OS === 'ios' ? 100 : 0} // Adjust offset as needed
        >
      <ScrollView
        // style={styles.container}
        scrollEnabled={!toggleDeposite}
        contentContainerStyle={{alignItems: 'center'}}>
        <HeaderComponent title="Withdrawal data" />
        {variant !== 'user' && (
            <TouchableOpacity
            style={[styles.sortby, {marginTop:40}]}
            onPress={handleToggleDeposite}>
            <View
              style={{
              justifyContent: searchID ? 'space-between' : 'center',
              height: '70%',
              }}>
              <Text style={searchID ? styles.sortText1 : styles.sortText2}>
              {t('Booking ID')}
              </Text>
              {searchID && <Text style={styles.selectedText}>{searchID}</Text>}
            </View>
            <Dropdown />
            </TouchableOpacity>
        )}
        {toggleDeposite && (
          <ScrollView
            style={[
              styles.dropDownOptionsContainerDeposite,
              {top: searchID ? '23%' : '46%'},
            ]}
            contentContainerStyle={{
              alignItems: 'flex-start',
              paddingHorizontal: 16,
              paddingVertical: 8,
            }}>
            {depositId.map(option => renderDropdownOptions(option, true))}
          </ScrollView>
        )}
        {(searchID || data.length > 0) && (
          <View style={styles.requestContainer}>
            {variant !== 'user' &&
              heading.map((item, index) => renderText(item, index))}
            {variant === 'user' &&
              heading.slice(2).map((item, index) => renderText(item, index))}
          </View>
        )}
        <View style={styles.inputContainer}>
          <View style={styles.input}>
            <Calender />
            <View
              style={{
                justifyContent: withdrawal ? 'space-between' : 'center',
                height: '70%',
                width: '75%',
              }}>
              <Text style={styles.sortText1}>{t('Initiation date')}</Text>
              <Text style={styles.selectedText}>{date}</Text>
            </View>
          </View>
          <TouchableOpacity style={styles.input} onPress={handleToggleCalendar}>
            <Calender />
            <View
              style={{
                justifyContent: tentative ? 'space-between' : 'center',
                height: '70%',
                width: '75%',
              }}>
              <Text style={tentative ? styles.sortText1 : styles.sortText2}>
                {t('tentative_withdrawal')}
              </Text>
              {tentative && (
                <Text style={styles.selectedText}>{tentative}</Text>
              )}
            </View>
          </TouchableOpacity>
        </View>
        <TouchableOpacity
          style={styles.sortby}
          onPress={handleToggleWithdrawal}
          disabled={!searchID && data.length === 0}>
          <View
            style={{
              justifyContent: withdrawal ? 'space-between' : 'center',
              height: '70%',
            }}>
            <Text style={withdrawal ? styles.sortText1 : styles.sortText2}>
              {t('Withdrawal')}
            </Text>
            {withdrawal && (
              <Text style={styles.selectedText}>{withdrawal}</Text>
            )}
          </View>
          <Dropdown />
        </TouchableOpacity>
        {toggleWithdrawal && (
          <View
            style={[
              styles.dropDownOptionsContainerWithdrawal,
              {top: variant !== 'user' ? '82.2%' : '66%'},
            ]}>
            {withdrawalOptions.map(option => renderDropdownOptions(option))}
          </View>
        )}
        {withdrawal === 'Partial withdrawal' && data.length > 0 && (
          <View style={[styles.sortby, {marginTop: 16}]}>
            <CustomInputText
              PlaceHolder={t('weight_to_be_withdrawn')}
              onTextChange={handleValue}
              keyboard="numeric"
              metric={
                variant !== 'user'
                  ? data[7].split(' ')[1]
                  : data[4].split(' ')[1]
              }
            />
          </View>
        )}
        {withdrawal === 'Full withdrawal' && (
          <View style={styles.fullWithdrawal}>
            <View
              style={{
                justifyContent: withdrawal ? 'space-between' : 'center',
                height: '70%',
                width: '100%',
              }}>
              <Text style={styles.sortText1}>
                {t('weight_to_be_withdrawn')}
              </Text>
              <Text style={styles.selectedText}>
                {variant === 'user' ? data[4] : data[7]}
              </Text>
            </View>
          </View>
        )}
        {(searchID || data) &&
        (withdrawal === 'Full withdrawal' || withdrawalValue) &&
        tentative ? (
          <TouchableOpacity style={styles.withdrawButton} onPress={handleotp}>
            <Text style={[styles.selectedText, {color: 'white'}]}>
              {t('withdraw')}
            </Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity style={styles.withdrawButtonIdle} disabled={true}>
            <Text style={styles.selectedText}>{t('withdraw')}</Text>
          </TouchableOpacity>
        )}
        <CalendarModal
          toggleCalendar={toggleCalendar}
          handleToggleCalendar={handleToggleCalendar}
          setDate={setTentative}
        />
      <Modal transparent visible={otp} animationType="fade">
  <View style={styles.modalBackdrop}>
    <View style={styles.modalContainer}>
      <TouchableOpacity
        style={styles.closeButton}
        onPress={() => setOtp(false)}>
        <Cross />
      </TouchableOpacity>

      <Text style={styles.modalTitle}>
        {t('verify_otp_sent')}
      </Text>

      <View style={styles.buttonModalContainer}>
        <TouchableOpacity
          style={styles.reject}
          onPress={() => setOtp(false)}>
          <Text style={styles.rejectText}>Back</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.accept}
          onPress={handleverify}>
          <Text style={styles.acceptText}>{t('verify_otp')}</Text>
        </TouchableOpacity>
      </View>
    </View>
  </View>
</Modal>

       <Modal transparent visible={verifyOtp} animationType="fade">
  <View style={styles.modalBackdrop}>
    <View style={[styles.modalContainer, { paddingVertical: 24 }]}>
      <TouchableOpacity
        style={styles.closeButton}
        onPress={() => setVerifyOtp(false)}>
        <Cross />
      </TouchableOpacity>

      <Text style={styles.modalTitle}>{t('verify_otp')}</Text>

      <Text style={styles.otpPrompt}>{t('enter_otp')}</Text>

      <CodeField
        ref={ref}
        {...props}
        value={code}
        onChangeText={setCode}
        cellCount={4}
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

      <TouchableOpacity
        style={[
          styles.OTPButton,
          { backgroundColor: code.length === 4 ? '#0C447D' : '#989E9A' },
        ]}
        disabled={code.length !== 4}
        onPress={handleverifyotp}>
        <Text
          style={[
            styles.acceptText,
            { color: code.length === 4 ? 'white' : 'black' },
          ]}>
          {t('verify_otp')}
        </Text>
      </TouchableOpacity>
    </View>
  </View>
</Modal>

      </ScrollView>
      </KeyboardAvoidingView>
    </Layout>
  );
};

export default WithdrawalData;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  header: {
    height: height * 0.1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '3%',
    // marginBottom: 24,
  },
  heading: {
    color: 'black',
    fontFamily: 'Poppins-SemiBold',
    fontSize: 20,
    flexGrow: 1,
    textAlign: 'center',
  },
  selectedText: {color: 'black', fontFamily: 'Poppins-SemiBold', fontSize: 16},
  inputContainer: {
    width: '90%',
    height: height * 0.07, // Increased from 0.055
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 16,
    marginBottom: 16,
  },
  input: {
    width: '48%',
    height: '100%',
    borderWidth: 1,
    borderColor: '#D0D3D4',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: '3%',
    borderRadius: 8,
  },
  sortby: {
    width: '90%',
    height: height * 0.07, // Increased from 0.055
    paddingHorizontal: '5%',
    borderWidth: 1,
    borderRadius: 8,
    borderColor: '#D0D3D4', // Lighter border color to match screenshot
    backgroundColor: 'white',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexDirection: 'row',
    opacity: 1,
    marginBottom: 1,
  },
  sortText1: {
    color: '#707371',
    fontFamily: 'NotoSerif-Regular',
    fontSize: 12,
    marginRight: 5,
  },
  sortText2: {
    color: '#707371',
    fontFamily: 'NotoSerif-Regular',
    fontSize: 14,
    marginRight: 5,
  },
  dropDownOptions: {
    height: 48, 
    width: '90%', 
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginVertical: 1,
    borderBottomWidth: 0.5,
    borderBottomColor: '#E0E1E1',
  },
  dropDownText: {
    fontFamily: 'NotoSerif-Regular',
    color: '#000000', // Changed back to black as shown in the screenshot
    fontSize: 16, // Slightly larger for better visibility
    marginRight: 8,
    fontWeight: '500', 
  },
  dropDownOptionsContainerDeposite: {
    backgroundColor: '#FFFFFF', // White background as shown in the screenshot
    width: '90%',
    zIndex: 1,
    position: 'absolute',
    height: height * 0.5, // Taller to show more items
    paddingVertical: '2%',
    borderColor: '#C1C4C2', // Lighter border color
    borderWidth: 1,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: {width: 2, height: 2},
    shadowOpacity: 0.15,
    shadowRadius: 3.84,
    elevation: 5,
  },
  requestContainer: {
    width: '90%',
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
  dropDownOptionsContainerWithdrawal: {
    backgroundColor: 'rgba(255, 255, 255, 1)',
    width: '90%',
    zIndex: 1,
    position: 'absolute',
    height: height * 0.12,
    paddingVertical: '1%',
    borderColor: '#989E9A',
    borderWidth: 1,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: {width: 5, height: 2},
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    alignItems: 'center',
    justifyContent: 'center',
  },
 buttonModalContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
    width: '100%',
  },
  reject: {
    flex: 1,
    marginRight: 10,
    paddingVertical: 10,
    backgroundColor: 'transparent',
    borderRadius: 8,
    alignItems: 'center',
    borderColor: '#07294C',
    borderWidth: 1,
  },
  rejectText: {
    color: '#07294C',
    fontWeight: '600',
  },
  accept: {
    flex: 1,
    marginLeft: 10,
    paddingVertical: 10,
    backgroundColor: '#0C447D',
    borderRadius: 8,
    alignItems: 'center',
  },
  acceptText: {
    color: 'white',
    fontFamily: 'Poppins-SemiBold',
    fontSize: 16,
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
    margin:10
  },
  focusCell: {
    borderColor: '#000',
  },
  fullWithdrawal: {
    width: '90%',
    height: height * 0.07,
    marginTop: 16,
    marginBottom: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: '3%',
    borderRadius: 8,
    backgroundColor: '#CEDAE5',
  },
  withdrawButton: {
    width: '90%',
    height: height * 0.055,
    backgroundColor: '#0C447D',
    marginTop: 16,
    marginBottom: 16,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
   modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    width: '85%',
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 20,
    alignItems: 'center',
    elevation: 5,
  },
  closeButton: {
    alignSelf: 'flex-end',
  },
  modalTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginVertical: 20,
    textAlign: 'center',
    color: '#333',
  },
  
  withdrawButtonIdle: {
    width: '90%',
    height: height * 0.055,
    backgroundColor: '#989E9A',
    marginTop: 16,
    marginBottom: 16,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  // modalContainer: {
  //   alignItems: 'center',
  //   justifyContent: 'center',
  //   flex: 1,
  //   backgroundColor: 'rgba(0,0,0,0.5)',
  // },
  modalInnerContainer: {
    width: '90%',
    height: '25%',
    backgroundColor: 'white',
    borderWidth: 1,
    borderRadius: 8,
    padding: '5%',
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
});
