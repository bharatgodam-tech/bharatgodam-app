import {FlatList, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import textStyles from '../textStyles';
import {commodities} from '../../utils/dummyData';
import { ScrollView } from 'react-native-gesture-handler';

function processBookingsWithCombinedCommodities(bookings: any[]) {
  console.log(bookings[0]);
  
  const commodityMap: Record<string, number> = {};

  bookings.forEach((booking) => {
      booking.Commodity.forEach((item: { name: string; weight: number }) => {
          if (commodityMap[item.name]) {
              commodityMap[item.name] += booking.totalWeight;
          } else {
              commodityMap[item.name] = booking.totalWeight;
          }
      });
  });

  // Convert the map to an array
  const combinedCommodityArray = Object.entries(commodityMap).map(([name, totalWeight]) => ({
      commodity: name,
      totalWeight,
  }));

  return combinedCommodityArray;
}

const DashboardCommodities = ({bookings}) => {
  // console.log(bookings[0]);
  
  const combinedCommodities = processBookingsWithCombinedCommodities(bookings);
  return (
    <ScrollView style={styles.container} >
      <Text style={[textStyles.headingH7, styles.heading]}>Commodities</Text>
      <View style={styles.header}>
        <Text style={[textStyles.headingH7, styles.columnHeader]}>
          Commodity
        </Text>
        <Text style={[textStyles.headingH7, styles.columnHeader]}>Weight</Text>
      </View>
      <FlatList
        data={combinedCommodities}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({item}) => (
          <View style={styles.listItem}>
            <Text style={[textStyles.bodyB3, styles.itemText]}>
              {item.commodity}
            </Text>
            <Text style={[textStyles.bodyBoldB3, styles.itemText]}>
              {item.totalWeight} MT
            </Text>
          </View>
        )}
      />
    </ScrollView>
  );
};

export default DashboardCommodities;

const styles = StyleSheet.create({
  container: {
    height: 400,
    padding: '4%',
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
  },
  heading: {
    color: '#1C1C1C',
    paddingVertical: 16,
  },
  header: {
    backgroundColor: '#ECECEC',
    flexDirection: 'row',
    paddingVertical: 16,
  },
  columnHeader: {
    color: '#1C1C1C',
    width: '50%',
    marginLeft: 16,
  },
  listItem: {
    flexDirection: 'row',
    paddingVertical: 16,
    borderWidth: 1,
    borderColor: '#ECECEC',
  },
  itemText: {
    color: '#1C1C1C',
    width: '50%',
    marginLeft: 16,
  },
});
