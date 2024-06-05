import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import HeaderComponent from '../../components/Header'
import textStyles from '../../components/textStyles'
import { Booking, Weighbridge } from '../../service/api'
import { Calendar } from 'react-native-calendars'
import CustomInputText from '../../components/CustomInputText'
import Calender from '../../assets/Calender'
import TimeIMG from '../../assets/Time'
import Weight from '../../assets/Weight'
import Info from '../../assets/Info'
import Dropdown from '../../assets/Dropdown'
import {useNavigation, NavigationProp} from '@react-navigation/native';

interface DateObject {
    dateString: string;
    day: number;
    month: number;
    timestamp: number;
    year: number;
}

const WeightBridgeData = () => {
const navigation = useNavigation<NavigationProp<Record<string, object>>>();
    const [isClickedCommodity, setIsClickedCommodity] = useState<boolean | undefined>(false);
    const [SelectedCommodity, setSelectedCommodity] = useState<string>('');
    const [Time, setTime] = useState<string>('');
    const [Txt, setTxt] = useState<string>('');
    const [Txt1, setTxt1] = useState<string>('');
    const [DepositDate, setDepositDate] = useState<DateObject | null>(null);
    const [showCalender, setshowCalender] = useState<boolean>(false);
    const [booking,setBooking] = useState([])
    const [bookingDetails, setBookingDetails] = useState([]);
    const [staticBookingDetails, setStaticBookingDetails] = useState([]);
    const [ModalType, setModalType] = useState<string>('');
    const [trigger,setTrigger] = useState(false)
    const [isClickedUnit, setIsClickedUnit] = useState<boolean | undefined>(
        false,
    );
    const [SelectedUnit, setSelectedUnit] = useState<string>('');
    const [isClickedUnit1, setIsClickedUnit1] = useState<boolean | undefined>(
        false,
    );
    const [SelectedUnit1, setSelectedUnit1] = useState<string>('');

    const handleChangeDate = (date: DateObject) => {
        setshowCalender(false);
        ModalType === 'Deposit date' ? setDepositDate(date) : null;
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

    const Unit = [{ unit: 'MT' }, { unit: 'QT' }];

    const formatDate = (dateString) => {
        // Convert the input number to a string
        const dateStringStr = dateString.toString();

        // Extract year, month, and day from the input string
        const year = dateStringStr.slice(0, 4);
        const month = dateStringStr.slice(4, 6);
        const day = dateStringStr.slice(6, 8);

        // Array of month names
        const monthNames = [
            "January", "February", "March", "April", "May", "June",
            "July", "August", "September", "October", "November", "December"
        ];

        // Convert month from string to integer and subtract 1 (months are zero-based in JavaScript)
        const monthIndex = parseInt(month, 10) - 1;

        // Format the date string
        const formattedDate = `${parseInt(day, 10)} ${monthNames[monthIndex]} ${year}`;

        return formattedDate;
    };
    const handleClear = () => {
        setSelectedCommodity("")
        setBookingDetails([])
        setTime("")
        setDepositDate(null)
        setTxt('')
        setTxt1('')
        setSelectedUnit("")
        setSelectedUnit1("")
        setTrigger(!trigger)

    }
    const saveData = () => {
        Weighbridge.add_details(SelectedCommodity,Txt,SelectedUnit,Txt1,SelectedUnit1)
        console.log("success")
        navigation.goBack()
    }
    const getData = async() =>{ 
        let temp = await Booking.get_all_bookings()
          temp = temp.filter((item) => item.isAccepted)
          const tempy = temp.map((item) => {
          return [item._id,[item.productname,item.fromDate,item.toDate]]})
          const temp1 = tempy.map((item) => item[0])
          const temp2 = tempy.map((item) => item[1])
          setBooking(temp1)
          setStaticBookingDetails(temp2)

          
      }
      useEffect(() => {
        console.log(99)
        getData()
        setTimeout(getData,500)
      },[])
    return (
        <View style={{ backgroundColor: '#FFFFFF', flex: 1 }}>
            <HeaderComponent title={'Enter weighbridge data'} />
            <View style={{ paddingHorizontal: 16, gap: 16 }}>
                <View>
                    <TouchableOpacity
                        style={{
                            borderWidth: 0.5,
                            width: '100%',
                            borderRadius: 8,
                            height: 56,
                            paddingLeft: 9.5,
                            flexDirection: 'row',
                            alignItems: 'center'
                        }}
                        onPress={() => {
                            setIsClickedCommodity(!isClickedCommodity)
                        }}>
                        <View>
                            {SelectedCommodity == '' ? null : <Text style={textStyles.bodyB4}>Booking ID</Text>}
                            <Text style={SelectedCommodity == '' ? textStyles.bodyB3 : [textStyles.headingH8, { color: 'black' }]}>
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
                                        setSelectedCommodity(item);
                                        const temp = staticBookingDetails[booking.indexOf(item)]
                                        setBookingDetails(temp)
                                        setIsClickedCommodity(!isClickedCommodity);
                                    }}>
                                    <Text style={{ fontWeight: 'bold', paddingLeft: 20 }}>
                                        {item}
                                    </Text>
                                </TouchableOpacity>
                            ))}
                        </ScrollView>
                    ) : (
                        <></>
                    )}
                </View>
                {bookingDetails.length == 0 ? null :

                    <View style={{ borderRadius: 8, paddingHorizontal: 12, paddingVertical: 16, gap: 12, backgroundColor: '#F7F7F7', borderColor: '#C1C4C2', }}>
                        <View style={{ flexDirection: 'row', gap: 24 }}>
                            <View style={{ width: 144, height: 24, paddingVertical: 4 }}><Text style={[textStyles.bodyTable, { color: '#1C1C1C', textAlign: 'left' }]}>Commodity</Text></View>
                            <View style={{ width: 144, height: 24, paddingVertical: 4 }}><Text style={[textStyles.headingH8, { color: '#1C1C1C' }]}>{bookingDetails[0]}</Text></View>
                        </View>
                        <View style={{ flexDirection: 'row', gap: 24 }}>
                            <View style={{ width: 144, height: 24, paddingVertical: 4 }}><Text style={[textStyles.bodyTable, { color: '#1C1C1C', textAlign: 'left' }]}>Start date</Text></View>
                            <View style={{ width: 144, height: 24, paddingVertical: 4 }}><Text style={[textStyles.headingH8, { color: '#1C1C1C' }]}>{formatDate(bookingDetails[1])}</Text></View>
                        </View>
                        <View style={{ flexDirection: 'row', gap: 24 }}>
                            <View style={{ width: 144, height: 24, paddingVertical: 4 }}><Text style={[textStyles.bodyTable, { color: '#1C1C1C', textAlign: 'left' }]}>End date</Text></View>
                            <View style={{ width: 144, height: 24, paddingVertical: 4 }}><Text style={[textStyles.headingH8, { color: '#1C1C1C' }]}>{formatDate(bookingDetails[2])}</Text></View>
                        </View>
                    </View>

                }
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
                        <View style={{ justifyContent: 'center', marginLeft: 14, marginRight: 9.5 }}>
                            <Calender />
                        </View>
                        <View>
                            {DepositDate == null ? null : <Text style={textStyles.bodyB4}>Deposit date</Text>}
                            <Text style={DepositDate == null ? textStyles.bodyB3 : [textStyles.headingH8, { color: 'black' }]}>
                                {DepositDate == null ? 'Deposit date' : DepositDate.dateString}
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
                            paddingLeft: 15
                        }}>
                        <TimeIMG />
                        {trigger && <CustomInputText PlaceHolder='Time' onTextChange={text => setTime(text)} />}
                        {!trigger && <CustomInputText PlaceHolder='Time' onTextChange={text => setTime(text)} />}
                        
                        {/* <View style={{ justifyContent: 'center', marginLeft: 14, marginRight: 9.5 }}>
                            <Calender />
                        </View>
                        <View>
                            {endDate == null ? null : <Text style={textStyles.bodyB4}>End date</Text>} */}
                        {/* <Text style={textStyles.bodyB4}>End date</Text> */}
                        {/* <Text style={endDate == null ? textStyles.bodyB3 : [textStyles.headingH8, { color: 'black' }]}>{endDate == null ? 'End date' : endDate.dateString}</Text>
                        </View> */}
                    </View>
                </View>
                {showCalender ? (
                    <View style={styles.calender}>
                        <Calendar
                            style={{ borderRadius: 8, elevation: 4 }}
                            onDayPress={handleChangeDate}
                            markedDates={{
                                [ModalType === 'Deposit date'
                                    ? DepositDate?.dateString || 'defaultDepositDate'
                                    : 'default']: {
                                    selected: true,
                                    selectedColor: '#0C447D',
                                    selectedTextColor: '#FFFFFF',
                                },
                            }}
                            hideExtraDays={true}
                        />
                    </View>
                ) : (
                    <></>
                )}
                <View
                    style={{
                        width: '100%',
                        height: 56,
                        justifyContent: 'space-between',
                        flexDirection: 'row',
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
                            justifyContent: 'space-between'
                        }}>
                        <View style={{ flexDirection: 'row', gap: 8, width: '70%' }}>
                            <View style={{ justifyContent: 'center', }}>
                                <Weight />
                            </View>
                            {trigger && <CustomInputText PlaceHolder="Gross weight" txt={Txt} onTextChange={txt => setTxt(txt)} keyboard='numeric' />}
                            {!trigger && <CustomInputText PlaceHolder="Gross weight" txt={Txt} onTextChange={txt => setTxt(txt)} keyboard='numeric'/>}
                            
                        </View>
                        <TouchableOpacity onPressIn={() => { }} onPressOut={() => { }} style={{ justifyContent: 'center', }}>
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
                            {SelectedUnit == '' ? null : <Text style={textStyles.bodyB4}>Unit</Text>}
                            <Text style={SelectedUnit == '' ? textStyles.bodyB3 : [textStyles.headingH8, { color: 'black' }]}>{SelectedUnit == '' ? 'Unit' : SelectedUnit}</Text>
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
                                    <Text style={{ fontWeight: 'bold', paddingLeft: 20 }}>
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
                        <View style={{ flexDirection: 'row', gap: 8, width: '70%' }} >
                            <View style={{ justifyContent: 'center', marginLeft: 14, }}>
                                <Weight />
                            </View>
                            {trigger && <CustomInputText PlaceHolder="Tare weight" txt={Txt1} onTextChange={txt => setTxt1(txt)} keyboard='numeric' />}
                            {!trigger && <CustomInputText PlaceHolder="Tare weight" txt={Txt1} onTextChange={txt => setTxt1(txt)} keyboard='numeric' />}
                        </View>
                        <TouchableOpacity onPressIn={() => { }} onPressOut={() => { }} style={{ justifyContent: 'center', }}>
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
                            flexDirection: 'row'
                        }}
                        onPress={() => setIsClickedUnit1(!isClickedUnit1)}>
                        <View>
                            {SelectedUnit == '' ? null : <Text style={textStyles.bodyB4}>Unit</Text>}
                            <Text style={SelectedUnit == '' ? textStyles.bodyB3 : [textStyles.headingH8, { color: 'black' }]}>{SelectedUnit1 == '' ? 'Unit' : SelectedUnit1}</Text>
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
                                    <Text style={{ fontWeight: 'bold', paddingLeft: 20 }}>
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
                    <Text style={textStyles.headingH8}>Net weight <Text style={textStyles.bodyB4}>(automatically calculated)</Text></Text>
                    <View style={{ width: 82, height: 40, backgroundColor: '#CEDAE5', alignItems: 'center', justifyContent: 'center' }}><Text style={textStyles.headingH8}>{(Txt != '' && Txt1 != '') ? parseInt(Txt) - parseInt(Txt1) : null}</Text></View>
                </View>
            </View>
            <View style={styles.buttonModalContainer}>
              <TouchableOpacity style={styles.reject} onPress={handleClear}>
                <Text style={styles.rejectText}>Clear Form</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.accept} onPress={saveData}>
                <Text style={styles.acceptText}>
                  Save
                </Text>
              </TouchableOpacity>
            </View>
        </View >
    )
}

export default WeightBridgeData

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
        paddingHorizontal:"5%",
        marginTop: 24,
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
        color: '#07294B',
        fontFamily: 'Poppins-SemiBold',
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
        color: 'white',
        fontFamily: 'Poppins-SemiBold',
        fontSize: 16,
      }
})