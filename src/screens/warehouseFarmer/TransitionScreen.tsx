import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View, SafeAreaView, Dimensions, Platform } from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import { NativeStackScreenProps } from 'react-native-screens/lib/typescript/native-stack/types';
import Commodity from '../../assets/Commodity';
import BookingDetails from '../../components/BookingDetails';
import HeaderComponent from '../../components/Header';
import textStyles from '../../components/textStyles';
import OrderTracking from '../../components/Transition';
import { Booking } from '../../service/api';
import { FarmerBooking } from '../../types/entities';
import { RootStackParamList } from '../../types/navigationTypes';
import { useTranslation } from 'react-i18next';
import { useNavigation } from '@react-navigation/native';

type TransitionScreenProps = NativeStackScreenProps<
  RootStackParamList,
  'Transition history'
>;

const TransitionScreen: React.FC<TransitionScreenProps> = () => {
  const {t} = useTranslation();

  const [SelectedBooking, setSelectedBooking] = useState<FarmerBooking>();
  const [isClickedBooking, setIsClickedBooking] = useState<boolean | undefined>(false);
  const [bookings, setBookings] = useState<FarmerBooking[] | []>([]);
  const navigation = useNavigation()
  const fetchBookings = async () => {
    try {
      const response = await Booking.get_all_bookings_farmer();
      console.log("bookings response:", response);
      
      // Handle paginated response format
      let bookingsData: FarmerBooking[] = [];
      if (response && response.data) {
        bookingsData = response.data;
      } else if (Array.isArray(response)) {
        // Fallback for backward compatibility
        bookingsData = response;
      } else {
        console.error('Unexpected response format:', response);
        bookingsData = [];
      }

      // Sort by latest (newest fromDate first)
      bookingsData = bookingsData.sort((a, b) => new Date(b.fromDate) - new Date(a.fromDate));

      setBookings(bookingsData);
    } catch (error) {
      console.error('Error fetching bookings:', error);
      setBookings([]);
    }
  };

  useEffect(() => {
    fetchBookings();
    console.log(bookings);
  }, []);

  const handleBack = () => {
    navigation.navigate('Dashboard')
  }
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#ffffff' }}>
      <HeaderComponent title={t("Transition History")} onPressBack={handleBack} />
      <TouchableOpacity
        style={{
          borderWidth: 0.5,
          alignSelf: 'center',
          width: '90%',
          borderRadius: 8,
          height: 60,
          flexDirection: 'row',
          alignItems: 'center',
          backgroundColor: 'white',
        }}
        onPress={() => {
          setIsClickedBooking(!isClickedBooking);
        }}
      >
        <View
          style={{
            justifyContent: 'center',
            alignSelf: 'center',
            marginLeft: 14,
          backgroundColor: 'white',
            marginRight: 9.5,
          }}>
          <Commodity />
        </View>
        <View style={{ width: '90%', }}>
          {SelectedBooking === undefined ? null : (
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <Text style={textStyles.bodyB4}>{t('Booking ID')}</Text>
              {/* <AntDesign name="down" size={20} style={{ position: 'absolute', right: 15, top: 10 }} /> */}
            </View>
          )}
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Text
              style={
                SelectedBooking === undefined
                  ? textStyles.bodyB3
                  : [textStyles.headingH8, { color: 'black' }]
              }>
              {SelectedBooking === undefined ? t('Bookings') : SelectedBooking.bookingId}
            </Text>
            {/* <AntDesign name="down" size={20} style={{ position: 'absolute', right: 15 }} /> */}
          </View>
        </View>
      </TouchableOpacity>
      <View style={{position: 'relative',  zIndex: 100}}>
      {isClickedBooking ? (
        <ScrollView
          showsVerticalScrollIndicator={false}
          style={[
            styles.commodityScrollView,
            { position: 'absolute', top: 0, zIndex: 100 } 
          ]}>
          {bookings.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={{
                width: '90%',
                alignSelf: 'center',
                borderRadius: 8,
                padding: 15,
                justifyContent: 'center',
              }}
              onPress={() => {
                setSelectedBooking(item);
                setIsClickedBooking(false);
              }}>
              <Text style={{ fontWeight: 'bold', paddingLeft: 20, color: "#696969" }}>
                {item.bookingId}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      ) : (
        <></>
      )}
      </View>
      {SelectedBooking && (
        <View style={{ width: '90%', alignSelf: 'center', backgroundColor: 'white' }}>
          <BookingDetails booking={SelectedBooking} />
          <OrderTracking
            isBookingAccepted={SelectedBooking.isAccepted}
            isWeighbridgeData={SelectedBooking.isBookingWeighbridgeAdded}
            isDeposit={SelectedBooking.isBookingDeposited}
            isGrading={SelectedBooking.isBookingGraded}
            isWithdrawal={SelectedBooking.isBookingWithdrawn}
            isCompleted={SelectedBooking.status === 'COMPLETED'}
          />
        </View>
      )}
    </SafeAreaView>
  );
};

export default TransitionScreen;

const styles = StyleSheet.create({
  commodityScrollView: {
    backgroundColor: 'white',
    height: Dimensions.get('screen').height*0.4,
    width: '90%',
    alignSelf: 'center',
    zIndex: 1,
    borderWidth: 0.5,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 5, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    maxHeight: 400
  },
});