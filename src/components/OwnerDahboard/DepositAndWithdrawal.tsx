import {FlatList, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import textStyles from '../textStyles';
import {dummyWarehouses} from '../../utils/dummyData.js';

const DepositAndWithdrawal = () => {
  return (
    <View style={styles.container}>
      <Text style={[textStyles.headingH7, styles.title]}>
        Deposit & withdrawal
      </Text>
      <Text style={[textStyles.bodyB3, styles.subtitle]}>
        Total future bookings to be deposited 1500 MT
      </Text>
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
                  #78877
                </Text>
                <Text style={[textStyles.headingH7, styles.quantity]}>
                  10 MT
                </Text>
              </View>
            </View>
          </View>
        )}
      />
    </View>
  );
};

export default DepositAndWithdrawal;

const styles = StyleSheet.create({
  container: {
    height: 528,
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
    backgroundColor: '#E4ECFF',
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
