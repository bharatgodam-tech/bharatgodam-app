import React from 'react';
import {FlatList, StyleSheet, Text, View} from 'react-native';
import {ScrollView} from 'react-native-gesture-handler';
import {FarmerBooking} from '../../types/entities.js';
import {dummyWarehouses} from '../../utils/dummyData.js';
import textStyles from '../textStyles';

const FutureBookings: React.FC<{bookings?: FarmerBooking[]}> = ({bookings}) => {
  const totalWeight = bookings?.reduce(
    (total, booking) => total + booking.totalWeight,
    0,
  );
  return (
    <ScrollView style={styles.container}>
      <Text style={[textStyles.headingH7, styles.title]}>Future bookings</Text>
      <Text style={[textStyles.bodyB3, styles.subtitle]}>
        Total future bookings to be deposited
      </Text>
      <Text style={[textStyles.headingH7, styles.title]}>{totalWeight} MT</Text>
      {bookings ? (
        <FlatList
          data={bookings}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({item}) => (
            <View style={styles.card}>
              <View style={styles.cardContent}>
                <Text style={[textStyles.bodyB4, styles.bookingText]}>
                  Booking ID
                </Text>
                <View style={styles.cardDetails}>
                  <Text style={[textStyles.headingH8, styles.bookingID]}>
                    {item.bookingId}
                  </Text>
                  <Text style={[textStyles.headingH7, styles.quantity]}>
                    {item.totalWeight}MT
                  </Text>
                </View>
              </View>
            </View>
          )}
        />
      ) : (
        <FlatList
          data={dummyWarehouses}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({item}) => (
            <View style={styles.card}>
              <View style={styles.cardContent}>
                <Text style={[textStyles.bodyB4, styles.bookingText]}>
                  Booking ID
                </Text>
                <View style={styles.cardDetails}>
                  <Text style={[textStyles.headingH8, styles.bookingID]}>
                    #277204
                  </Text>
                  <Text style={[textStyles.headingH7, styles.quantity]}>
                    6MT
                  </Text>
                </View>
              </View>
            </View>
          )}
        />
      )}
    </ScrollView>
  );
};

export default FutureBookings;

const styles = StyleSheet.create({
  container: {
    height: 428,
    padding: '4%',
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
  },
  title: {
    color: '#1C1C1C',
    paddingVertical: 6,
  },
  subtitle: {
    color: '#1C1C1C',
    paddingVertical: 6,
  },
  card: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '92%',
    backgroundColor: '#FFFEE4',
    borderRadius: 8,
    marginVertical: 8,
  },
  cardContent: {
    paddingVertical: '6%',
    paddingHorizontal: '14%',
  },
  bookingText: {
    color: '#1C1C1C',
    marginVertical: 4,
  },
  cardDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  bookingID: {
    color: '#1C1C1C',
    marginVertical: 4,
  },
  quantity: {
    color: '#1C1C1C',
    marginVertical: 4,
  },
});
