import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import HeaderComponent from '../../components/Header'
import textStyles from '../../components/textStyles'
import Location from '../../assets/Location'
import { NavigationProp, useNavigation } from '@react-navigation/native'
import { Calendar } from 'react-native-calendars'
import Bag from '../../assets/Bag'
import Calender from '../../assets/Calender'
import Commodity from '../../assets/Commodity'
import Weight from '../../assets/Weight'
import CustomInputText from '../../components/CustomInputText'
import { black } from 'react-native-paper/lib/typescript/styles/themes/v2/colors'
import CustomButton from '../../components/CustomButton'
import { NativeStackScreenProps } from 'react-native-screens/lib/typescript/native-stack/types'
import { RootStackParamList } from '../../types/navigationTypes'
import { Booking } from '../../service/api'
import { value } from 'react-native-extended-stylesheet'

interface DateObject {
    dateString: string;
    day: number;
    month: number;
    timestamp: number;
    year: number;
}
type SearchScreenProps = NativeStackScreenProps<RootStackParamList, 'BookWarehouse'>
const BookWarehouse:React.FC<SearchScreenProps> = ({navigation,route}) => {
    const {warehouse} = route.params
    const [isClickedCommodity, setIsClickedCommodity] = useState<
        boolean | undefined
    >(false);
    const [isClickedUnit, setIsClickedUnit] = useState<boolean | undefined>(
        false,
    );
    const [isClickedBagsize, setIsClickedBagsize] = useState<boolean | undefined>(
        false,
    );
    const [showCalender, setshowCalender] = useState<boolean>(false);
    const [ModalType, setModalType] = useState<string>('');
    const [SelectedCommodity, setSelectedCommodity] = useState<string>('');
    const [Selectedweight, setSelectedweight] = useState<string>('');
    const [numberOfBags, setnumberOfBags] = useState<string>('');
    const [SelectedUnit, setSelectedUnit] = useState<string>('');
    const [SelectedBagsize, setSelectedBagsize] = useState<string>('');
    const [startDate, setStartDate] = useState<DateObject | null>(null);
    const [endDate, setEndDate] = useState<DateObject | null>(null);
    const [menu, setMenu] = useState<boolean>(false);
    const [notification, setNotification] = useState<boolean>(false);

    const handleMenu = () => {
        setMenu(!menu);
    };
    const handleNotification = () => {
        setNotification(!notification);
    };

    function convertDateStringToFormattedString(dateString: string): string {
        const [year, month, day] = dateString.split('-');
        const formattedDateString = `${year}${month}${day}`;
        return formattedDateString;
    }

    const handleBooking = async() => {
        try {
            const booking = await Booking.create_booking(warehouse._id,{
                
                "fromDate":convertDateStringToFormattedString(startDate?.dateString||'20240720'),
                "toDate":convertDateStringToFormattedString(endDate?.dateString||"20240820"),
                "commodity":SelectedCommodity,
                "weight":Selectedweight,
                "unit":SelectedUnit,
                "noOfBags" : numberOfBags,
                "bagSize":SelectedBagsize
        })
        console.log(booking, 100);
        navigation.goBack();
        } catch (error) {
            console.log("Error in booking : ",error);
            
        }
       
    };
    //const navigation = useNavigation<NavigationProp<Record<string, object>>>();

    const explore = [
        { id: 1, color: '#C8FFF5' },
        { id: 2, color: '#FFE4F2' },
        { id: 3, color: '#C8FFF5' },
    ];
    const Commodities = [
        { commodity: 'Bajra', code: 'BJ1', iso: 'BJF1' },
        { commodity: 'Wheat', code: 'WH1', iso: 'WHF1' },
        { commodity: 'Ajwain', code: 'AJ1', iso: 'AJF1' },
        { commodity: 'Rice', code: 'RC1', iso: 'RCF1' },
        { commodity: 'Jowar', code: 'JW1', iso: 'JWF1' },
        { commodity: 'Bajra', code: 'BJ1', iso: 'BJF1' },
        { commodity: 'Wheat', code: 'WH1', iso: 'WHF1' },
        { commodity: 'Ajwain', code: 'AJ1', iso: 'AJF1' },
        { commodity: 'Rice', code: 'RC1', iso: 'RCF1' },
        { commodity: 'Jowar', code: 'JW1', iso: 'JWF1' },
    ];
    const Unit = [{ unit: 'kg' }];
    const BagSize = [
        { BagSize: '25 kg bag' },
        { BagSize: '50 kg bag' },
        { BagSize: '75 kg bag' },
        { BagSize: '100 kg bag' },
    ];

    const handleChangeDate = (date: DateObject) => {
        setshowCalender(false);
        ModalType === 'START_DATE' ? setStartDate(date) : setEndDate(date);
        setModalType('');
    };

    const handlePressedStartDate = () => {
        setIsClickedUnit(false);
        setIsClickedBagsize(false);
        setIsClickedCommodity(false);
        ModalType == 'END_DATE'
            ? (setModalType('START_DATE'),
                showCalender == false ? setshowCalender(true) : setshowCalender(true))
            : (setshowCalender(!showCalender), setModalType('START_DATE'));
    };
    const handlePressedEndDate = () => {
        setIsClickedUnit(false);
        setIsClickedBagsize(false);
        setIsClickedCommodity(false);
        ModalType == 'START_DATE'
            ? (setModalType('END_DATE'),
                showCalender == false ? setshowCalender(true) : setshowCalender(true))
            : (setshowCalender(!showCalender), setModalType('END_DATE'));
    };


    return (
        <View style={{ backgroundColor: '#FFFFFF', flex: 1 }}>
            <HeaderComponent title={'Book warehouse'} />
            <View style={{ alignItems: 'center', justifyContent: 'space-between' }}>
                <View ><Text style={[textStyles.headingH6_5, { color: 'black' }]}>{warehouse.warehouse_name}</Text></View>
                <View style={{ flexDirection: 'row', alignItems: 'center' }} ><View style={{ padding: 5 }}><Location /></View><View style={{ flexDirection: 'column' }}><Text style={[textStyles.bodyB3, { width: 'auto', color: 'black' }]}>{warehouse.locality_area},{warehouse.State}</Text></View></View>
                <View style={styles.SearchContainer}>
                    <View
                        style={{
                            width: '100%',
                            height: '20%',
                            justifyContent: 'space-between',
                            flexDirection: 'row',
                        }}>
                        <TouchableOpacity
                            onPress={handlePressedStartDate}
                            style={{
                                width: '48%',
                                borderWidth: 0.5,
                                height: '100%',
                                borderRadius: 8,
                                flexDirection: 'row',
                                alignItems: 'center'
                            }}>
                            <View style={{ justifyContent: 'center', marginLeft: 14, marginRight: 7.5 }}>
                                <Calender />
                            </View>
                            <View>
                                {startDate == null ? null : <Text style={textStyles.bodyB4}>Start Date</Text>}
                                <Text style={startDate == null ? textStyles.bodyB3 : [textStyles.headingH8, { color: 'black' }]}>
                                    {startDate == null ? 'Start Date' : startDate.dateString}
                                </Text>
                            </View>
                        </TouchableOpacity>
                        <TouchableOpacity
                            onPress={handlePressedEndDate}
                            style={{
                                width: '48%',
                                borderWidth: 0.5,
                                height: '100%',
                                borderRadius: 8,
                                flexDirection: 'row',
                                alignItems: 'center'
                            }}>
                            <View style={{ justifyContent: 'center', marginLeft: 14, marginRight: 7.5 }}>
                                <Calender />
                            </View>
                            <View>
                                {endDate == null ? null : <Text style={textStyles.bodyB4}>End date</Text>}
                                {/* <Text style={textStyles.bodyB4}>End date</Text> */}
                                <Text style={endDate == null ? textStyles.bodyB3 : [textStyles.headingH8, { color: 'black' }]}>{endDate == null ? 'End date' : endDate.dateString}</Text>
                            </View>
                        </TouchableOpacity>
                    </View>
                    {showCalender ? (
                        <View style={styles.calender}>
                            <Calendar
                                style={{ borderRadius: 8, elevation: 4 }}
                                onDayPress={handleChangeDate}
                                markedDates={{
                                    [ModalType === 'START_DATE'
                                        ? startDate?.dateString || 'defaultStartDate'
                                        : endDate?.dateString || 'defaultEndDate']: {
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
                    <TouchableOpacity
                        style={{
                            borderWidth: 0.5,
                            width: '100%',
                            borderRadius: 8,
                            height: '20%',
                            flexDirection: 'row',
                            alignItems: 'center'
                        }}
                        onPress={() => {
                            setIsClickedCommodity(!isClickedCommodity),
                                setIsClickedUnit(false),
                                setIsClickedBagsize(false);
                        }}>
                        <View style={{ justifyContent: 'center', marginLeft: 14, marginRight: 7.5 }}>
                            <Commodity />
                        </View>
                        <View>
                            {SelectedCommodity == '' ? null : <Text style={textStyles.bodyB4}>Commodity</Text>}
                            <Text style={SelectedCommodity == '' ? textStyles.bodyB3 : [textStyles.headingH8, { color: 'black' }]}>
                                {SelectedCommodity == '' ? 'Commodity' : SelectedCommodity}
                            </Text>
                        </View>
                    </TouchableOpacity>
                    {isClickedCommodity ? (
                        <ScrollView
                            showsVerticalScrollIndicator={false}
                            style={styles.commodityScrollView}>
                            {warehouse.Commodity.map((item, index) => (
                                <TouchableOpacity
                                    key={index}
                                    style={{
                                        width: '100%',
                                        borderRadius: 8,
                                        height: 50,
                                        justifyContent: 'center',
                                    }}
                                    onPress={() => {
                                        setSelectedCommodity(item.name);
                                        setIsClickedCommodity(!isClickedCommodity);
                                    }}>
                                    <Text style={{ fontWeight: 'bold', paddingLeft: 20 }}>
                                        {item.name}
                                    </Text>
                                </TouchableOpacity>
                            ))}
                        </ScrollView>
                    ) : (
                        <></>
                    )}
                    <View
                        style={{
                            width: '100%',
                            height: '20%',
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
                            }}>
                            <View style={{ justifyContent: 'center', marginLeft: 14, }}>
                                <Weight />
                            </View>
                            <CustomInputText PlaceHolder="Weight" onTextChange={(weight)=>{
                                console.log(weight);
                                setSelectedweight(weight)
                                
                            }}/>
                        </View>
                        <TouchableOpacity
                            style={{
                                width: '35%',
                                borderWidth: 0.5,
                                height: '100%',
                                borderRadius: 8,
                                paddingLeft: 12,
                                justifyContent: 'center',
                            }}
                            onPress={() => setIsClickedUnit(!isClickedUnit)}>

                            {SelectedUnit == '' ? null : <Text style={textStyles.bodyB4}>Unit</Text>}
                            <Text style={SelectedUnit == '' ? textStyles.bodyB3 : [textStyles.headingH8, { color: 'black' }]}>{SelectedUnit == '' ? 'Unit' : SelectedUnit}</Text>
                        </TouchableOpacity>
                    </View>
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
                    <View
                        style={{
                            width: '100%',
                            height: '20%',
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
                                alignItems: 'center'
                            }}>
                            <View style={{ justifyContent: 'center', marginLeft: 14, }}>
                                <Bag />
                            </View>
                            <CustomInputText PlaceHolder="No. of bags" onTextChange={(value)=>{
                                setnumberOfBags(value)
                            }}/>
                        </View>
                        <TouchableOpacity
                            style={{
                                width: '35%',
                                borderWidth: 0.5,
                                height: '100%',
                                borderRadius: 8,
                                paddingLeft: 12,
                                justifyContent: 'center',
                            }}
                            onPress={() => setIsClickedBagsize(!isClickedBagsize)}>
                            {SelectedBagsize == '' ? null : <Text style={textStyles.bodyB4}>Bag size</Text>}
                            <Text style={SelectedBagsize == '' ? textStyles.bodyB3 : [textStyles.headingH8, { color: 'black' }]}>
                                {SelectedBagsize == '' ? 'Bag size' : SelectedBagsize}
                            </Text>
                        </TouchableOpacity>
                    </View>
                    {isClickedBagsize ? (
                        <ScrollView
                            showsVerticalScrollIndicator={false}
                            style={styles.BagSizeScrollView}>
                            {BagSize.map((item, index) => (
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
                                        setSelectedBagsize(item.BagSize.split(' ')[0]);
                                        setIsClickedBagsize(!isClickedBagsize);
                                    }}>
                                    <Text style={{ fontWeight: 'bold', paddingLeft: 20 }}>
                                        {item.BagSize}
                                    </Text>
                                </TouchableOpacity>
                            ))}
                        </ScrollView>
                    ) : (
                        <></>
                    )}
                </View>
                <View style={{ width: 328 }}>
                    <Text style={[textStyles.headingH6_5, { marginTop: 24, color: 'black' }]}>Booking payment details</Text>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 16 }}><Text style={[textStyles.bodyB3, { width: 206, color: 'black' }]}>{'30 days (April 21 - May 21) for 10 MT / 400 (25 kg bag)'}</Text><Text style={[textStyles.bodyB2, { color: 'black' }]}>₹ 3660</Text></View>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 14 }}><Text style={[textStyles.bodyB3, { width: 206, color: 'black' }]}>{'Transport charge for 20 km'}</Text><Text style={[textStyles.bodyB2, { color: 'black' }]}>+ ₹ 100</Text></View>
                    <View style={{ borderTopWidth: 1, borderColor: '#E0E1E1', marginVertical: 8 }}></View>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}><Text style={[textStyles.headingH6_5, { width: 206, color: 'black' }]}>{'Total'}</Text><Text style={[textStyles.headingH6_5, { color: 'black' }]}>₹ 3760</Text></View>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 24, marginBottom: 16 }}><Text style={[textStyles.bodyB3, { color: '#545554' }]}>{'Request will be accepted or rejected within 24 hours by the warehouse owner'}</Text></View>
                    <CustomButton
                        role="iButton"
                        text="Submit request"
                        txtcolor="#FFFFFF"
                        bgcolor="#0C447D"
                        borderColor="#0C447D"
                        onPress={handleBooking}
                    />
                </View>
            </View>
        </View>
    )
}

export default BookWarehouse

const styles = StyleSheet.create({
    SearchContainer: {
        marginTop: 24,
        justifyContent: 'space-between',
        alignItems: 'center',
        width: 328,
        height: 260,
        // backgroundColor: 'purple'
    },
    calender: {
        backgroundColor: 'white',
        width: '100%',
        zIndex: 1,
        position: 'absolute',
        top: '23%',
        // left: '5%',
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
        top: '50%',
        // left: '5%',
        height: 443,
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
        top: '75%',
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
    BagSizeScrollView: {
        backgroundColor: 'white',
        width: '35%',
        zIndex: 1,
        position: 'absolute',
        top: '102%',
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
})