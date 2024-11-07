import {SectionList, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {usersData} from '../../utils/dummyData.js';
import { ScrollView } from 'react-native-gesture-handler';
import textStyles from '../textStyles.js';

const groupByState = data => {
  const groupedData = data.reduce((acc, item) => {
    const {state, ...rest} = item;
    if (!acc[state]) {
      acc[state] = [];
    }
    acc[state].push(rest);
    return acc;
  }, {});

  return Object.keys(groupedData).map(state => ({
    title: state,
    data: groupedData[state],
  }));
};

const TotalFarmerFPOTraders = () => {
  const sections = groupByState(usersData);

  const renderItem = ({ item }) => (
    <View style={styles.row}>
      <Text style={styles.cell}>{item.city}</Text>
      <Text style={styles.cell}>{item.totalfarmers}</Text>
      <Text style={styles.cell}>{item.totalFPO}</Text>
      <Text style={styles.cell}>{item.totalTraders}</Text>
    </View>
  );

  const renderSectionHeader = ({ section: { title } }) => (
    <View style={styles.headerContainer}>
      <Text style={styles.headerText}>{title}</Text>
    </View>
  );

  return (
    <ScrollView style={styles.container}>
      <Text style={[textStyles.bodyB3, styles.subtitle]}>
        Total future bookings to be deposited 1500 MT
      </Text>
      <SectionList
        sections={sections}
        keyExtractor={(item, index) => item.city + index}
        renderItem={renderItem}
        renderSectionHeader={renderSectionHeader}
        ListHeaderComponent={
          <View style={styles.tableHeader}>
            <Text style={[styles.cell, styles.header]}>District</Text>
            <Text style={[styles.cell, styles.header]}>Total Farmers</Text>
            <Text style={[styles.cell, styles.header]}>Total FPOs</Text>
            <Text style={[styles.cell, styles.header]}>Total Traders</Text>
          </View>
        }
      />
    </ScrollView>
  );
};

export default TotalFarmerFPOTraders;

const styles = StyleSheet.create({
  container: {
    height:428,
    padding: 16,
    backgroundColor: '#fff',
  },
  tableHeader: {
    flexDirection: 'row',
    borderBottomWidth: 2,
    borderBottomColor: '#ccc',
    marginBottom: 8,
  },
  row: {
    flexDirection: 'row',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  headerContainer: {
    backgroundColor: '#f1f1f1',
    paddingVertical: 8,
    paddingHorizontal: 10,
    marginTop: 16,
  },
  headerText: {
    fontWeight: 'bold',
    fontSize: 16,
  },
  cell: {
    flex: 1,
    textAlign: 'center',
    fontSize: 14,
  },
  header: {
    fontWeight: 'bold',
  },
  subtitle: {
    color: '#1C1C1C',
    paddingVertical: 6,
  },
});
