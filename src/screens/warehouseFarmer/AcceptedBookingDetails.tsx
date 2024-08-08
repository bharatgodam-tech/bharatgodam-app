import { Image, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import HeaderComponent from '../../components/Header';
import textStyles from '../../components/textStyles';
import Location from '../../assets/Location';
import { NativeStackScreenProps } from 'react-native-screens/lib/typescript/native-stack/types';
import { RootStackParamList } from '../../types/navigationTypes';
import { convertDate } from '../../utils/date';
import { SafeAreaView } from 'react-native-safe-area-context';

type AcceptedScreenProps = NativeStackScreenProps<
  RootStackParamList,
  'AcceptedBookingDetails'
>;

interface DetailRowProps { label: string; value: string; isGrading?: boolean }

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
  const bookingDetails = [
    { label: 'Booking ID', value: booking?._id || '' },
    { label: 'Commodity', value: booking?.Commodity[0].name || ''},
    { label: 'Requested capacity', value: `${booking?.totalWeight} MT` },
    { label: 'Start date', value: convertDate(booking?.fromDate) },
    { label: 'End date', value: convertDate(booking?.toDate) },
    { label: 'Truck type', value: '10 MT capacity truck' },
    { label: 'Overall grade', value: booking?.overAllGrade || 'Grade I', isCommodity: true },
    { label: 'Expiry date', value: convertDate(booking?.expiryDateOfDeposit||20240808) },
    { label: 'Total actual weight', value: `${booking?.actualWeight} MT` },
    { label: 'Total no of bags', value: booking?.noOfBags.toString() },
    { label: 'Bag size', value: `${booking?.bagSize} kg bag` },
    { label: 'Deposit ID', value: booking?.depositId || '' },
  ];

  return (
    <SafeAreaView>
      <HeaderComponent title="Booking accepted" />
      <View style={styles.container}>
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
            <DetailRow key={index} label={detail.label} value={detail.value}  isGrading = {detail.isCommodity}/>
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
      </View>
    </SafeAreaView>
  );
};

export default AcceptedBookingDetails;

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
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
    backgroundColor: '#C8FFF5',
    width:70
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
