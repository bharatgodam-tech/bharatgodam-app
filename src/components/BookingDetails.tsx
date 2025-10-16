import React from 'react';
import {StyleSheet, View} from 'react-native';
import {useTranslation} from 'react-i18next';
import {FarmerBooking} from '../types/entities';
import CustomText from './Customtext';

interface BookingDetailsProps {
  booking: FarmerBooking;
}

const formatDate = (dateNumber: number): string => {
  const dateString = dateNumber.toString();
  const year = dateString.substring(0, 4);
  const month = dateString.substring(4, 6);
  const day = dateString.substring(6, 8);
  const date = new Date(`${year}-${month}-${day}`);
  const options: Intl.DateTimeFormatOptions = {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  };
  return date.toLocaleDateString(undefined, options);
};

const BookingDetails: React.FC<BookingDetailsProps> = ({booking}) => {
  const {t} = useTranslation();
  
  // Format price to max 2 decimals, remove trailing zeros
  const formatPrice = (price: any) => {
    const numPrice = parseFloat(price);
    if (isNaN(numPrice)) return '0';
    if (Number.isInteger(numPrice)) return numPrice.toLocaleString();
    return numPrice.toFixed(2).replace(/\.00$/, '.0').replace(/(\.\d[1-9]?)0+$/, '$1');
  };

  return (
    <View style={styles.container}>
      <DetailRow label="Commodity" value={t(booking.Commodity[0]?.name || '')} />
      <DetailRow label="Start Date" value={formatDate(booking.fromDate)} />
      <DetailRow label="End Date" value={formatDate(booking.toDate)} />
      <DetailRow
        label="Price"
        value={`₹${formatPrice(booking.total_price)}`}
      />
    </View>
  );
};

const DetailRow: React.FC<{label: string; value: string}> = ({
  label,
  value,
}) => (
  <View style={styles.detailRow}>
    <View style={styles.labelContainer}>
      <CustomText
        translationKey={label}
        style={[styles.bodyTable, styles.labelText]}
      />
    </View>
    <View style={styles.valueContainer}>
      <CustomText
        translationKey={value}
        style={[styles.headingH8, styles.valueText]}
      />
    </View>
  </View>
);

const styles = StyleSheet.create({
  container: {
    borderRadius: 8,
    borderWidth: 1,
    padding: 8,
    backgroundColor: '#f7f7f7',
    borderColor: '#C1C4C2',
    marginTop: 16,
  },
  detailRow: {
    flexDirection: 'row',
    marginVertical: 4,
  },
  labelContainer: {
    width: 144,
    paddingVertical: 4,
  },
  valueContainer: {
    width: 144,
    paddingVertical: 4,
  },
  labelText: {
    color: '#1C1C1C',
    textAlign: 'left',
  },
  valueText: {
    color: '#1C1C1C',
  },
  bodyTable: {
    fontSize: 14,
  },
  headingH8: {
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default BookingDetails;
