import { SafeAreaView, StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import HeaderComponent from '../../components/Header'
import { authApi, Booking, SendMlmessage } from '../../service/api';
import { FarmerBooking } from '../../types/entities';
import { convertDate } from '../../utils/date';
import Layout from '../../layouts/layout';
import DropdownInput from '../../components/customDropdown';
import CustomInputText from '../../components/CustomInputText';
import CustomButton from '../../components/CustomButton';
import Toast from 'react-native-toast-message';
import { AxiosError } from 'axios';
import { useNavigation } from '@react-navigation/native';

const weight_verification = () => {
    const navigation = useNavigation();
    const [booking, setBooking] = useState<string[]>([]);
    const [selectedBooking, setselectedBooking] = useState("");
    const [StaticData, setStaticData] = useState<FarmerBooking[]>([]);
    const [bookingDetails, setBookingDetails] = useState<string[]>([]);
    const [isClickedCommodity, setIsClickedCommodity] = useState<
        boolean | undefined
    >(false);

    const [lot, setLot] = useState("");

    useEffect(() => {
        const getData = async () => {

            let temp = await Booking.get_all_bookings_farmer();
            temp = temp.filter(item => item.isAccepted);
            temp = temp.filter(item => !item.isBookingDeposited)
            temp = temp.filter(item => item.bookingId)
            console.log(temp[0], 103)
            setBooking(temp.map(item => item.bookingId));
            setStaticData(temp);
        };
        getData();
    }, []);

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

    const handleSelected = async (item: string) => {
        console.log('Triggerered');

        setselectedBooking(item);
        const temp = StaticData[booking.indexOf(item)];
        console.log(temp, 990)
        const user_id = temp.user;
        const userDetails = await authApi.getUser(user_id);
        setBookingDetails([
            userDetails.firstName,
            userDetails.email,
            temp.warehouse.warehouse_name,
            temp.Commodity[0].name,
            convertDate(temp.fromDate),
            convertDate(temp.toDate),
            temp.totalWeight + 'MT',
            temp.totalWeight + 'MT',
            temp.noOfBags,
            temp.bagSize,
        ]);
        console.log(1)
        setIsClickedCommodity(!isClickedCommodity);
    };

    const renderText = (item: string, index: number) => {
        return (
            <View style={styles.requestTextContainer}>
                <Text style={styles.desc}>{item}</Text>
                <Text style={styles.value}>{bookingDetails[index]}</Text>
            </View>
        );
    };

    const handleSendmessage = async () => {
        try {
            const res = await SendMlmessage(selectedBooking);
            Toast.show({
                text1: 'Message sent successfully',
                type: 'success',

            })
            navigation.goBack();
        } catch (error) {
            if (error instanceof AxiosError) {
                Toast.show({
                    type: 'error',
                    text1: 'Error',
                    text2: error?.response?.data.message,
                })
            } else {
                Toast.show({
                    type: 'error',
                    text1: 'An error occurred',
                })
            }
        }

    }


    return (
        <SafeAreaView style={{ flex: 1 }}>
            <HeaderComponent title='Weight verification' />
            <View style={{flex: 1, alignItems: 'center'}}>
                <View style={{
                    width: '90%',
                    justifyContent: 'center',
                    alignItems: 'center',
                    zIndex: 1,
                    // marginLeft:15
                }}>
                     <DropdownInput label='BookingId' placeholder='BookingID' items={booking} selectedValue={selectedBooking} setSelectedValue={handleSelected} />
                </View>
            <View style={styles.content}>
                {bookingDetails.length > 0 && (
                    <View style={styles.requestContainer}>
                        {heading.map((item, index) => renderText(item, index))}
                    </View>
                )}
                <View
                    style={{
                        // marginHorizontal: '5%',
                        marginVertical: '2%',
                        borderWidth: 1,
                        borderRadius: 7,
                    }}>
                    <CustomInputText
                        placeholder='Lot number'
                        onTextChange={setLot}
                    />
                </View>
            </View>
            </View>


            <View style={{ marginLeft: 15, margin: '3%' }}>
                <CustomButton
                    role="iButton"
                    disabled={selectedBooking === ''}
                    text="Verify and send message"
                    txtcolor="#FFFFFF"
                    bgcolor="#0C447D"
                    borderColor="#0C447D"
                    onPress={handleSendmessage}
                />
            </View>
           

        </SafeAreaView>
    )
}

export default weight_verification

const styles = StyleSheet.create({
    requestContainer: {
        width: '100%',
        height: '60%',
        alignSelf: 'center',
        borderColor: '#C1C4C2',
        borderWidth: 1,
        borderRadius: 8,
        paddingLeft: '5%',
        paddingVertical: '5%',
        // marginTop: 24,
    },
    inputContainer: {
        borderWidth: 1,
        borderRadius: 7,
        marginHorizontal: 2,
        marginVertical: 12,
    },
    content:{
        paddingHorizontal: 16, 
        marginTop: 16,
        paddingRight: 24
    },
    requestTextContainer: {
        height: 24,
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
})