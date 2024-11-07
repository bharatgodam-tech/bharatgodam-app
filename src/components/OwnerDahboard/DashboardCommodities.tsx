import {FlatList, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import textStyles from '../textStyles';
import {commodities} from '../../utils/dummyData';
import { ScrollView } from 'react-native-gesture-handler';

const DashboardCommodities = () => {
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
        data={commodities}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({item}) => (
          <View style={styles.listItem}>
            <Text style={[textStyles.bodyB3, styles.itemText]}>
              {item.name}
            </Text>
            <Text style={[textStyles.bodyBoldB3, styles.itemText]}>
              {item.weight}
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
