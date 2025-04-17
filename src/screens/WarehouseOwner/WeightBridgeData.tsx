import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Modal,
  Dimensions,
  SafeAreaView,
  TouchableWithoutFeedback,
  Keyboard,
  Image,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import HeaderComponent from '../../components/Header';
import textStyles from '../../components/textStyles';
import { Booking, Weighbridge } from '../../service/api';
import { Calendar } from 'react-native-calendars';
import CalendarModal from '../../components/Calendar';
import CustomInputText from '../../components/CustomInputText';
import Calender from '../../assets/Calender';
import TimeIMG from '../../assets/Time';
import Weight from '../../assets/Weight';
import Info from '../../assets/Info';
import Dropdown from '../../assets/Dropdown';
import Cross from '../../assets/Cross';
import { NativeStackScreenProps } from 'react-native-screens/lib/typescript/native-stack/types';
import { RootStackParamList } from '../../types/navigationTypes';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import { convertDate, formatDate } from '../../utils/date';
import CustomText from '../../components/Customtext';
import { useTranslation } from 'react-i18next';
import Toast from 'react-native-toast-message';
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

const WeightBridgeData: React.FC<WeightBridgeDataProps> = ({ navigation, route }) => {
  const { variant = 'inbound' } = route.params;
  const placeholdertext = variant === 'inbound' ? 'Booking ID' : 'Withdrawal ID'
  const [isClickedCommodity, setIsClickedCommodity] = useState<
    boolean | undefined
  >(false);
  const [SelectedCommodity, setSelectedCommodity] = useState<string>('');
  const [Time, setTime] = useState<string>('');
  const [Txt, setTxt] = useState<string>('');
  const [Txt1, setTxt1] = useState<string>('');
  const [DepositDate, setDepositDate] = useState<string>("");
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
  const [SelectedUnit1, setSelectedUnit1] = useState<string>('');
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

    handleTimeToggle()
  };
  const Unit = [{ unit: 'MT' }, { unit: 'QT' }];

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
    setDepositDate("");
    setTxt('');
    setTxt1('');
    setSelectedUnit('');
    setSelectedUnit1('');
    setTrigger(!trigger);
  };
  const handleInfo = (str: string) => {
    setshowGross(str === 'gross' ? prev => !prev : false);
    setshowTare(str === 'tare' ? prev => !prev : false);
  };
  
  
  const saveData = async () => {
    try {
      const res = await Weighbridge.add_details(
        bookingid,
        Txt,
        SelectedUnit,
        Txt1,
        SelectedUnit1,
        Time
      );
      Toast.show({
        text1: 'Success',
        text2: 'Weighbridge Added Successfully',
      })
      navigation.goBack();
    } catch (error: any) {
      console.error(error?.response?.data);
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: error?.response?.data?.error || "Something went wrong",
      })
    }
  };
  const getData = async () => {
    try {
      console.log(variant);
      let temp = await Booking.get_all_bookings_farmer();
      temp = temp.filter(item => item.isAccepted);
      if (variant === 'outbound') {
        temp = temp.filter(item => item.isBookingWithdrawn)
      } else {
        temp = temp.filter(item => item.isAccepted && !item.isBookingWeighbridgeAdded)
        //temp = temp.filter(item=>!item.isBookingWithdrawn)
      }
      console.log(temp[0], 100);
      const tempy: [string, string[], string][] = temp.map(item => {
        return [item.bookingId!, [item.Commodity[0].name, item.fromDate, item.toDate], item._id];
      });
      const temp1 = tempy.map(item => item[0]);
      const temp2 = tempy.map(item => item[1]);
      const temp3 = tempy.map(item => item[2]);
      setBooking(temp1);
      setStaticBookingDetails(temp2);
      setBookingId(temp3);
    console.log('12==',variant);
    let temp = await Booking.get_all_bookings_farmer();
    // temp = temp.filter(item => item.isAccepted);
    if(variant==='outbound'){
      temp = temp.filter(item=>item.isBookingWithdrawn)
      console.log('12==11',temp);
      
    }else{
      temp = temp.filter(item=>item.isAccepted&&!item.isBookingWeighbridgeAdded)
      console.log('12==2',temp);

      //temp = temp.filter(item=>!item.isBookingWithdrawn)
    }
    console.log(temp, 100);
    const tempy: [string, string[],string][] = temp.map(item => {
      return [item.bookingId!, [item.Commodity[0].name, item.fromDate, item.toDate],item._id];
    });
    const temp1 = tempy.map(item => item[0]);
    const temp2 = tempy.map(item => item[1]);
    const temp3 = tempy.map(item =>item[2]);
    setBooking(temp1);
    setStaticBookingDetails(temp2);
    setBookingId(temp3);
    } catch (error) {
      console.log(error);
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
  })

  const { t } = useTranslation();
  return (
    <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()}>
    <SafeAreaView style={{ backgroundColor: '#FFFFFF', flex: 1 }}>
      <HeaderComponent title={'Enter weighbridge data'} />
      <View style={styles.navigationButtonContainer}>
        <TouchableOpacity
          style={
            variant === 'inbound' ? styles.focusButton : styles.idleButton
          }
          disabled={variant === 'inbound' ? true : false}
          onPress={handleNavigation}>
          <CustomText
            translationKey='Delivery inbound'
            style={
              variant === 'inbound'
                ? styles.buttonText
                : styles.buttonTextIdle
            } />
        </TouchableOpacity>
        <TouchableOpacity
          style={
            variant !== 'inbound' ? styles.focusButton : styles.idleButton
          }
          disabled={variant !== 'inbound' ? true : false}
          onPress={handleNavigation}>
          <CustomText
            translationKey='Delivery outbound'
            style={
              variant !== 'inbound'
                ? styles.buttonText
                : styles.buttonTextIdle
            } />

        </TouchableOpacity>
      </View>
      <View style={{ paddingHorizontal: 16, gap: 16 }}>
        <View style={{ zIndex: 5 }}>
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
                    : [textStyles.headingH8, { color: 'black' }]
                }>
                {SelectedCommodity == '' ? t(placeholdertext) : SelectedCommodity}
              </Text>
            </View>
          </TouchableOpacity>
          {isClickedCommodity ? (
            <ScrollView
            onTouchStart={() => Keyboard.dismiss()}
              showsVerticalScrollIndicator={false}
              style={styles.commodityScrollView}>
              {console.log(booking)}
              {booking.map((item, index) => (
                <TouchableOpacity
                  key={index}
                  style={{
                    width: '100%',
                    borderRadius: 8,
                    height: 50,
                    justifyContent: 'center',
                  }}
                  onPress={() => {
                    setSelectedCommodity(item);
                    const temp = staticBookingDetails[booking.indexOf(item)];
                    console.log(temp);
                    setBookingDetails(temp);
                    setbookingid(bookingId[booking.indexOf(item)])
                    setIsClickedCommodity(!isClickedCommodity);
                  }}>
                  <Text style={{ fontWeight: 'bold', paddingLeft: 20, color: "black" }}>
                    {item}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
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
              {DepositDate === "" ? null : (
                <Text style={textStyles.bodyB4}>Today's date</Text>
              )}
              <Text
                style={
                  DepositDate === ""
                    ? textStyles.bodyB3
                    : [textStyles.headingH8, { color: 'black' }]
                }>
                {DepositDate === ""
                  ? "Today's date"
                  : DepositDate}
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
              {Time == '' ? '' : <Text style={textStyles.bodyB4}>{t("Time")}</Text>}
              <Text
                style={
                  Time == ''
                    ? textStyles.bodyB3
                    : [textStyles.headingH8, { color: 'black' }]
                }>
                {Time == '' ? 'Time' : Time}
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
            zIndex: 3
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
            }}>
            <View style={{ flexDirection: 'row', gap: 8, width: '70%' }}>
              <View style={{ justifyContent: 'center' }}>
                <Weight />
              </View>
              {trigger && (
                <CustomInputText
                  PlaceHolder="Gross weight"
                  txt={Txt}
                  onTextChange={txt => setTxt(txt)}
                  keyboard="numeric"
                  onSubmitEditing={() => Keyboard.dismiss()}

                />
              )}
              {!trigger && (
                <CustomInputText
                  PlaceHolder="Gross weight"
                  txt={Txt}
                  onTextChange={txt => setTxt(txt)}
                  keyboard="numeric"
                  onSubmitEditing={() => Keyboard.dismiss()}
                />
              )}
            </View>
            {showGross &&
        <View >
           <Image source={imageUrl} style={{height:height*0.2, width:width*0.5, position:'absolute', bottom:-15,left:-width*0.18}} />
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
            }}
            onPress={() => setIsClickedUnit(!isClickedUnit)}>
            <View>
              {SelectedUnit == '' ? null : (
                <Text style={textStyles.bodyB4}>{t("Unit")}</Text>
              )}
              <Text
                style={
                  SelectedUnit == ''
                    ? textStyles.bodyB3
                    : [textStyles.headingH8, { color: 'black' }]
                }>
                {SelectedUnit == '' ? t("Unit") : SelectedUnit}
              </Text>
            </View>
            <View style={{ justifyContent: 'center' }}>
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
                  <Text style={{ fontWeight: 'bold', paddingLeft: 20, color: "black" }}>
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
            zIndex: 2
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
            }}>
            <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()}>
              <View style={{ flexDirection: 'row', gap: 8, width: '70%' }}>
                <View style={{ justifyContent: 'center', marginLeft: 14 }}>
                  <Weight />
                </View>
                {trigger && (
                  <CustomInputText
                    PlaceHolder="Tare weight"
                    txt={Txt1}
                    onTextChange={txt => setTxt1(txt)}
                    keyboard="numeric"
                    onSubmitEditing={() => Keyboard.dismiss()} 
                  />
                )}
                {!trigger && (
                  <CustomInputText
                    PlaceHolder="Tare weight"
                    txt={Txt1}
                    onTextChange={txt => setTxt1(txt)}
                    keyboard="numeric"
                    onSubmitEditing={() => Keyboard.dismiss()}
                  />
                )}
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
        <View >
           <Image source={imageUrlTare} style={{height:height*0.2, width:width*0.5, position:'absolute', bottom:-15,left:-width*0.18}} />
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
            }}
            onPress={() => setIsClickedUnit1(!isClickedUnit1)}>
            <View>
              {SelectedUnit == '' ? null : (
                <Text style={textStyles.bodyB4}>{t("Unit")}</Text>
              )}
              <Text
                style={
                  SelectedUnit == ''
                    ? textStyles.bodyB3
                    : [textStyles.headingH8, { color: 'black' }]
                }>
                {SelectedUnit1 == '' ? t("Unit") : SelectedUnit1}
              </Text>
            </View>
            <View style={{ justifyContent: 'center' }}>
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
                    setSelectedUnit1(item.unit);
                    setIsClickedUnit1(!isClickedUnit1);
                  }}>
                  <Text style={{ fontWeight: 'bold', paddingLeft: 20, color: "black" }}>
                    {item.unit}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          ) : (
            <></>
          )}
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 22 }}>
          <Text style={textStyles.headingH8}>
            Net weight{' '}
            <Text style={textStyles.bodyB4}>(automatically calculated)</Text>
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
              {Txt !== '' && Txt1 !== '' ? (parseFloat(Txt) - parseFloat(Txt1)).toFixed(2) : null}
            </Text>
          </View>
        </View>
      </View>
      <View style={{ ...styles.buttonModalContainer }}>
        <TouchableOpacity
          style={[
            styles.reject,
            { borderColor: clearFormCondition ? '#989E9A' : '#07294B' },
          ]}
          onPress={handleClearToggle}
          disabled={clearFormCondition}>
          <Text
            style={[
              styles.rejectText,
              { color: clearFormCondition ? '#989E9A' : '#07294B' },
            ]}>
            {t("Clear Form")}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.accept,
            { backgroundColor: saveCondition ? '#07294B' : '#989E9A' },
          ]}
          onPress={saveData}
          disabled={!saveCondition}>
          <Text
            style={[
              styles.acceptText,
              { color: saveCondition ? 'white' : 'black' },
            ]}>
            {t("Save")}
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
              This will clear all information from the form. Are you sure?
            </Text>
            <View style={styles.buttonPopupContainer}>
              <TouchableOpacity
                style={styles.reject}
                onPress={handleClearToggle}>
                <Text style={styles.rejectText}>No</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.accept} onPress={handleClear}>
                <Text style={styles.acceptText}>Yes, clear form</Text>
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
    </SafeAreaView>
    </TouchableWithoutFeedback>
  );
};

export default WeightBridgeData;

const styles = StyleSheet.create({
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
    shadowOffset: { width: 5, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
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
    shadowOffset: { width: 5, height: 2 },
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
    shadowOffset: { width: 5, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  buttonModalContainer: {
    height: '8%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: '5%',
    marginTop: 16,
    zIndex: 1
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
    backgroundColor: '#07294B',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  acceptText: {
    fontFamily: 'Poppins-SemiBold',
    color: 'white',
    fontSize: 16,
  },
  requestContainer: {
    width: '100%',
    height: '25%',
    backgroundColor: '#C1C4C2',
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
    flexDirection: 'row',
    width: '95%',
    height: height * 0.055,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 4,
    marginBottom: 14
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
    color: 'black',
    fontSize: 16,
  },
});
