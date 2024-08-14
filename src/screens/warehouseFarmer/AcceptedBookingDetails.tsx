import { Image, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import HeaderComponent from '../../components/Header';
import textStyles from '../../components/textStyles';
import Location from '../../assets/Location';
import { NativeStackScreenProps } from 'react-native-screens/lib/typescript/native-stack/types';
import { RootStackParamList } from '../../types/navigationTypes';
import { convertDate } from '../../utils/date';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScrollView } from 'react-native-gesture-handler';

type AcceptedScreenProps = NativeStackScreenProps<
  RootStackParamList,
  'AcceptedBookingDetails'
>;

interface DetailRowProps { 
  label: string;
  value: string; 
  isGrading?: boolean 
}

const DetailRow = ({ label, value, isGrading = false }: DetailRowProps) => (
  <View style={styles.detailRow}>
    <View style={styles.detailLabel}>
      <Text style={[textStyles.bodyTable, styles.detailText]}>{label}</Text>
    </View>
    <View style={[styles.detailValue, isGrading && styles.commodityValue]}>
      <Text style={[textStyles.headingH8, styles.detailText]}>{value}</Text>
    </View>
  </View>
);

const AcceptedBookingDetails: React.FC<AcceptedScreenProps> = ({ navigation, route }) => {
  const { booking, warehouse } = route.params;
  //console.log(booking);
  
  const bookingDetails : DetailRowProps[] = [
    { label: 'Booking ID', value: booking?._id || 'N/A' },
    { label: 'Commodity', value: booking?.Commodity[0]?.name || 'N/A' },
    { label: 'Requested capacity', value: `${booking?.totalWeight || 'N/A'} MT` },
    { label: 'Start date', value: convertDate(booking?.fromDate) || 'N/A' },
    { label: 'End date', value: convertDate(booking?.toDate) || 'N/A' },
    { label: 'Truck type', value: '10 MT capacity truck' },
    { label: 'Truck Arrival Time', value: convertDate(booking?.fromDate + 1) },
  ];
  
  // Conditionally add the grading-related fields only if the booking is graded
  if (booking?.isBookingDeposited) {
    bookingDetails.push(
      { 
        label: 'Overall grade', 
        value: `Grade ${booking?.overAllGrade || 'N/A'}`,
        isGrading: true
      },
      { 
        label: 'Expiry date', 
        value: booking?.expiryDateOfDeposit 
          ? convertDate(booking.expiryDateOfDeposit) 
          : 'Not Deposited'
      },
      { 
        label: 'Total actual weight', 
        value: `${booking?.actualWeight || 'N/A'} MT` 
      },
      { label: 'Total no of bags', value: booking?.noOfBags?.toString() || 'N/A' },
    { label: 'Bag size', value: `${booking?.bagSize || 'N/A'} kg bag` },
      { label: 'Deposit ID', value: booking?.depositId || 'Not Deposited' },
    );
  }
  

  return (
    <SafeAreaView style={styles.safeArea}>
      <HeaderComponent title="Booking accepted" />
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <Text style={[textStyles.headingH6_5, styles.warehouseName]}>{warehouse?.warehouse_name}</Text>
        <View style={styles.locationContainer}>
          <Location style={styles.locationIcon} />
          <Text style={[textStyles.bodyB3, styles.locationText]}>
            {warehouse?.locality_area}, {warehouse?.city}
          </Text>
        </View>
        <Image source={{ uri: warehouse?.main_photo[0] }} style={styles.warehouseImage} />
        <Text style={[textStyles.bodyB3, styles.bookingDetailsText]}>
          Your warehouse booking is accepted and the booking details are
        </Text>
        <View style={styles.detailsContainer}>
          {bookingDetails.map((detail, index) => (
            <DetailRow key={index} label={detail.label} value={detail.value} isGrading={detail.isCommodity} />
          ))}
        </View>
        <Text style={[textStyles.bodyB3, styles.updateText]}>
          You will receive updates on your tracking ID by mail or message.
        </Text>
        <Text style={[textStyles.bodyB3, styles.cancelText]}>
          If you want to cancel the booking, you can cancel within 7 days{' '}
          <Text
            style={textStyles.buttonTextUnderline}
            onPress={() => {
              navigation.navigate('CancelBooking', {
                bookingId: booking?._id || '',
                warehouse: warehouse,
              });
            }}>
            cancel
          </Text>
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
};

export default AcceptedBookingDetails;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  scrollContainer: {
    alignItems: 'center',
    paddingVertical: 16,
  },
  warehouseName: {
    color: 'black',
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  locationIcon: {
    padding: 5,
  },
  locationText: {
    color: 'black',
  },
  warehouseImage: {
    width: 327,
    height: 130,
    borderRadius: 8,
    marginTop: 16,
    marginBottom: 24,
  },
  bookingDetailsText: {
    color: '#1C1C1C',
    width: 326,
  },
  detailsContainer: {
    borderRadius: 8,
    borderWidth: 1,
    padding: 8,
    gap: 8,
    backgroundColor: '#FFFFFF',
    borderColor: '#C1C4C2',
    marginTop: 16,
  },
  detailRow: {
    flexDirection: 'row',
    gap: 24,
  },
  detailLabel: {
    width: 144,
    height: 24,
    paddingVertical: 4,
  },
  detailValue: {
    width: 144,
    height: 24,
    paddingVertical: 4,
  },
  detailText: {
    color: '#1C1C1C',
  },
  commodityValue: {
    backgroundColor: 'pink',
  },
  updateText: {
    color: '#1C1C1C',
    marginVertical: 16,
    width: 328,
  },
  cancelText: {
    color: '#1C1C1C',
    width: 328,
  },
});
