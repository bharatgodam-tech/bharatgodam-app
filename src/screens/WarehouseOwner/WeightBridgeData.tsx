import React, {useEffect, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {
  Dimensions,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Image,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard,
} from 'react-native';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import {NativeStackScreenProps} from 'react-native-screens/lib/typescript/native-stack/types';
import Toast from 'react-native-toast-message';
import Calender from '../../assets/Calender';
import Cross from '../../assets/Cross';
import Dropdown from '../../assets/Dropdown';
import Info from '../../assets/Info';
import TimeIMG from '../../assets/Time';
import Weight from '../../assets/Weight';
import CalendarModal from '../../components/Calendar';
import CustomInputText from '../../components/CustomInputText';
import CustomText from '../../components/Customtext';
import HeaderComponent from '../../components/Header';
import textStyles from '../../components/textStyles';
import {Booking, Weighbridge} from '../../service/api';
import {RootStackParamList} from '../../types/navigationTypes';
import { convertDate, formatDate } from '../../utils/date';

const imageUrl=require('../../assets/modal-gross.png')
const imageUrlTare=require('../../assets/modal-tare.png')
interface DateObject {
  dateString: string;
  day: number;
  month: number;
  timestamp: number;
  year: number;
}

type WeightBridgeDataProps = NativeStackScreenProps<
  RootStackParamList,
  'New weighbridge data'
>;

const {height,width} = Dimensions.get('window');

const WeightBridgeData: React.FC<WeightBridgeDataProps> = ({
  navigation,
  route,
}) => {
  const {variant = 'inbound'} = route.params;
  const placeholdertext =
    variant === 'inbound' ? 'Booking ID' : 'Withdrawal ID';
  const [isClickedCommodity, setIsClickedCommodity] = useState<
    boolean | undefined
  >(false);
  const [SelectedCommodity, setSelectedCommodity] = useState<string>('');
  const [Time, setTime] = useState<string>('');
  const [Txt, setTxt] = useState<string>('');
  const [Txt1, setTxt1] = useState<string>('');
  const [DepositDate, setDepositDate] = useState<string>('');
  const [showCalender, setshowCalender] = useState<boolean>(false);
  const [showGross, setshowGross] = useState<boolean>(false);
  const [showTare, setshowTare] = useState<boolean>(false);
  const [booking, setBooking] = useState<string[]>([]);
  const [bookingDetails, setBookingDetails] = useState<string[]>([]);
  const [staticBookingDetails, setStaticBookingDetails] = useState<string[][]>(
    [],
  );
  const [trigger, setTrigger] = useState(false);
  const [isClickedUnit, setIsClickedUnit] = useState<boolean | undefined>(
    false,
  );
  const [SelectedUnit, setSelectedUnit] = useState<string>('');
  const [isClickedUnit1, setIsClickedUnit1] = useState<boolean | undefined>(
    false,
  );
  const [timeToggle, setTimeToggle] = useState(false);
  const [clearToggle, setClearToggle] = useState(false);
  const [bookingId, setBookingId] = useState<string[]>([]);
  const [bookingid, setbookingid] = useState<string>('');
  const heading = ['Commodity', 'StartDate', 'EndDate'];
  const handleChangeDate = (date: DateObject) => {
    const month = String(date.month).padStart(2, '0');
    const day = String(date.day).padStart(2, '0');
    setshowCalender(false);
    setDepositDate(`${date.year}${month}${day}`);
  };
  const clearFormCondition =
    bookingDetails.length === 0 &&
    SelectedCommodity === '' &&
    DepositDate === null &&
    Time === '' &&
    Txt === '' &&
    Txt1 === '';
  const saveCondition =
    bookingDetails.length !== 0 &&
    SelectedCommodity !== '' &&
    DepositDate !== null &&
    Time !== '' &&
    Txt !== '' &&
    Txt1 !== '';
  const handlePressedDepositDate = () => {
    setshowCalender(!showCalender);
  };
  const handleTime = (timestamp: Date) => {
    const hours = timestamp.getHours();
    const minutes = String(timestamp.getMinutes()).padStart(2, '0');
    setTime(`${hours}:${minutes}`);
    setTimeToggle(false); // Close the time picker popup
  };
  const Unit = [{unit: 'MT'}, {unit: 'QT'}];

  const handleClearToggle = () => {
    setClearToggle(!clearToggle);
  };
  const handleTimeToggle = () => {
    setTimeToggle(!timeToggle);
  };
  const handleClear = () => {
    handleClearToggle();
    setSelectedCommodity('');
    setBookingDetails([]);
    setTime('');
    setDepositDate('');
    setTxt('');
    setTxt1('');
    setSelectedUnit('');
    setTrigger(!trigger);
  };
  const handleInfo = (str: string) => {
    if (str === 'gross') {
      setshowGross(prev => !prev);
    } else if (str === 'tare') {
      setshowTare(prev => !prev);
    }
  };
  
  const saveData = async () => {     
  try {
  if (Number(bookingDetails[3]) === Number(Txt) - Number(Txt1)) {  
      const response = await Weighbridge.add_details(
        SelectedCommodity,
        Txt,
      SelectedUnit,
      Txt1,
      Time,
    );
    
    Toast.show({
      type: 'success',
      text1: 'Success',
      text2: 'Weighbridge added successfully',
    });
    
    navigation.goBack();
  }else{
     Toast.show({
      type: 'error',
      text1: 'Mismatched',
      text2: 'booking weight and net weight mismatched',
    });
  }
  } catch (error: any) {
    console.error('Weighbridge Save Error:', error?.response?.data);

    Toast.show({
      type: 'error',
      text1: 'Error',
      text2: error?.response?.data?.error || 'Something went wrong',
    });
  }
};

  const getData = async () => {
    try {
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
      
      // temp = temp.filter(item => item.isAccepted);
      if(variant==='outbound'){
        temp = temp.filter(item=>item.isBookingWithdrawn)      
      }else{
        temp = temp.filter(item=>item.isAccepted&&!item.isBookingWeighbridgeAdded)      
      }
      const tempy: [string, string[],string][] = temp.map(item => {
        return [item.bookingId!, [item.Commodity[0].name, item.fromDate, item.toDate, item.totalWeight],item._id];
      });    
    const temp1 = tempy.map(item => item[0]);
    const temp2 = tempy.map(item => item[1]);
    const temp3 = tempy.map(item =>item[2]);
    setBooking(temp1);        
    setStaticBookingDetails(temp2);
    setBookingId(temp3);
    } catch (error) {
      console.error(error);
    }
  };

  const handleNavigation = () => {
    navigation.navigate('New weighbridge data', {
      variant: variant === 'inbound' ? 'outbound' : 'inbound',
    });
  };
  const renderText = (item: string, index: number) => {     
    
    const value =
    index > 0 ? convertDate(bookingDetails[index]) : bookingDetails[index];
    return (
      <View style={styles.requestTextContainer}>
        <Text style={styles.desc}>{item}</Text>
        <Text style={styles.value}>{value}</Text>
      </View>
    );
  };
  useEffect(() => {
    getData();
    setTimeout(getData, 500);
  }, [route.params]);

  useEffect(() => {
    const selectedDate = new Date();
    const month = selectedDate.toLocaleString('default', {
      month: 'short',
    });
    const day = selectedDate.getDate();
    const year = selectedDate.getFullYear();
    setDepositDate(`${day} ${month} ${year}`);
  },[]);

  const {t} = useTranslation();
  return (
    <SafeAreaView style={{backgroundColor: '#FFFFFF', flex: 1}}>
      <HeaderComponent title={'Enter weighbridge data'} />
      <ScrollView 
        contentContainerStyle={{ flexGrow: 1, paddingBottom: 200 }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={true}
        keyboardDismissMode="on-drag"
      >
      <View style={styles.navigationButtonContainer}>
  <TouchableOpacity
    style={[
      styles.navigationButton,
      variant === 'inbound' ? styles.focusButton : styles.idleButton,
    ]}
    disabled={variant === 'inbound'}
    onPress={handleNavigation}>
    <CustomText
      translationKey="Delivery inbound"
      style={
        variant === 'inbound' ? styles.buttonText : styles.buttonTextIdle
      }
    />
  </TouchableOpacity>

  <TouchableOpacity
    style={[
      styles.navigationButton,
      variant !== 'inbound' ? styles.focusButton : styles.idleButton,
    ]}
    disabled={variant !== 'inbound'}
    onPress={handleNavigation}>
    <CustomText
      translationKey="Delivery outbound"
      style={
        variant !== 'inbound' ? styles.buttonText : styles.buttonTextIdle
      }
    />
  </TouchableOpacity>
</View>

      <View style={{paddingHorizontal: 16, gap: 16, zIndex: 20}}>
        <View style={{zIndex: 500}}>
          <TouchableOpacity
            style={{
              borderWidth: 0.5,
              width: '100%',
              borderRadius: 8,
              height: 56,
              paddingLeft: 9.5,
              flexDirection: 'row',
              alignItems: 'center',
            }}
            onPress={() => {
              setIsClickedCommodity(!isClickedCommodity);
            }}>
            <View>
              {SelectedCommodity == '' ? null : (
                <Text style={textStyles.bodyB4}>{t(placeholdertext)}</Text>
              )}
              <Text
                style={
                  SelectedCommodity == ''
                    ? textStyles.bodyB3
                    : [textStyles.headingH8, {color: 'black'}]
                }>
                {SelectedCommodity == ''
                  ? t(placeholdertext)
                  : SelectedCommodity}
              </Text>
            </View>
          </TouchableOpacity>
          {isClickedCommodity  ? (
          //  <View style={styles.dropdownOverlay}>
  <View style={styles.dropdownContainer}>
          <ScrollView
            style={{ width: '100%'}}
            contentContainerStyle={{ paddingVertical: 5}}
            nestedScrollEnabled
            showsVerticalScrollIndicator>
            {booking.map((item, index) => (
              <TouchableOpacity
                key={index}
                style={styles.dropdownItem}
                onPress={() => {                  
                  setSelectedCommodity(item);
                  const temp = staticBookingDetails[booking.indexOf(item)];                   
                    setBookingDetails(temp);
                  setIsClickedCommodity(false);
                }}>
                <Text style={styles.dropdownItemText}>{item}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
  // </View>
          ) : (
            <></>
          )}
        </View>
        {bookingDetails.length == 0 ? null : (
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
              {DepositDate === '' ? null : (
                <Text style={textStyles.bodyB4}>{t("Today_date")}</Text>
              )}
              <Text
                style={
                  DepositDate === ''
                    ? textStyles.bodyB3
                    : [textStyles.headingH8, {color: 'black'}]
                }>
                {DepositDate === '' ? `${t("Today_date")}` : DepositDate}
              </Text>
            </View>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={handleTimeToggle}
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
              <TimeIMG />
            </View>
            <View>
              {Time == '' ? (
                ''
              ) : (
                <Text style={textStyles.bodyB4}>{t('Time')}</Text>
              )}
              <Text
                style={
                  Time == ''
                    ? textStyles.bodyB3
                    : [textStyles.headingH8, {color: 'black'}]
                }>
                {Time == '' ? `${t('Time')}` : Time}
              </Text>
            </View>
          </TouchableOpacity>
        </View>
        <View
          style={{
            width: '100%',
            height: 56,
            justifyContent: 'space-between',
            flexDirection: 'row',
            zIndex: 5, // Decreased z-index
          }}>
          <View
            style={{
              width: '60%',
              height: '100%',
              borderWidth: 0.5,
              borderRadius: 8,
              flexDirection: 'row',
              alignItems: 'center',
              paddingHorizontal: 12,
              justifyContent: 'space-between',
              zIndex: 5, // Added z-index
            }}>
            <View style={{flexDirection: 'row', gap: 8, width: '70%'}}>
              <View style={{justifyContent: 'center'}}>
                <Weight />
              </View>
              {trigger && (
                <CustomInputText
                  PlaceHolder="Gross weight"
                  txt={Txt}
                  onTextChange={txt => setTxt(txt)}
                  keyboard="numeric"
                />
              )}
              {!trigger && (
                <CustomInputText
                  PlaceHolder="Gross weight"
                  txt={Txt}
                  onTextChange={txt => setTxt(txt)}
                  keyboard="numeric"
                />
              )}
            </View>
            {showGross &&
        <View style={{
          backgroundColor: 'white', 
          borderWidth: 1, 
          borderColor: '#ddd', 
          borderRadius: 8,
          zIndex: 20, // Added higher z-index
          position: 'relative'
        }}>
           <Image 
              source={imageUrl} 
              style={{
                height:height*0.2, 
                width:width*0.5, 
                position:'absolute', 
                bottom:-15, 
                left:-width*0.18, 
                opacity: 1,
                resizeMode: 'contain',
                zIndex: 25 // Added z-index to image
              }} 
           />
        </View>
      }
            <TouchableOpacity
              onPress={() => {handleInfo('gross')}}
              style={{justifyContent: 'center'}}>
              <Info />
            </TouchableOpacity>
          </View>
          <TouchableOpacity
            style={{
              width: '35%',
              borderWidth: 0.5,
              height: '100%',
              borderRadius: 8,
              paddingHorizontal: 12,
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              zIndex: 3000000,
            }}
            onPress={() => setIsClickedUnit(!isClickedUnit)}>
            <View>
              {SelectedUnit == '' ? null : (
                <Text style={textStyles.bodyB4}>{t('Unit')}</Text>
              )}
              <Text
                style={
                  SelectedUnit == ''
                    ? textStyles.bodyB3
                    : [textStyles.headingH8, {color: 'black'}]
                }>
                {SelectedUnit == '' ? t('Unit') : SelectedUnit}
              </Text>
            </View>
            <View style={{justifyContent: 'center'}}>
              <Dropdown />
            </View>
          </TouchableOpacity>
          {isClickedUnit ? (
            <ScrollView
              showsVerticalScrollIndicator={false}
              style={styles.UnitScrollView}>
              {Unit.map((item, index) => (
                <TouchableOpacity
                  key={index}
                  style={{
                    width: '100%',
                    borderRadius: 8,
                    height: 31,
                    marginVertical: 9,
                    justifyContent: 'center',
                  }}
                  onPress={() => {
                    setSelectedUnit(item.unit);
                    setIsClickedUnit(!isClickedUnit);
                  }}>
                  <Text
                    style={{
                      fontWeight: 'bold',
                      paddingLeft: 20,
                      color: 'black',
                    }}>
                    {item.unit}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          ) : (
            <></>
          )}
        </View>
        <View
          style={{
            width: '100%',
            height: 56,
            justifyContent: 'space-between',
            flexDirection: 'row',
            zIndex: 5, // Decreased z-index
          }}>
          <View
            style={{
              width: '60%',
              height: '100%',
              borderWidth: 0.5,
              borderRadius: 8,
              paddingHorizontal: 12,
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              zIndex: 5, // Added z-index
            }}>
            <View style={{flexDirection: 'row', gap: 8, width: '70%'}}>
              <View style={{justifyContent: 'center', marginLeft: 14}}>
                <Weight />
              </View>
              {trigger && (
                <CustomInputText
                  PlaceHolder="Tare weight"
                  txt={Txt1}
                  onTextChange={txt => setTxt1(txt)}
                  keyboard="numeric"
                />
              )}
              {!trigger && (
                <CustomInputText
                  PlaceHolder="Tare weight"
                  txt={Txt1}
                  onTextChange={txt => setTxt1(txt)}
                  keyboard="numeric"
                />
              )}
            </View>
            {showTare &&
        <View style={{
          backgroundColor: 'white', 
          borderWidth: 1, 
          borderColor: '#ddd', 
          borderRadius: 8,
          zIndex: 20, // Added higher z-index
          position: 'relative'
        }}>
           <Image 
              source={imageUrlTare} 
              style={{
                height:height*0.2, 
                width:width*0.5, 
                position:'absolute', 
                bottom:-15, 
                left:-width*0.18, 
                opacity: 1,
                resizeMode: 'contain',
                zIndex: 25 // Added z-index to image
              }} 
           />
        </View>
      }
            <TouchableOpacity
              onPress={() => {handleInfo('tare')}}
              style={{justifyContent: 'center'}}>
              <Info />
            </TouchableOpacity>
          </View>
          <TouchableOpacity
            style={{
              width: '35%',
              borderWidth: 0.5,
              height: '100%',
              borderRadius: 8,
              paddingHorizontal: 12,
              justifyContent: 'space-between',
              alignItems: 'center',
              flexDirection: 'row',
              zIndex: 40,
            }}
            onPress={() => setIsClickedUnit1(!isClickedUnit1)}>
            <View>
              {SelectedUnit == '' ? null : (
                <Text style={textStyles.bodyB4}>{t('Unit')}</Text>
              )}
              <Text
                style={
                  SelectedUnit == ''
                    ? textStyles.bodyB3
                    : [textStyles.headingH8, {color: 'black'}]
                }>
                {SelectedUnit == '' ? t('Unit') : SelectedUnit}
              </Text>
            </View>
            <View style={{justifyContent: 'center'}}>
              <Dropdown />
            </View>
          </TouchableOpacity>
          {isClickedUnit1 ? (
            <ScrollView
              showsVerticalScrollIndicator={false}
              style={styles.UnitScrollView}>
              {Unit.map((item, index) => (
                <TouchableOpacity
                  key={index}
                  style={{
                    width: '100%',
                    borderRadius: 8,
                    height: 31,
                    marginVertical: 9,
                    justifyContent: 'center',
                  }}
                  onPress={() => {
                    setSelectedUnit(item.unit);
                    setIsClickedUnit1(!isClickedUnit1);
                  }}>
                  <Text
                    style={{
                      fontWeight: 'bold',
                      paddingLeft: 20,
                      color: 'black',
                    }}>
                    {item.unit}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          ) : (
            <></>
          )}
        </View>
        <View style={{flexDirection: 'row', alignItems: 'center', gap: 22}}>
          <Text style={textStyles.headingH8}>
            {t("Net weight")}{' '}
            <Text style={textStyles.bodyB4}>({t("automatically_calculated")})</Text>
          </Text>
          <View
            style={{
              width: 82,
              height: 40,
              backgroundColor: '#CEDAE5',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
            <Text style={textStyles.headingH8}>
              {Txt !== '' && Txt1 !== ''
                ? (parseFloat(Txt) - parseFloat(Txt1)).toFixed(2)
                : null}
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.buttonModalContainer}>
        <TouchableOpacity
          style={[
            styles.reject,
            {borderColor: clearFormCondition ? '#989E9A' : '#07294B'},
          ]}
          onPress={handleClearToggle}
          disabled={clearFormCondition}>
          <Text
            style={[
              styles.rejectText,
              {color: clearFormCondition ? '#989E9A' : '#07294B'},
            ]}>
            {t('clear_form')}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.accept,
            {backgroundColor: saveCondition ? '#07294B' : '#989E9A'},
          ]}
          onPress={saveData}
          disabled={!saveCondition}>
          <Text
            style={[
              styles.acceptText,
              {color: saveCondition ? 'white' : 'black'},
            ]}>
            {t('Save')}
          </Text>
        </TouchableOpacity>
      </View>
      
      <Modal visible={clearToggle} transparent={true}>
        <TouchableOpacity
          style={styles.modalContainer}
          onPress={handleClearToggle}>
          <View style={styles.popup}>
            <View style={styles.popupHeader}>
              <TouchableOpacity onPress={handleClearToggle}>
                <Cross />
              </TouchableOpacity>
            </View>
            <Text style={styles.prompt}>
              {t("confirm_clear_form")}
            </Text>
            <View style={styles.buttonPopupContainer}>
              <TouchableOpacity
                style={styles.reject}
                onPress={handleClearToggle}>
                <Text style={styles.rejectText}>{t("No")}</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.accept} onPress={handleClear}>
                <Text style={styles.acceptText}>{t("Yes")}, {t("clear_form")}</Text>
              </TouchableOpacity>
            </View>
          </View>
        </TouchableOpacity>
      </Modal>
     

      <DateTimePickerModal
        isVisible={timeToggle}
        mode="time"
        onConfirm={handleTime}
        onCancel={handleTimeToggle}
      />
      <CalendarModal
        toggleCalendar={showCalender}
        setDate={setDepositDate}
        handleToggleCalendar={handlePressedDepositDate}
      />
   
    </ScrollView>
     </SafeAreaView>
  );
};

export default WeightBridgeData;

const styles = StyleSheet.create({
  commodityScrollView: {
       position: 'absolute',
    top: 50, // or adjust based on your trigger height
    width: '100%',
    maxHeight: 250,
    backgroundColor: '#fff',
    borderWidth: 0.5,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 6,
    zIndex: 9999,

  },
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
  UnitScrollView: {
    backgroundColor: 'white',
    width: '35%',
    zIndex: 1,
    position: 'absolute',
    top: '105%',
    left: '65%',
    height: 'auto',
    borderWidth: 0.5,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: {width: 5, height: 2},
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  buttonModalContainer: {
    height: '8%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: '5%',
    marginTop: 30,
    marginBottom: 50,
    zIndex: 1,
  },
  reject: {
    width: '47%',
    borderColor: '#07294B',
    borderWidth: 1,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rejectText: {
    fontFamily: 'Poppins-SemiBold',
    color: '#07294B',
    fontSize: 16,
  },
  accept: {
    width: '47%',
    backgroundColor: '#0C447D',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  acceptText: {
    fontFamily: 'Poppins-SemiBold',
    color: 'white',
    fontSize: 16,
  },
  dropdownOverlay: {
    position: 'absolute',
    top: 60, // adjust based on your dropdown trigger
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 100,
    backgroundColor: '#fff',
    elevation: 5, // Android shadow
  },
  dropdownList: {
    flex: 1,
  },
  dropdownContent: {
    paddingVertical: 10,
  },
  dropdownItem: {
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  dropdownItemText: {
    fontWeight: 'bold',
    color: 'black',
  },

  requestContainer: {
    width: '100%',
    height: '25%',
    backgroundColor: '#F7F7F7',
    alignSelf: 'center',
    borderColor: '#C1C4C2',
    borderWidth: 1,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  requestTextContainer: {
    height: '33.5%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  desc: {
    fontFamily: 'NotoSerif-Regular',
    color: 'black',
    fontSize: 14,
    width: '45%',
  },
   dropdownContainer: {
    width: '100%',
  maxHeight: 250, 
  backgroundColor: 'white',
  borderRadius: 6,
  borderWidth: 1,
  borderColor: '#ccc',
  elevation: 10,
  shadowColor: '#000',
  shadowOpacity: 0.2,
  shadowRadius: 5,
  overflow: 'hidden',
  flexGrow: 0,   
  },
  value: {
    fontFamily: 'Poppins-SemiBold',
    color: 'black',
    fontSize: 14,
    width: '45%',
  },
  modalContainer: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.3)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  popup: {
    width: '90%',
    height: '25%',
    backgroundColor: 'white',
    borderRadius: 8,
    padding: '5%',
  },
  popupHeader: {
    height: '5%',
    alignItems: 'flex-end',
    marginBottom: 20,
  },
  prompt: {
    color: 'black',
    fontFamily: 'Poppins-SemiBold',
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 18,
  },
  buttonPopupContainer: {
    height: '35%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: '5%',
  },
  navigationButtonContainer: {
    paddingHorizontal:'2%',
    flexDirection: 'row',
    width: '100%',
    height: height * 0.055,
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 4,
    marginBottom: 14,
  },
  
  
  navigationButton: {
    flex: 1,
    marginHorizontal: 5, 
    height: 48,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  focusButton: {
    width: '47%',
    height: '100%',
    backgroundColor: '#0038FF',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 4,
  },
  idleButton: {
    width: '47%',
    height: '100%',
    backgroundColor: '#F7F7F7',
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    fontFamily: 'Poppins-Regular',
    color: 'white',
    fontSize: 16,
  },
  buttonTextIdle: {
    fontFamily: 'Poppins-Regular',
    color: 'grey',
    fontSize: 16,
  },
});
