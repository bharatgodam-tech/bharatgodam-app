import React, { useState } from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import { FarmerBooking } from '../../types/entities.js';
import { dummyWarehouses } from '../../utils/dummyData.js';
import textStyles from '../textStyles';
import { useTranslation } from 'react-i18next';

const DepositAndWithdrawal: React.FC<{bookings?: FarmerBooking[]}> = ({
  bookings,
}) => {
  const totalWeight = bookings?.reduce(
    (total, booking) => total + booking.totalWeight,
    0,
  );
  const [activeTab, setActiveTab] = useState<'Deposit' | 'Withdrawal'>(
    'Deposit',
  );
  const { t } = useTranslation();
  return (
    <ScrollView style={styles.container}>
      <Text style={[textStyles.headingH7, styles.title]}>
        {t('Deposit_Withdrawal')}
      </Text>
      <Text style={[textStyles.bodyB3, styles.subtitle]}>
        {t('Total_future_bookings_deposited')} {totalWeight} {t('MT')}
      </Text>
      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'Deposit' && styles.activeTab]}
          onPress={() => setActiveTab('Deposit')}>
          <Text
            style={[
              styles.tabText,
              activeTab === 'Deposit' && styles.activeTabText,
            ]}>
            {t('Deposit')}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tab, activeTab === 'Withdrawal' && styles.activeTab]}
          onPress={() => setActiveTab('Withdrawal')}>
          <Text
            style={[
              styles.tabText,
              activeTab === 'Withdrawal' && styles.activeTabText,
            ]}>
            {t('Withdrawal')}
          </Text>
        </TouchableOpacity>
      </View>
      {bookings ? (
        <FlatList
          data={
            activeTab === 'Withdrawal'
              ? bookings
              : bookings.filter(booking => !booking.isBookingWithdrawn)
          }
          keyExtractor={(item, index) => index.toString()}
          renderItem={({item}) => (
            <View style={styles.card}>
              <View style={styles.cardContent}>
                <Text style={[textStyles.bodyB4, styles.bookingText]}>
                  {t('Booking_ID')}
                </Text>
                <View style={styles.cardDetails}>
                  <Text style={[textStyles.headingH8, styles.bookingID]}>
                    {item.bookingId}
                  </Text>
                  <Text style={[textStyles.headingH7, styles.quantity]}>
                    {item.requestcapacity}{t('MT')}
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
                  {t('Booking_ID')}
                </Text>
                <View style={styles.cardDetails}>
                  <Text style={[textStyles.headingH8, styles.bookingID]}>
                    #277204
                  </Text>
                  <Text style={[textStyles.headingH7, styles.quantity]}>
                    6{t('MT')}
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

export default DepositAndWithdrawal;

const styles = StyleSheet.create({
  container: {
    height: 428,
    padding: '4%',
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    marginBottom: 10,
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
  tabContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 16,
    borderBottomWidth: 1,
    borderColor: '#ddd',
  },
  tab: {
    paddingVertical: 8,
    paddingHorizontal: 20,
  },
  activeTab: {
    borderBottomWidth: 2,
    borderColor: '#5A67F2', // Blue color for active tab
  },
  tabText: {
    fontSize: 16,
    color: '#777',
  },
  activeTabText: {
    color: '#5A67F2',
    fontWeight: 'bold',
  },
});
