import {StyleSheet, Text, View, Dimensions} from 'react-native';
import React, {useEffect, useState} from 'react';
import HeaderComponent from '../../components/Header';
import {TouchableOpacity} from 'react-native';
import Calender from '../../assets/Calender';
import textStyles from '../../components/textStyles';
import {Calendar} from 'react-native-calendars';
import CustomInputText from '../../components/CustomInputText';
import {ScrollView} from 'react-native';
import CustomButton from '../../components/CustomButton';
import {NavigationProp, useNavigation} from '@react-navigation/native';
import {RadioButton} from 'react-native-paper';
import Layout from '../../layouts/layout';
import {GradeAndDeposit, Withdrawalapi, authApi} from '../../service/api';
import {WithdrawalDetails, addDeposit} from '../../types/entities';

interface DateObject {
  dateString: string;
  day: number;
  month: number;
  timestamp: number;
  year: number;
}
const {width, height} = Dimensions.get('window');
const NewDeposit = () => {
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
  // Temp fix
  const formatDate = (date:string) => {
    if (date === ""){
        return ""
    }
const parts = date.split(" ");
const day = parts[0];
const month = parts[1];
const year = parts[2];
const months:{[key:string]:string} = {
  "Jan": "01",
  "Feb": "02",
  "Mar": "03",
  "Apr": "04",
  "May": "05",
  "Jun": "06",
  "Jul": "07",
  "Aug": "08",
  "Sep": "09",
  "Oct": "10",
  "Nov": "11",
  "Dec": "12"
};
const monthNumber = months[month];
return `${year}-${monthNumber}-${day}`;
  }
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
      const temp = await Withdrawalapi.get_all_withdrawal();
      console.log(temp.map(item => item.bookingId._id));
      setBooking(temp.map(item => item.bookingId._id));
      setStaticData(temp);
    };
    getData();
  }, []);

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
    checked == 'non-exchangeCommodity' ? setRevalidationDate("") : null;
  }, [checked]);

  const allFieldsFilled =
    SlotNo !== '' &&
    SelectedCommodity !== '' &&
    DepositDate !== '' &&
    ExpiryDate !== '' &&
    (checked !== 'non-exchangeCommodity' ? RevalidationDate !== '' : true);

  console.log(bookingDetails, 868);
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
  const convertDate = (dateString: string) => {
    dateString = String(dateString);
    const year = Number(dateString.slice(0, 4));
    const month = Number(dateString.slice(4, 6)) - 1;
    const day = Number(dateString.slice(6, 8));
    let monthName = new Date(year, month, day).toLocaleDateString('en-US', {
      month: 'short',
    });
    return `${day} ${monthName} ${year} `;
  };
  const renderText = (item: string, index: number) => {
    return (
      <View style={styles.requestTextContainer}>
        <Text style={styles.desc}>{item}</Text>
        <Text style={styles.value}>{bookingDetails[index]}</Text>
      </View>
    );
  };
  const handleSelected = async (item: string) => {
    setSelectedCommodity(item);
    const temp: WithdrawalDetails = StaticData[booking.indexOf(item)];
    const user_id = temp.User;
    const userDetails = await authApi.getUser(user_id);
    console.log(userDetails.phone);
    setBookingDetails([
      userDetails.firstName,
      userDetails.email,
      temp.warehouse.warehouse_name,
      temp.commodity[0].itemName,
      convertDate(temp.bookingId.fromDate),
      convertDate(temp.bookingId.toDate),
      temp.commodity[0].quantity + 'MT',
      temp.commodity[0].quantity + 'MT',
      temp.bookingId.noOfBags,
      temp.bookingId.bagSize,
    ]);
    setIsClickedCommodity(!isClickedCommodity);
  };
  const handleSubmit = async () => {
    const payload: addDeposit = {
      bookingId: SelectedCommodity,
      depositDate: formatDate(DepositDate),
      slotNumber:Number(SlotNo),
      revalidationDate: formatDate(RevalidationDate),
      expiraryDate: formatDate(ExpiryDate),
      commodityType: checked
    };
    await GradeAndDeposit.addDeposit(payload)
    navigation.navigate("Pending transactions",{})
  };

  return (
    <Layout>
      <View style={{flex: 1, backgroundColor: '#FFFFFF'}}>
        <HeaderComponent title={'New deposit'} />
        <ScrollView scrollEnabled={!isClickedCommodity}>
          <View style={{gap: 16, paddingHorizontal: 16}}>
            <View>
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
                    <Text style={textStyles.bodyB4}>Booking ID</Text>
                  )}
                  <Text
                    style={
                      SelectedCommodity == ''
                        ? textStyles.bodyB3
                        : [textStyles.headingH8, {color: 'black'}]
                    }>
                    {SelectedCommodity == '' ? 'Booking ID' : SelectedCommodity}
                  </Text>
                </View>
              </TouchableOpacity>
              {isClickedCommodity ? (
                <ScrollView
                  showsVerticalScrollIndicator={false}
                  style={styles.commodityScrollView}>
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
                        handleSelected(item);
                      }}>
                      <Text style={{fontWeight: 'bold', paddingLeft: 20}}>
                        {item}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </ScrollView>
              ) : (
                <></>
              )}
            </View>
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
                    <Text style={textStyles.bodyB4}>Deposit date</Text>
                  )}
                  <Text
                    style={
                      DepositDate == ''
                        ? textStyles.bodyB3
                        : [textStyles.headingH8, {color: 'black'}]
                    }>
                    {DepositDate == '' ? 'Deposit date' : DepositDate}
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
                  keyboard="numeric"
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
              {checked !== 'non-exchangeCommodity' ? (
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
                      <Text style={textStyles.bodyB4}>Revalidation date</Text>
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
                      <Text style={textStyles.bodyB4}>Revalidation date</Text>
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
                    <Text style={textStyles.bodyB4}>Expiry date</Text>
                  )}
                  {/* <Text style={textStyles.bodyB4}>End date</Text> */}
                  <Text
                    style={
                      ExpiryDate == ''
                        ? textStyles.bodyB3
                        : [textStyles.headingH8, {color: 'black'}]
                    }>
                    {ExpiryDate == '' ? 'Expiry date' : ExpiryDate}
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
            {showCalender ? (
              <View style={styles.calender}>
                <Calendar
                  style={{borderRadius: 8, elevation: 4}}
                  onDayPress={handleChangeDate}
                  hideExtraDays={true}
                />
              </View>
            ) : (
              <></>
            )}
            <View style={{gap: -5}}>
              <View style={styles.radioButton}>
                <RadioButton
                  value="Pledge"
                  status={
                    checked === 'exchangeCommodity' ? 'checked' : 'unchecked'
                  }
                  onPress={() => setChecked('exchangeCommodity')}
                />
                <Text style={styles.radioButtonText}>Exchange commodity</Text>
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
                  Non-exchange commodity
                </Text>
              </View>
            </View>
            <CustomButton
              text="Save deposit"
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
    </Layout>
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
  radioButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  radioButtonText: {
    ...textStyles.bodyB3,
    color: '#1C1C1C',
  },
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
