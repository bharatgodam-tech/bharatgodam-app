import {FlatList, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {dummyWarehouses} from '../../utils/dummyData.js';
import textStyles from '../textStyles';
import Next from '../../assets/Next';

const WarehousesList = () => {
  return (
    <View style={styles.container}>
      <Text style={[textStyles.headingH7, styles.heading]}>Warehouses</Text>
      <FlatList
        data={dummyWarehouses}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({item}) => (
          <View style={styles.listItem}>
            <View style={styles.warehouseInfo}>
              <Text style={[textStyles.bodyB4, styles.text]}>
                {item.warehouseName}
              </Text>
              <Text style={[textStyles.bodyB4, styles.text]}>
                {item.totalCapacity}
              </Text>
              <Text style={[textStyles.bodyBoldB3, styles.availableCapacity]}>
                {item.availableCapacity}
              </Text>
            </View>
            <View>
              <Next color={'#557CA4'} />
            </View>
          </View>
        )}
      />
    </View>
  );
};

export default WarehousesList;

const styles = StyleSheet.create({
  container: {
    height: 528,
    padding: '4%',
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
  },
  heading: {
    color: '#1C1C1C',
    paddingVertical: 6,
  },
  listItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomColor: '#E0E1E1',
    borderBottomWidth: 1,
    width: '92%',
  },
  warehouseInfo: {
    paddingVertical: 12,
  },
  text: {
    color: '#1C1C1C',
    marginVertical: 4,
  },
  availableCapacity: {
    color: '#1C1C1C',
    marginVertical: 4,
    fontFamily: 'NotoSerif-Bold',
  },
});
