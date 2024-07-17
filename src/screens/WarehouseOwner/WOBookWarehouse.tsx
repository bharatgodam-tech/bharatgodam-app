import { Image, Modal, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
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
import Dissmiss from '../../assets/Dissmiss'
import { NativeStackScreenProps } from 'react-native-screens/lib/typescript/native-stack/types'
import { RootStackParamList } from '../../types/navigationTypes'
import Toast from 'react-native-toast-message'
import { Booking } from '../../service/api'
import { Warehouse } from '../../types/entities'
import { NavigationData } from '../warehouseFarmer/SearchWarehouse'

interface DateObject {
    dateString: string;
    day: number;
    month: number;
    timestamp: number;
    year: number;
}

type DetailsScreenProps = NativeStackScreenProps<
    RootStackParamList,
    'WOBookWarehouse'
>;

const WOBookWarehouse: React.FC<DetailsScreenProps>  = ({navigation,route}) => {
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
    const [SelectedUnit, setSelectedUnit] = useState<string>('');
    const [SelectedBagsize, setSelectedBagsize] = useState<string>('');
    const [weight, setweight] = useState<string>("");
    const [startDate, setStartDate] = useState<DateObject | null>(null);
    const [endDate, setEndDate] = useState<DateObject | null>(null);
    const [isVisible, setIsVisible] = useState<boolean | undefined>(false);

    const [menu, setMenu] = useState<boolean>(false);
    const [notification, setNotification] = useState<boolean>(false);
    const handleMenu = () => {
        setMenu(!menu);
    };
    const handleNotification = () => {
        setNotification(!notification);
    };
    
    const GetNoOfBags = (bagsize:string,weight:string)=>{
        const Bag = parseInt(bagsize);
        const Weight = parseInt(weight);
        const Bags = Weight/Bag
    
        if(SelectedUnit=='MT'){
          return (Bags*1000).toString();
        }else{
          return (Bags*100).toString();
        }
    }
    const Bookingdata= {
        SelectedBagsize,
        SelectedCommodity,
        SelectedUnit,
        endDate,
        startDate,
        weight: weight || "", // Ensure weight is not null
        numberOfBags:parseInt(GetNoOfBags(SelectedBagsize,weight))
      };

    function convertDateStringToFormattedString(dateString: string): string {
        const [year, month, day] = dateString.split('-');
        const formattedDateString = `${year}${month}${day}`;
        return formattedDateString;
    }

    function convertBagSize(bagSize: string): string {
        const result = bagSize.match(/^(\d+)\s*kg\s*bag$/i);
        return result ? `${result[1]} kg` : bagSize;
    }

    function calculateCostPerBagPerDay(warehouse: Warehouse , bookingdata: NavigationData): number | null {
        const selectedCommodity = warehouse.Commodity.find(commodity => commodity.name === bookingdata.SelectedCommodity);
        if (!selectedCommodity) {
          console.error('Commodity not found in the warehouse');
          return null;
        }
      
        const bagWeight = parseFloat(bookingdata.SelectedBagsize);
        const pricePerDay = selectedCommodity.price_perday.find(price => parseFloat(price.weight) === bagWeight);
        if (!pricePerDay) {
          console.error('Price per day not found for the selected bag size');
          return null;
        }
      
        return pricePerDay.price;
      }

      function calculateDaysBetweenDates(startDate: string|undefined, endDate: string|undefined): number {
        // Parse the start and end dates into Date objects
        const start = new Date(startDate||"");
        const end = new Date(endDate||"");
      
        // Calculate the difference in time (milliseconds)
        const differenceInTime = end.getTime() - start.getTime();
      
        // Convert the time difference from milliseconds to days
        const differenceInDays = differenceInTime / (1000 * 3600 * 24);
      
        // Return the absolute value of the difference in days to avoid negative results
        return Math.abs(differenceInDays);
      }

      const {warehouse} = route.params
      //console.log(warehouse?.Commodity[0].price_perday);
      

      

    const handleBooking = async () => {
        const  totalDays = calculateDaysBetweenDates(Bookingdata?.startDate?.dateString,Bookingdata?.endDate?.dateString);
      const totalCost = calculateCostPerBagPerDay(warehouse,Bookingdata)*totalDays*Bookingdata?.numberOfBags;
        try {
            const booking = await Booking.create_booking(warehouse._id||'', {

                fromDate: convertDateStringToFormattedString(Bookingdata.startDate?.dateString || '20240720'),
                toDate: convertDateStringToFormattedString(Bookingdata.endDate?.dateString || "20240820"),
                commodity: Bookingdata.SelectedCommodity || '',
                weight: Bookingdata.weight || '',
                unit: Bookingdata.SelectedUnit || '',
                noOfBags: Bookingdata.numberOfBags?.toLocaleString() || '',
                bagSize: `${BagSize} kg`,
                total_price: totalCost,
                requestcapacity:Bookingdata.weight || ''
            })
            console.log(booking, 100);
            // Toast.show({
            //     type: 'success',
            //     text1: 'Success',
            //     text2: 'Warehouse Booked Successfully',
            // })
            setIsVisible(true);
            //navigation.goBack();
        } catch (error) {
            console.log("Error in booking : ", error);
            Toast.show({
                type: 'error',
                text1: 'Error',
                text2: 'An Error occured',
            })
        }

    };
    //const navigation = useNavigation<NavigationProp<Record<string, object>>>();
    
    const explore = [
        { id: 1, color: '#C8FFF5' },
        { id: 2, color: '#FFE4F2' },
        { id: 3, color: '#C8FFF5' },
    ];

    

    console.log("sele :",selected_commodity);
    
    const Unit = [{ unit: 'MT' }, { unit: 'QT' }];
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
    const today = new Date().toISOString().split('T')[0];
    const selected_commodity = warehouse?.Commodity?.find((item) => {
        return item.name === SelectedCommodity;
    });
    return (
        <View style={{ backgroundColor: '#FFFFFF', flex: 1 }}>
            <HeaderComponent title={'Book warehouse'} />
            <View style={{ alignItems: 'center', justifyContent: 'space-between' }}>
                <View ><Text style={[textStyles.headingH6_5, { color: 'black' }]}>{warehouse?.warehouse_name}</Text></View>
                <View style={{ flexDirection: 'row', alignItems: 'center' }} ><View style={{ padding: 5 }}><Location /></View><View style={{ flexDirection: 'column' }}><Text style={[textStyles.bodyB3, { width: 'auto', color: 'black' }]}>{`${warehouse?.city} ${warehouse?.State}`}</Text></View></View>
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
                                 minDate={today}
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

                                theme={{
                                    todayTextColor: '#00adf5',
                                    arrowColor: 'blue',
                                    disabledArrowColor: '#d9e1e8',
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
                            {warehouse&&warehouse?.Commodity.map((item, index) => (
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
                                    <Text style={{ fontWeight: 'bold', paddingLeft: 20 ,color:"black"}}>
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
                            <CustomInputText PlaceHolder="Weight" onTextChange={setweight}/>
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
                                    <Text style={{ fontWeight: 'bold', paddingLeft: 20,color:"black" }}>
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
                            <CustomInputText PlaceHolder="No. of bags" txt={weight&&SelectedUnit&&SelectedBagsize?GetNoOfBags(SelectedBagsize,weight):''}/>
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
                            {selected_commodity&&selected_commodity.price_perday.map((item, index) => (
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

                                        
                                        setSelectedBagsize(item.weight);
                                        setIsClickedBagsize(!isClickedBagsize);
                                    }}>
                                    <Text style={{ fontWeight: 'bold', paddingLeft: 20,color:"black" }}>
                                        {item.weight} kg bag
                                    </Text>
                                </TouchableOpacity>
                            ))}
                        </ScrollView>
                    ) : (
                        <></>
                    )}
                </View>
                <View style={{  marginTop: 16, paddingHorizontal: 20 }}>
                    <CustomButton
                        role="iButton"
                        text="Book warehouse"
                        txtcolor="#FFFFFF"
                        bgcolor="#0C447D"
                        borderColor="#0C447D"
                        onPress={ handleBooking}
                    />
                </View>
            </View>
            <Modal
                animationType="fade"
                transparent={true}
                visible={isVisible}
                onRequestClose={() => setIsVisible(false)}
            >
                <View style={styles.modalOverlay} />
                <View style={styles.modalContainer}>
                    <TouchableOpacity onPress={() => { setIsVisible(false); navigation.goBack() }} style={styles.DissmissBotton}>
                        <Dissmiss />
                    </TouchableOpacity>
                    <View style={styles.optionPosition}>
                        <View style={styles.modalTitle}>
                            <Image source={{ uri: 'https://s3-alpha-sig.figma.com/img/2b5a/6ebc/ec5d468f10fc2763d7215a75198580d5?Expires=1717372800&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=eUyxn-bfMbP~HO7uPX9h9oSINlRayqIQXf2728q0E3NaV3DqYJPNjlTTur4-6Qn8ZzjZY875w~lygihh0Wq~p6LYsNlP5GJVJSmPi3xDgU6DEjSt9otHmOFO57ICNs5mA7z0mFOKDjit6x0aTkk3QzJhHtTSw7xwEwVWDUnh~V-jdiQ2EVmPEUHa6n-WAv5S~94atUCPZicfvJg6h~QZOh8Pm6LAE5ruPMYD-9SInW9vJwwBk5plqYFcbel8jjjTvmLlILpOwvicW0cRalceulFxzwXkQSqYrue0mzkDm~DoJes9g8pGr000bPXC3FzTkFgTbT-Yu6uJb4~CAJo3cw__' }} style={{ width: 56, height: 56 }} />
                            <Text style={[textStyles.headingH7, styles.modalText]}>The warehouse booking has been confirmed</Text>
                        </View>
                    </View>
                </View>
            </Modal>
        </View>
    )
}

export default WOBookWarehouse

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
        // height: 443,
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
    modalOverlay: {
        backgroundColor: '#5E5E5EB2',
        width: '100%',
        height: '100%',
    },
    modalContainer: {
        width: 330,
        height: 222,
        top: 257,
        left: 16,
        borderRadius: 16,
        backgroundColor: '#FFFFFF',
        position: 'absolute',
    },
    DissmissBotton: {
        position: 'absolute',
        width: 24,
        height: 24,
        justifyContent: 'center',
        alignItems: 'center',
        right: 22,
        top: 24,
    },
    optionPosition: {
        top: 70,
        marginHorizontal: '10%',
        alignItems: 'center',
        justifyContent: 'center',
    },
    modalTitle: {
        top: 36,
        position: 'absolute',
        width: 285,
        height: 38,
        justifyContent: 'center',
        alignItems: 'center',
        gap: 32,
    },
    modalText: {
        color: '#1C1C1C',
        textAlign: 'center',
    },
})