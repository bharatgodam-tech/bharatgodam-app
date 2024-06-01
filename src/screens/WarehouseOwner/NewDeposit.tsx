import { StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import HeaderComponent from '../../components/Header'
import { TouchableOpacity } from 'react-native'
import Calender from '../../assets/Calender'
import textStyles from '../../components/textStyles'
import { Calendar } from 'react-native-calendars'
import CustomInputText from '../../components/CustomInputText'
import { ScrollView } from 'react-native'
import CustomButton from '../../components/CustomButton'
import { NavigationProp, useNavigation } from '@react-navigation/native'
import { RadioButton } from 'react-native-paper'
import Layout from '../../layouts/layout'
import { Booking, GradeAndDeposit } from '../../service/api'

interface DateObject {
    dateString: string;
    day: number;
    month: number;
    timestamp: number;
    year: number;
}

const NewDeposit = () => {
    const [isClickedCommodity, setIsClickedCommodity] = useState<boolean | undefined>(false);
    const [SelectedCommodity, setSelectedCommodity] = useState<string>('');
    const [showCalender, setshowCalender] = useState<boolean>(false);
    const [ModalType, setModalType] = useState<string>('');
    const [DepositDate, setDepositDate] = useState<DateObject | null>(null);
    const [RevalidationDate, setRevalidationDate] = useState<DateObject | null>(null);
    const [ExpiryDate, setExpiryDate] = useState<DateObject | null>(null);
    const [SlotNo, setSlotNo] = useState('');
    const navigation = useNavigation<NavigationProp<Record<string, object>>>();
    const [checked, setChecked] = useState('');
    const [booking, setBooking] = useState([]);
    const [bookingDetails, setBookingDetails] = useState([]);

    const Booking_ID = [
        { booking_ID: '#78877', },
        { booking_ID: '#78878', },
        { booking_ID: '#78879', },
        { booking_ID: '#78880', },
        { booking_ID: '#88877', },
        { booking_ID: '#18877', },
        { booking_ID: '#68877', },
    ];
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

    useEffect(() => {
        const getbooking = async () => {
            try {
                const response = await Booking.get_all_bookings();
                console.log(response, 99);
                if (response.data) {
                    console.log(response.data.data, 11);
                    setBooking(response.data.data)
                }
            } catch (error) {
                console.error(error.response.data);
            }
        }
        getbooking()
    }, [])
    useEffect(() => {
        const getbookingbyId = async () => {
            try {
                console.log(SelectedCommodity)
                const response = await Booking.get_bookings_by_booking_id(SelectedCommodity);
                // console.log(response, 99);
                if (response.data) {
                    console.log(response.data.data, 11);
                    setBookingDetails(response.data.data)
                }
            } catch (error) {
                console.error(error.response.data);
            }
        }
        getbookingbyId()
    }, [SelectedCommodity])


    const handleChangeDate = (date: DateObject) => {
        setshowCalender(false);
        ModalType === 'Deposit date' ? setDepositDate(date) : ModalType === 'Revalidation date' ? setRevalidationDate(date) : setExpiryDate(date);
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
        checked == 'non-exchangeCommodity' ? setRevalidationDate(null) : null
    }, [checked]);

    const allFieldsFilled = (
        SlotNo !== '' &&
        SelectedCommodity !== '' &&
        DepositDate !== null &&
        ExpiryDate !== null &&
        (checked !== 'non-exchangeCommodity' ? RevalidationDate !== null : true)
    );

    console.log(bookingDetails, 868)
    const hendleSubmit = async () => {
        // try {
        //     const response = await GradeAndDeposit.addDeposit(SelectedCommodity, DepositDate?.dateString, parseInt(SlotNo), RevalidationDate?.dateString, ExpiryDate?.dateString, checked);
        //     console.log(response, 99);
        //     if (response.data) {
        //         console.log(response.data.data, 101);
        navigation.navigate('PendingTransitions', {})
        //     }
        // } catch (error) {
        //     console.error(error.response.data);
        // }
    }

    return (
        <Layout>
            <View style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
                <HeaderComponent title={'New deposit'} />
                <ScrollView scrollEnabled={!isClickedCommodity}>
                    <View style={{ gap: 16, paddingHorizontal: 16 }}>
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
                                                setSelectedCommodity(item._id);
                                                setIsClickedCommodity(!isClickedCommodity);
                                            }}>
                                            <Text style={{ fontWeight: 'bold', paddingLeft: 20 }}>
                                                {item._id}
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
                                    <View style={{ width: 144, height: 24, paddingVertical: 4 }}><Text style={[textStyles.bodyTable, { color: '#1C1C1C', textAlign: 'left' }]}>Name</Text></View>
                                    <View style={{ width: 144, height: 24, paddingVertical: 4 }}><Text style={[textStyles.headingH8, { color: '#1C1C1C' }]}>{bookingDetails.name}</Text></View>
                                </View>
                                <View style={{ flexDirection: 'row', gap: 24 }}>
                                    <View style={{ width: 144, height: 24, paddingVertical: 4 }}><Text style={[textStyles.bodyTable, { color: '#1C1C1C', textAlign: 'left' }]}>Email id</Text></View>
                                    <View style={{ width: 144, paddingVertical: 4 }}><Text style={[textStyles.headingH8, { color: '#1C1C1C', width: 144 }]}>{bookingDetails.email}</Text></View>
                                </View>
                                <View style={{ flexDirection: 'row', gap: 24 }}>
                                    <View style={{ width: 144, height: 24, paddingVertical: 4 }}><Text style={[textStyles.bodyTable, { color: '#1C1C1C', textAlign: 'left' }]}>Warehouse name</Text></View>
                                    <View style={{ width: 144, height: 24, paddingVertical: 4 }}><Text style={[textStyles.headingH8, { color: '#1C1C1C' }]}>BHAT</Text></View>
                                </View>
                                <View style={{ flexDirection: 'row', gap: 24 }}>
                                    <View style={{ width: 144, height: 24, paddingVertical: 4 }}><Text style={[textStyles.bodyTable, { color: '#1C1C1C', textAlign: 'left' }]}>Commodity</Text></View>
                                    <View style={{ width: 144, height: 24, paddingVertical: 4 }}><Text style={[textStyles.headingH8, { color: '#1C1C1C' }]}>{bookingDetails.productname}</Text></View>
                                </View>
                                <View style={{ flexDirection: 'row', gap: 24 }}>
                                    <View style={{ width: 144, height: 24, paddingVertical: 4 }}><Text style={[textStyles.bodyTable, { color: '#1C1C1C', textAlign: 'left' }]}>Start date</Text></View>
                                    <View style={{ width: 144, height: 24, paddingVertical: 4 }}><Text style={[textStyles.headingH8, { color: '#1C1C1C' }]}>{formatDate(bookingDetails.fromDate)}</Text></View>
                                </View>
                                <View style={{ flexDirection: 'row', gap: 24 }}>
                                    <View style={{ width: 144, height: 24, paddingVertical: 4 }}><Text style={[textStyles.bodyTable, { color: '#1C1C1C', textAlign: 'left' }]}>End date</Text></View>
                                    <View style={{ width: 144, height: 24, paddingVertical: 4 }}><Text style={[textStyles.headingH8, { color: '#1C1C1C' }]}>{formatDate(bookingDetails.toDate)}</Text></View>
                                </View>
                                <View style={{ flexDirection: 'row', gap: 24 }}>
                                    <View style={{ width: 144, height: 24, paddingVertical: 4 }}><Text style={[textStyles.bodyTable, { color: '#1C1C1C', textAlign: 'left' }]}>Total weight</Text></View>
                                    <View style={{ width: 144, height: 24, paddingVertical: 4 }}><Text style={[textStyles.headingH8, { color: '#1C1C1C' }]}>{bookingDetails.totalWeight}</Text></View>
                                </View>
                                <View style={{ flexDirection: 'row', gap: 24 }}>
                                    <View style={{ width: 144, height: 24, paddingVertical: 4 }}><Text style={[textStyles.bodyTable, { color: '#1C1C1C', textAlign: 'left' }]}>Total actual weight</Text></View>
                                    <View style={{ width: 144, height: 24, paddingVertical: 4 }}><Text style={[textStyles.headingH8, { color: '#1C1C1C' }]}>5.5 MT</Text></View>
                                </View>
                                <View style={{ flexDirection: 'row', gap: 24 }}>
                                    <View style={{ width: 144, height: 24, paddingVertical: 4 }}><Text style={[textStyles.bodyTable, { color: '#1C1C1C', textAlign: 'left' }]}>Total no of bags</Text></View>
                                    <View style={{ width: 144, height: 24, paddingVertical: 4 }}><Text style={[textStyles.headingH8, { color: '#1C1C1C' }]}>400</Text></View>
                                </View>
                                <View style={{ flexDirection: 'row', gap: 24 }}>
                                    <View style={{ width: 144, height: 24, paddingVertical: 4 }}><Text style={[textStyles.bodyTable, { color: '#1C1C1C', textAlign: 'left' }]}>Bag size</Text></View>
                                    <View style={{ width: 144, height: 24, paddingVertical: 4 }}><Text style={[textStyles.headingH8, { color: '#1C1C1C' }]}>25 kg bag</Text></View>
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
                                    alignItems: 'center'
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
                                    alignItems: 'center'
                                }}>
                                <CustomInputText PlaceHolder='Slot number' onTextChange={text => setSlotNo(text)} keyboard='numeric' />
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
                                        alignItems: 'center'
                                    }}
                                >
                                    <View style={{ justifyContent: 'center', marginLeft: 14, marginRight: 9.5 }}>
                                        <Calender />
                                    </View>
                                    <View>
                                        {RevalidationDate == null ? null : <Text style={textStyles.bodyB4}>Revalidation date</Text>}
                                        <Text style={[
                                            RevalidationDate == null ? textStyles.bodyB3 : [textStyles.headingH8, { color: 'black' }],
                                            { width: 103 }
                                        ]}>
                                            {RevalidationDate == null ? 'Revalidation date' : RevalidationDate.dateString}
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
                                        backgroundColor: '#E0E1E1'
                                    }}
                                >
                                    <View style={{ justifyContent: 'center', marginLeft: 14, marginRight: 9.5 }}>
                                        <Calender />
                                    </View>
                                    <View>
                                        {RevalidationDate == null ? null : <Text style={textStyles.bodyB4}>Revalidation date</Text>}
                                        <Text style={[
                                            RevalidationDate == null ? textStyles.bodyB3 : [textStyles.headingH8, { color: 'black' }],
                                            { width: 103 }
                                        ]}>
                                            {RevalidationDate == null ? 'Revalidation date' : RevalidationDate.dateString}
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
                                    alignItems: 'center'
                                }}>
                                <View style={{ justifyContent: 'center', marginLeft: 14, marginRight: 9.5 }}>
                                    <Calender />
                                </View>
                                <View>
                                    {ExpiryDate == null ? null : <Text style={textStyles.bodyB4}>Expiry date</Text>}
                                    {/* <Text style={textStyles.bodyB4}>End date</Text> */}
                                    <Text style={ExpiryDate == null ? textStyles.bodyB3 : [textStyles.headingH8, { color: 'black' }]}>{ExpiryDate == null ? 'Expiry date' : ExpiryDate.dateString}</Text>
                                </View>
                            </TouchableOpacity>
                        </View>
                        {showCalender ? (
                            <View style={styles.calender}>
                                <Calendar
                                    style={{ borderRadius: 8, elevation: 4 }}
                                    onDayPress={handleChangeDate}
                                    markedDates={{
                                        [ModalType === 'Deposit date'
                                            ? DepositDate?.dateString || 'defaultDepositDate'
                                            : ModalType === 'Revalidation date'
                                                ? RevalidationDate?.dateString || 'defaultRevalidationDate'
                                                : ExpiryDate?.dateString || 'defaultExpiryDate']: {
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
                        <View style={{ gap: -5 }}>
                            <View style={styles.radioButton}>
                                <RadioButton
                                    value='Pledge'
                                    status={checked === 'exchangeCommodity' ? 'checked' : 'unchecked'}
                                    onPress={() => setChecked('exchangeCommodity')}
                                />
                                <Text style={styles.radioButtonText}>Exchange commodity</Text>
                            </View>
                            <View style={styles.radioButton}>
                                <RadioButton
                                    value='Pledge'
                                    status={checked === 'non-exchangeCommodity' ? 'checked' : 'unchecked'}
                                    onPress={() => setChecked('non-exchangeCommodity')}
                                />
                                <Text style={styles.radioButtonText}>Non-exchange commodity</Text>
                            </View>
                        </View>
                        <CustomButton
                            text="Save deposit"
                            txtcolor="#FFFFFF"
                            bgcolor="#0C447D"
                            borderColor="#0C447D"
                            role="iButton"
                            onPress={() => hendleSubmit()}
                            disabled={!allFieldsFilled}
                        />
                    </View>
                </ScrollView>
            </View>
        </Layout>
    )
}

export default NewDeposit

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
        shadowOffset: { width: 5, height: 2 },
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
        shadowOffset: { width: 5, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
    },
    radioButton: {
        flexDirection: "row",
        alignItems: "center",
    },
    radioButtonText: {
        ...textStyles.bodyB3,
        color: '#1C1C1C',
    },
})