import React, {useEffect, useState} from 'react';
import {FlatList, StyleSheet, Text, View} from 'react-native';
import {ScrollView} from 'react-native-gesture-handler';
import textStyles from '../textStyles.js';
import {useTranslation} from 'react-i18next';
import {getAllWarehousesForManager, warehouseApi} from '../../service/api';
import AsyncStorage from '@react-native-async-storage/async-storage';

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

const getRandomLightColor = () => {
  const randomColor = Math.floor(Math.random() * 16777215).toString(16);
  return {backgroundColor: `#${randomColor}33`};
};

const getStateColor = state => {
  switch (state) {
    default:
      return getRandomLightColor();
  }
};

const TotalFarmerFPOTraders = () => {
  const [sections, setSections] = useState<any[]>([]);
  const {t} = useTranslation();

  useEffect(() => {
    const getData = async () => {
      const temp = await warehouseApi.getUsers();
      console.log(temp);

      setSections(groupByState(temp));
    };
    getData();
  }, []);

  return (
    <ScrollView
      style={[styles.container, {flex: 1}]}
      contentContainerStyle={{flexGrow: 1}}
      horizontal={false}
      keyboardShouldPersistTaps="handled">
      <Text style={[textStyles.headingH6_5, styles.subtitle]}>
        <Text>{t('Total_Farmers')}</Text>{t('FPOs_Traders')}
      </Text>

      <View style={styles.tableHeader}>
        <Text style={[styles.headerCell]}>{t('State')}</Text>
        <Text style={[styles.headerCell]}>{t('District')}</Text>
        <Text style={[styles.headerCell]}>{t('Total')}{'\n'}{t('farmers')}</Text>
        <Text style={[styles.headerCell]}>{t('Total_FPOs')}</Text>
        <Text style={[styles.headerCell]}>{t('Total_traders')}</Text>
      </View>

      {sections.map(section => {
        const rowHeight = 42; // Adjust based on your actual row height
        const estimatedTextHeight = Math.max(section.title.length * 7, rowHeight); // 7 is an approximate px/char height
        
        const containerHeight = Math.max(section.data.length * rowHeight, estimatedTextHeight);
        
      return ( 
       <View key={section.title} style={styles.sectionContainer}>
          <View
            style={[
              styles.stateColumn,
              getStateColor(section.title),
              { height: containerHeight },
            ]}>
            <Text style={styles.stateText}>{t(section.title)}</Text>
          </View>

          <View style={{flex: 1}}>
            {section.data.map((item, index) => (
              <View key={index} style={styles.row}>
                <Text style={styles.cell}>{item.district}</Text>
                <Text style={styles.cell}>{item.totalFarmers}</Text>
                <Text style={styles.cell}>{item.totalFPOs}</Text>
                <Text style={styles.cell}>{item.totalTraders}</Text>
              </View>
            ))}d
          </View>
        </View>
        )
      }
      )}
    </ScrollView>
  );
};

export default TotalFarmerFPOTraders;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#fff',
    // margin: 9,
    elevation: 4,
  },
  tableHeader: {
    flexDirection: 'row',
    borderBottomWidth: 2,
    borderBottomColor: '#ccc',
    marginBottom: 8,
  },
  headerCell: {
    flex: 1,
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 14,
    color: '#000',
  },
  sectionContainer: {
    flexDirection: 'row',
  },
  stateColumn: {
    width: 60,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 5,
  },
  stateText: {
    color: 'black',
    fontWeight: 'bold',
    fontSize: 14,
    writingDirection: 'ltr',
    transform: [{rotate: '-90deg'}],
  },
  row: {
    flexDirection: 'row',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  cell: {
    flex: 1,
    color: 'black',
    textAlign: 'center',
    fontSize: 14,
    padding: 1,
  },
  subtitle: {
    color: '#1C1C1C',
    paddingVertical: 6,
  },
});
