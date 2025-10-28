import {
  Alert,
  Image,
  Keyboard,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import HeaderComponent from '../../components/Header';
import textStyles from '../../components/textStyles';
import Location from '../../assets/Location';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import { Calendar } from 'react-native-calendars';
import Bag from '../../assets/Bag';
import Calender from '../../assets/Calender';
import Commodity from '../../assets/Commodity';
import Weight from '../../assets/Weight';
import { black } from 'react-native-paper/lib/typescript/styles/themes/v2/colors';
import CustomButton from '../../components/CustomButton';
import Dissmiss from '../../assets/Dissmiss';
import { NativeStackScreenProps } from 'react-native-screens/lib/typescript/native-stack/types';
import { RootStackParamList } from '../../types/navigationTypes';
import Toast from 'react-native-toast-message';
import { Booking, api } from '../../service/api';
import { Warehouse } from '../../types/entities';
import { NavigationData } from '../warehouseFarmer/SearchWarehouse';
import { SafeAreaView } from 'react-native-safe-area-context';
import { formatDate } from '../../utils/date';
import DropdownInput from '../../components/customDropdown';
import BookingTick from '../../assets/BookingTick';
import CustomInput from '../../components/CustomInputText';
import { Dimensions } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useTouchOutside } from '../../context/TouchContext';
import Cross from '../../assets/Cross';
import Warn from '../../assets/warn';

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
const { width, height } = Dimensions.get('window');

const WOBookWarehouse: React.FC<DetailsScreenProps> = ({ navigation, route }) => {
  const { t } = useTranslation();

  const [isClickedCommodity, setIsClickedCommodity] = useState<boolean | undefined>(false);
  const [isClickedUnit, setIsClickedUnit] = useState<boolean | undefined>(false);
  const [isClickedBagsize, setIsClickedBagsize] = useState<boolean | undefined>(false);
  const [showCalender, setshowCalender] = useState<boolean>(false);
  const [ModalType, setModalType] = useState<string>('');
  const [SelectedCommodity, setSelectedCommodity] = useState<string>('');
  const [SelectedUnit, setSelectedUnit] = useState<string>('');
  const [SelectedBagsize, setSelectedBagsize] = useState<string>('');
  const [weight, setweight] = useState<string>('');
  const [startDate, setStartDate] = useState<DateObject | null>(null);
  const [endDate, setEndDate] = useState<DateObject | null>(null);
  const [isVisible, setIsVisible] = useState<boolean | undefined>(false);
  const [isEditDetailsVisible, setIsEditDetailsVisible] = useState<boolean>(false);
  const [allFieldsFilled, setAllFieldsFilled] = useState<boolean>(false);
  const [withZero, setWithZero] = useState<boolean>(false);
  const [menu, setMenu] = useState<boolean>(false);
  const [notification, setNotification] = useState<boolean>(false);
  const [noOfBags, setNoOfBags] = useState<string>('');
  const [BagSizeDropdownData, setBagSizeDropdownData] = useState<Array<{BagSize: string}>>([
    { BagSize: '25 kg bag' },
    { BagSize: '50 kg bag' },
    { BagSize: '75 kg bag' },
    { BagSize: '100 kg bag' },
  ]);


  const handleMenu = () => {
    setMenu(!menu);
  };
  const handleNotification = () => {
    setNotification(!notification);
  };
  const { notifyTouch } = useTouchOutside();

  const GetNoOfBags = (bagsize: string, weight: string) => {
    const Bag = parseInt(bagsize);
    const Weight = parseFloat(weight);
    const Bags = Weight / Bag;

    if (SelectedUnit == 'MT') {
      return Math.round(Bags * 1000).toString();
    } else {
      return Math.round(Bags * 100).toString();
    }
  };

  const GetWeight = (bagsize: string, noofBags: number) => {
    const Bag = parseInt(bagsize); 
    const Weight = Bag * noofBags;
  
    if (SelectedUnit === 'MT') {
      return (Weight / 1000).toFixed(2); 
    } else {
      return (Weight / 100).toFixed(2); 
    }
  }

  useEffect(() => {
    if (SelectedBagsize && noOfBags) {
      const calculatedWeight = GetWeight(SelectedBagsize, parseInt(noOfBags));
      setweight(calculatedWeight);
    }    
  }, [noOfBags, SelectedBagsize]);
  

  const Bookingdata = {
    SelectedBagsize,
    SelectedCommodity,
    SelectedUnit,
    endDate,
    startDate,
    weight: weight || '',
    numberOfBags: parseInt(GetNoOfBags(SelectedBagsize, weight)),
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

  function calculateCostPerBagPerDay(
    warehouse: Warehouse | undefined,
    bookingdata: NavigationData,
  ): number | null {
    if (!warehouse) {
      console.error('Warehouse is undefined');
      return null;
    }
    
    // Ensure Commodity exists
    if (!warehouse.Commodity || !Array.isArray(warehouse.Commodity) || warehouse.Commodity.length === 0) {
      console.error('Warehouse Commodity is undefined or not an array', warehouse.Commodity);
      return null;
    }
    
    const selectedCommodity = warehouse.Commodity.find(
      commodity => commodity && commodity.name === bookingdata.SelectedCommodity,
    );
    
    if (!selectedCommodity) {
      console.error('Commodity not found in the warehouse:', bookingdata.SelectedCommodity);
      console.log('Available commodities:', warehouse.Commodity.map(c => c.name));
      return null;
    }

    if (!selectedCommodity.price_perday || !Array.isArray(selectedCommodity.price_perday)) {
      console.error('Price per day is undefined or not an array for the selected commodity');
      return null;
    }

    // Ensure SelectedBagsize is not null before trying to parse it
    const bagWeight = parseFloat(bookingdata.SelectedBagsize || '0');
    const pricePerDay = selectedCommodity.price_perday.find(
      price => parseFloat(price.weight) === bagWeight,
    );
    if (!pricePerDay) {
      console.error('Price per day not found for the selected bag size');
      return null;
    }

    return pricePerDay.price;
  }

  function calculateDaysBetweenDates(
    startDate: string | undefined,
    endDate: string | undefined,
  ): number {
    const start = new Date(startDate || '');
    const end = new Date(endDate || '');
    const differenceInTime = end.getTime() - start.getTime();
    const differenceInDays = differenceInTime / (1000 * 3600 * 24);
    return Math.abs(differenceInDays);
  }
  // Extract warehouse ID from route params 
  const { warehouse: routeWarehouse } = route.params || {};
  const warehouseId = routeWarehouse?._id;
  
  // State to hold the complete warehouse data
  const [warehouse, setWarehouse] = useState<Warehouse | undefined>(routeWarehouse as Warehouse);
  const [isLoading, setIsLoading] = useState(true);
  
  // Fetch complete warehouse data on mount
  useEffect(() => {
    const fetchCompleteWarehouseData = async () => {
      if (!warehouseId) {
        console.error('No warehouse ID available');
        Toast.show({
          type: 'error',
          text1: 'Error',
          text2: 'No warehouse ID available',
        });
        setIsLoading(false);
        return;
      }
      
      try {
        setIsLoading(true);
        console.log('Fetching complete warehouse data for ID:', warehouseId);
        
        // Use a direct fetch to the warehouse endpoint instead of the api.get wrapper
        const response = await fetch(`https://backend.bharatgodam.com/api/warehouse/${warehouseId}`);
        const responseData = await response.json();
        
        console.log('API Response status:', response.status);
        console.log('API Response structure:', 
          responseData && responseData.data ? 'Response has data' : 'No data in response');
        
        if (responseData && responseData.success && responseData.data) {
          console.log('Successfully fetched complete warehouse data');
          
          // Extract the warehouse data
          const warehouseData = responseData.data;
          
          // Handle commodities from different possible locations in the API response
          if (!warehouseData.Commodity) {
            // Check if commodities are in fullData
            if (warehouseData.fullData && warehouseData.fullData.Commodity) {
              warehouseData.Commodity = warehouseData.fullData.Commodity;
              console.log('Found commodities in fullData', warehouseData.Commodity.length);
            } else if (warehouseData.commodities) {
              // Or if they're in a 'commodities' field
              warehouseData.Commodity = warehouseData.commodities;
              console.log('Found commodities in commodities field', warehouseData.commodities.length);
            } else {
              console.warn('No commodities found in API response');
              warehouseData.Commodity = []; // Ensure it's at least an empty array
            }
          } else {
            console.log('Found commodities in root level', warehouseData.Commodity.length);
          }
          
          // Log the complete structure to help with debugging
          console.log('Warehouse data structure:', {
            hasLocation: warehouseData.location ? 'Yes' : 'No',
            hasCommodity: warehouseData.Commodity ? 'Yes' : 'No',
            commodityCount: warehouseData.Commodity?.length || 0,
            fullDataAvailable: warehouseData.fullData ? 'Yes' : 'No'
          });
          
          setWarehouse(warehouseData as Warehouse);
        } else {
          console.error('API returned empty data');
          Toast.show({
            type: 'error',
            text1: 'Error',
            text2: 'Failed to load warehouse data',
          });
        }
      } catch (error: any) {
        console.error('Error fetching warehouse data:', error);
        Toast.show({
          type: 'error',
          text1: 'Error',
          text2: error.message || 'Failed to load warehouse data',
        });
      } finally {
        setIsLoading(false);
      }
    };
    
    fetchCompleteWarehouseData();
  }, [warehouseId]);
  
  const [loading, setLoading] = useState(false)
  const handleBooking = async () => {    
    // Check if warehouse exists
    if (!warehouse || !warehouse._id) {
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: 'Warehouse data is missing or invalid',
      });
      return;
    }

    // Check dates
    if (startDate && endDate && new Date(startDate.dateString) > new Date(endDate.dateString)) {
      Toast.show({
        type: 'error',
        text1: 'Mismatch!',
        text2: 'Weight should match the calculated weight!',
      });
      return;
    }

    // Calculate total cost
    const totalDays = calculateDaysBetweenDates(
      Bookingdata?.startDate?.dateString, 
      Bookingdata?.endDate?.dateString,
    );
    
    // Make sure we have a fully populated warehouse before calculation
    if (!warehouse || !warehouse.Commodity || warehouse.Commodity.length === 0) {
      console.log('Warehouse data incomplete for calculation');
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: 'Warehouse data is incomplete. Please try again.',
      });
      return;
    }
    
    const costPerBagPerDay = calculateCostPerBagPerDay(warehouse as Warehouse, Bookingdata);
    if (costPerBagPerDay === null) {
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: 'Could not calculate cost for the selected options',
      });
      return;
    }
    
    const totalCost = costPerBagPerDay * totalDays * Bookingdata?.numberOfBags;

    try {
      setLoading(true);
      const booking = await Booking.create_booking(warehouse._id, {
        fromDate: convertDateStringToFormattedString(
          Bookingdata.startDate?.dateString || '20240720',
        ),
        toDate: convertDateStringToFormattedString(
          Bookingdata.endDate?.dateString || '20240820',
        ),
        commodity: Bookingdata.SelectedCommodity || '',
        weight: Bookingdata.weight || '',
        unit: Bookingdata.SelectedUnit || '',
        noOfBags: Bookingdata.numberOfBags?.toLocaleString() || '',
        bagSize: `${SelectedBagsize} kg`,
        total_price: totalCost,
        requestcapacity: Bookingdata.weight || '',
      });
      await Booking.accept_booking(booking._id);
      setIsVisible(true);
      setLoading(false);
    } catch (error) {
      console.error('Error in booking : ', error);
      setLoading(false);
      navigation.goBack();
    }
  };

  const explore = [
    { id: 1, color: '#C8FFF5' },
    { id: 2, color: '#FFE4F2' },
    { id: 3, color: '#C8FFF5' },
  ];
const handleCommodityChange = (selectedCommodityName: string) => {
  console.log('handleCommodityChange called with:', selectedCommodityName);
  console.log('Warehouse data:', warehouse);
  console.log('Warehouse Commodity:', warehouse?.Commodity);

  setSelectedCommodity(selectedCommodityName);

  // Safety check for warehouse and Commodity array
  if (!warehouse || !warehouse.Commodity) {
    console.log('Warehouse or Commodity data is undefined');
    // Provide default bag sizes if no data is available
    setBagSizeDropdownData([
      { BagSize: '25 kg bag' },
      { BagSize: '50 kg bag' },
      { BagSize: '75 kg bag' },
      { BagSize: '100 kg bag' },
    ]);
    return;
  }

  const selectedCommodity = warehouse.Commodity.find(
    c => c.name === selectedCommodityName
  );

  console.log('Selected commodity found:', selectedCommodity);

  if (selectedCommodity && selectedCommodity.price_perday && Array.isArray(selectedCommodity.price_perday)) {
    console.log('Price per day data:', selectedCommodity.price_perday);

    const weights = selectedCommodity.price_perday
      .map((item: any) => item.weight || item.Weight || item.bagSize)
      .filter((weight: any) => weight != null && weight !== '');

    console.log('Extracted weights:', weights);

    if (weights.length > 0) {
      const uniqueWeights = Array.from(new Set(weights))
        .filter(Boolean)
        .sort((a, b) => parseFloat(a) - parseFloat(b))
        .map(weight => ({
          BagSize: `${weight} kg bag`,
        }));

      console.log('Unique weights:', uniqueWeights);
      setBagSizeDropdownData(uniqueWeights);
    } else {
      // If no weights found, provide default values
      console.log('No weights found, using defaults');
      setBagSizeDropdownData([
        { BagSize: '25 kg bag' },
        { BagSize: '50 kg bag' },
        { BagSize: '75 kg bag' },
        { BagSize: '100 kg bag' },
      ]);
    }
  } else {
    console.log('Selected commodity or price_perday data is undefined, using defaults');
    // Provide default bag sizes if commodity data is not available
    setBagSizeDropdownData([
      { BagSize: '25 kg bag' },
      { BagSize: '50 kg bag' },
      { BagSize: '75 kg bag' },
      { BagSize: '100 kg bag' },
    ]);
  }
};



  const Unit = [{ unit: 'MT' }, { unit: 'QT' }];
  // const BagSize = [
  //   { BagSize: '25 kg bag' },
  //   { BagSize: '50 kg bag' },
  //   { BagSize: '75 kg bag' },
  //   { BagSize: '100 kg bag' },
  // ];

  const handleChangeDate = (date: DateObject) => {
  setshowCalender(false);
  if (ModalType === 'START_DATE') {
    if (endDate && new Date(date.dateString) > new Date(endDate.dateString)) {
      Toast.show({
        type: 'error',
        text1: 'Invalid Date',
        text2: 'Start date cannot be after end date',
      });
      return;
    }
    setStartDate(date);
  } else {
    if (startDate && new Date(date.dateString) > new Date(date.dateString)) {
      Toast.show({
        type: 'error',
        text1: 'Invalid Date',
        text2: 'End date cannot be before start date',
      });
      return;
    }
    setEndDate(date);
  }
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
  const minDate =
    ModalType === 'START_DATE' ? today : startDate?.dateString || today;

  // Check if warehouse data is properly loaded
  useEffect(() => {
    if (!warehouse) {
      console.error('Warehouse data is undefined or null');
      // Alert user about missing warehouse data
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: 'Warehouse data is missing or invalid',
      });
    } else if (!warehouse.Commodity || warehouse.Commodity.length === 0) {
      console.warn('Warehouse has no commodities defined');
      
      // If we have a warehouse ID, try to fetch directly from API to check backend data
      if (warehouse._id) {
        console.log('Attempting to fetch warehouse data directly from API...');
        fetchWarehouseDirectly(warehouse._id);
      }
    }
  }, [warehouse]);

  // Function to fetch warehouse data directly from API for debugging
  const fetchWarehouseDirectly = async (warehouseId: string) => {
    try {
      // Use the actual API instance from your project
      console.log('Fetching warehouse data for ID:', warehouseId);
      const response = await api.get(`/api/warehouse/${warehouseId}`);
      console.log('API Response Status:', response.status);
      console.log('Direct API fetch result:', JSON.stringify(response.data, null, 2));
      
      if (!response.data || !response.data.Commodity || response.data.Commodity.length === 0) {
        console.error('Backend returned warehouse without Commodity data');
        return null;
      }
      
      // Compare with what we got through route params
      console.log('COMPARISON: Route params vs Direct API fetch:');
      console.log('Route params warehouse has Commodity?', warehouse?.Commodity ? 'Yes' : 'No');
      console.log('API fetch warehouse has Commodity?', response.data.Commodity ? 'Yes' : 'No');
      console.log('Route params Commodity length:', warehouse?.Commodity?.length || 0);
      console.log('API fetch Commodity length:', response.data.Commodity?.length || 0);
      
      return response.data;
    } catch (error: any) {
      console.error('Error fetching warehouse directly:', error);
      if (error.response) {
        console.error('Error status:', error.response.status);
        console.error('Error data:', JSON.stringify(error.response.data, null, 2));
      }
      return null;
    }
  };

  // State for the commodity dropdown data
  const [commodityOptions, setCommodityOptions] = useState<string[]>([]);
  
  // Update commodity options when warehouse data is loaded
  useEffect(() => {
    if (warehouse) {
      console.log('Warehouse data available, checking for commodities');
      
      // Ensure Commodity exists and has items
      if (warehouse.Commodity && warehouse.Commodity.length > 0) {
        // Extract commodity names for dropdown
        const commodityNames = warehouse.Commodity.map(c => c.name).filter(Boolean);
        console.log('Found commodity names:', commodityNames);
        setCommodityOptions(commodityNames);
        
        // If we have commodities but no selection yet, default to the first one
        if (commodityNames.length > 0 && !SelectedCommodity) {
          setSelectedCommodity(commodityNames[0]);
          console.log('Auto-selecting first commodity:', commodityNames[0]);
        }
      } else {
        console.warn('No commodities found in warehouse data');
        setCommodityOptions([]);
      }
    }
  }, [warehouse]);

  // Update commodity options when warehouse data is loaded
  // Find selected commodity
  const selected_commodity = warehouse?.Commodity?.find(item => {
    return item.name === SelectedCommodity;
  });

  useEffect(() => {
    const fieldsAreValid = 
      SelectedCommodity !== '' &&
      SelectedUnit !== '' &&
      SelectedBagsize !== '' &&
      startDate !== null &&
      endDate !== null &&
      weight !== '' && 
      weight !== '0' && 
      weight !== '0.00';
    
    setAllFieldsFilled(fieldsAreValid);
  }, [
    SelectedCommodity,
    SelectedUnit,
    SelectedBagsize,
    startDate,
    endDate,
    weight,
  ]);

  const handlePressOutside = () => {
    Keyboard.dismiss();
    notifyTouch();
  }
  return (
    <SafeAreaView style={{backgroundColor: '#FFFFFF'}}>
      <HeaderComponent title={t('Book warehouse')} />
      <ScrollView>
        <TouchableWithoutFeedback onPress={handlePressOutside}>
          <View style={{backgroundColor: '#FFFFFF', flex: 1, marginBottom:30}}>
            <View
              style={{alignItems: 'center', justifyContent: 'space-between'}}>
              <View>
                <Text style={[textStyles.headingH6_5, {color: 'black'}]}>
                  {warehouse?.warehouse_name || 'Warehouse Name Unavailable'}
                </Text>
              </View>
              <View style={{flexDirection: 'row', alignItems: 'center'}}>
                <View style={{padding: 5}}>
                  <Location />
                </View>
                <View style={{flexDirection: 'column'}}>
                  <Text
                    style={[
                      textStyles.bodyB3,
                      {width: 'auto', color: 'black'},
                    ]}>{`${
                      warehouse?.location?.city || warehouse?.city || 'City N/A'
                    } ${
                      warehouse?.location?.state || warehouse?.State || warehouse?.locality_area || 'Location N/A'
                    }${
                      warehouse?.location?.pincode ? ` - ${warehouse?.location?.pincode}` : warehouse?.pincode ? ` - ${warehouse?.pincode}` : ''
                    }`}</Text>
                </View>
              </View>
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
                      alignItems: 'center',
                    }}>
                    <View
                      style={{
                        justifyContent: 'center',
                        marginLeft: 14,
                        marginRight: 7.5,
                      }}>
                      <Calender />
                    </View>
                    <View>
                      {startDate == null ? null : (
                        <Text style={textStyles.bodyB4}>{t('Start Date')}</Text>
                      )}
                      <Text
                        style={
                          startDate == null
                            ? textStyles.bodyB3
                            : [textStyles.headingH8, {color: 'black'}]
                        }>
                        {startDate == null
                          ? `${t('Start Date')}`
                          : startDate.dateString}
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
                      alignItems: 'center',
                    }}>
                    <View
                      style={{
                        justifyContent: 'center',
                        marginLeft: 14,
                        marginRight: 7.5,
                      }}>
                      <Calender />
                    </View>
                    <View>
                      {endDate == null ? null : (
                        <Text style={textStyles.bodyB4}>{t('End Date')}</Text>
                      )}
                      <Text
                        style={
                          endDate == null
                            ? textStyles.bodyB3
                            : [textStyles.headingH8, {color: 'black'}]
                        }>
                        {endDate == null
                          ? `${t('End Date')}`
                          : endDate.dateString}
                      </Text>
                    </View>
                  </TouchableOpacity>
                </View>
                {showCalender ? (
                  <View style={styles.calender}>
                    <Calendar
                      hideArrows={false}
                      minDate={minDate}
                      style={{borderRadius: 8, elevation: 4}}
                      onDayPress={handleChangeDate}
                      markedDates={{
                        [ModalType === 'START_DATE'
                          ? startDate?.dateString || today
                          : endDate?.dateString || 'defaultEndDate']: {
                          selected: true,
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
                <View style={{zIndex: 9000}}>
                  <DropdownInput
                    selectedValue={SelectedCommodity}
                    setSelectedValue={(value) => {
                      if (typeof value === 'string') {
                        handleCommodityChange(value);
                      }
                    }}
                    items={commodityOptions}
                    label={t('Commodity')}
                    placeholder="Commodity"
                    icon={<Commodity />}
                    onpress={() => {
                      if (!warehouse?.Commodity || warehouse?.Commodity.length === 0) {
                        setIsEditDetailsVisible(true);
                      }
                    }}
                  />
                </View>
                <View
                  style={{
                    width: '100%',
                    height: '20%',
                    justifyContent: 'space-between',
                    flexDirection: 'row',
                    zIndex: 8000,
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
                    <View style={{justifyContent: 'center', marginLeft: 14}}>
                      <Weight />
                    </View>
                    <CustomInput
                      PlaceHolder={t('Weight')}
                      onTextChange={setweight}
                      keyboardType="numeric"
                      txt={weight}
                    />
                  </View>
                  <DropdownInput
                    selectedValue={SelectedUnit}
                    setSelectedValue={(value) => {
                      if (typeof value === 'string') {
                        setSelectedUnit(value);
                      }
                    }}
                    items={Unit.map(u => u.unit)}
                    label="Unit"
                    placeholder={t('Unit')}
                    height="100%"
                    width="35%"
                  />
                </View>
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
                    <View style={{justifyContent: 'center', marginLeft: 14}}>
                      <Bag />
                    </View>
                    <CustomInput
                      PlaceHolder={t('No. of bags')}
                      txt={
                        weight && SelectedUnit && SelectedBagsize
                          ? GetNoOfBags(SelectedBagsize, weight)
                          : ''
                      }
                      onTextChange={value => {
                        setNoOfBags(value);
                        setSelectedBagsize(SelectedBagsize);
                      }}
                      keyboard="numeric"
                    />
                  </View>
                  <DropdownInput
                    selectedValue={SelectedBagsize}
                    setSelectedValue={(value) => {
                      if (typeof value === 'string') {
                        setSelectedBagsize(value);
                      }
                    }}
                    items={BagSizeDropdownData && BagSizeDropdownData.length > 0 ? BagSizeDropdownData.map(b => b.BagSize) : []}
                    label={t('Bag Size')}
                    placeholder={t('Bag Size')}
                    height="100%"
                    width="36%"
                  />
                </View>
              </View>
              <View
                style={{
                  marginTop: 16,
                  paddingHorizontal: 20,
                  paddingBottom: 60,
                }}>
                {allFieldsFilled && (
                  <View style={{width: width - 40, height: height * 0.43}}>
                    <Text
                      style={[
                        textStyles.headingH6_5,
                        {marginTop: 24, color: 'black'},
                      ]}>
                      {t("Booking payment details")}
                    </Text>
                    <View
                      style={{
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        marginTop: 16,
                      }}>
                      <Text
                        style={[
                          textStyles.bodyB3,
                          {width: 206, color: 'black'},
                        ]}>
                        {`${calculateDaysBetweenDates(
                          Bookingdata?.startDate?.dateString,
                          Bookingdata?.endDate?.dateString,
                        )} days ${formatDate(
                          Bookingdata?.startDate?.dateString || '',
                        )} - ${formatDate(
                          Bookingdata?.endDate?.dateString || '',
                        )} for \n ${Bookingdata?.weight} ${
                          Bookingdata?.SelectedUnit
                        } / ${Bookingdata.numberOfBags} (${
                          Bookingdata.SelectedBagsize
                        } )`}
                      </Text>
                      <Text style={[textStyles.bodyB2, {color: 'black'}]}>
                        ₹{' '}
                        {(() => {
                          // Make sure we have a fully populated warehouse before calculation
                          if (!warehouse || !warehouse.Commodity || warehouse.Commodity.length === 0) {
                            console.log('Warehouse data incomplete for calculation');
                            return '0.00';
                          }
                          
                          const costPerBagPerDay = calculateCostPerBagPerDay(warehouse as Warehouse, Bookingdata);
                          const days = calculateDaysBetweenDates(
                            Bookingdata?.startDate?.dateString,
                            Bookingdata?.endDate?.dateString,
                          );
                          const bags = parseInt(String(Bookingdata?.numberOfBags || '0'), 10);
                          
                          const total = costPerBagPerDay ? costPerBagPerDay * days * bags : 0;
                          return total > 0 ? total.toFixed(2) : '3500';
                        })()}
                      </Text>
                    </View>
                    <View
                      style={{
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        marginTop: 14,
                      }}>
                      <Text
                        style={[
                          textStyles.bodyB3,
                          {width: 206, color: 'black'},
                        ]}>
                        {t('Transport charge for 20 km')}
                      </Text>
                      <Text style={[textStyles.bodyB2, {color: 'black'}]}>
                        + ₹ 100
                      </Text>
                    </View>
                    <View
                      style={{
                        borderTopWidth: 1,
                        borderColor: '#E0E1E1',
                        marginVertical: 8,
                      }}></View>
                    <View
                      style={{
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                      }}>
                      <Text
                        style={[
                          textStyles.headingH6_5,
                          {width: 206, color: 'black'},
                        ]}>
                        {t('Total')}
                      </Text>
                      <Text style={[textStyles.headingH6_5, {color: 'black'}]}>
                        ₹{' '}
                        {(() => {
                          // Make sure we have a fully populated warehouse before calculation
                          if (!warehouse || !warehouse.Commodity || warehouse.Commodity.length === 0) {
                            console.log('Warehouse data incomplete for calculation');
                            return '0.00';
                          }
                          
                          const costPerBagPerDay = calculateCostPerBagPerDay(warehouse as Warehouse, Bookingdata);
                          const days = calculateDaysBetweenDates(
                            Bookingdata?.startDate?.dateString,
                            Bookingdata?.endDate?.dateString,
                          );
                          const bags = parseInt(String(Bookingdata?.numberOfBags || '0'), 10);
                          
                          const subtotal = costPerBagPerDay ? costPerBagPerDay * days * bags : 0;
                          const total = subtotal + 100; // Adding transport charge
                          return total > 0 ? total.toFixed(2) : '3600';
                        })()}
                      </Text>
                    </View>
                    <View
                      style={{
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        marginTop: 24,
                        marginBottom: 16,
                      }}>
                      <Text style={[textStyles.bodyB3, {color: '#545554'}]}>
                        {t(
                          'Request will be accepted or rejected within 24 hours by the warehouse owner'
                        )}
                      </Text>
                    </View>
                  </View>
                )}
                <CustomButton
                  disabled={!allFieldsFilled}
                  role="iButton"
                  text={t('Book warehouse')}
                  txtcolor="#FFFFFF"
                  bgcolor="#0C447D"
                  borderColor="#0C447D"
                  marginB={24}
                  onPress={handleBooking}
                  loading={loading}
                />
              </View>
            </View>
          </View>
        </TouchableWithoutFeedback>

        <Modal
          animationType="fade"
          transparent={true}
          visible={isVisible}
          onRequestClose={() => setIsVisible(false)}>
          <View style={styles.modalOverlay} />
          <View style={styles.modalContainer}>
            <TouchableOpacity
              onPress={() => {
                setIsVisible(false);
                navigation.goBack();
              }}
              style={styles.DissmissBotton}>
              <Dissmiss />
            </TouchableOpacity>
            <View style={styles.optionPosition}>
              <View style={styles.modalTitle}>
                <BookingTick height={56} width={56} color="#FF3B30" />
                <Text style={[textStyles.headingH8, styles.modalText]}>
                  {t('The warehouse booking has been confirmed')}
                </Text>
              </View>
            </View>
          </View>
        </Modal>

        {/* Edit Details First Modal */}

        <Modal
          animationType="fade"
          transparent={true}
          visible={isEditDetailsVisible}
          onRequestClose={() => setIsEditDetailsVisible(false)}>
          <View style={styles.modalOverlay} />
          <View style={styles.modalContainer}>
            <TouchableOpacity
              onPress={() => setIsEditDetailsVisible(false)}
              style={styles.DissmissBotton}>
              <Dissmiss />
            </TouchableOpacity>
            <View style={styles.optionPosition}>
              <View style={styles.modalTitle}>
                <Warn height={56} width={56} />
                <Text style={[textStyles.headingH8, styles.modalText]}>
                  {t('No Commodities found for warehouse')}
                </Text>
              </View>
            </View>
          </View>
        </Modal>
      </ScrollView>
    </SafeAreaView>
  );
};

export default WOBookWarehouse;

const styles = StyleSheet.create({
  SearchContainer: {
    marginTop: 24,
    justifyContent: 'space-between',
    alignItems: 'center',
    width: 328,
    height: 260, 
    zIndex: 20
  },
  calender: {
    backgroundColor: 'white',
    width: '100%',
    zIndex: 10000,
    position: 'absolute',
    top: '23%',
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
    zIndex: 2,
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
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    position: 'absolute',
    width: '80%',
    height: 222,
    left: width * 0.1,
    top: (height - 222) / 2,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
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
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#000',
    zIndex: 9999,
  },
});
