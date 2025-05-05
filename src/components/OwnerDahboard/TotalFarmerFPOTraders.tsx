import React, { useEffect, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import textStyles from '../textStyles.js';
import { useTranslation } from 'react-i18next';

const groupByState = (data) => {
  const groupedData = data.reduce((acc, item) => {
    const { state, ...rest } = item;
    if (!acc[state]) {
      acc[state] = [];
    }
    acc[state].push(rest);
    return acc;
  }, {});

  return Object.keys(groupedData).map((state) => ({
    title: state,
    data: groupedData[state],
  }));
};

const getRandomLightColor = () => {
  const randomColor = Math.floor(Math.random() * 16777215).toString(16);
  return { backgroundColor: `#${randomColor}33` };
};

const getStateColor = (state) => {
  switch (state) {
    default:
      return getRandomLightColor();
  }
};

const TotalFarmerFPOTraders = () => {
  const [sections, setSections] = useState([]);
  const { t } = useTranslation();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('https://backend.bharatgodam.com/api/admin/get-Userlist', {
          method: 'GET',
          headers: {
            Authorization: 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJkYXRhIjp7Il9pZCI6IjY3NTE3NDEwYzJlNTg3OGNlYWNhZmM3OCIsImVtYWlsIjoiYWRtaW5AZ21haWwuY29tIiwicm9sZSI6ImFkbWluIiwiZmlyc3ROYW1lIjoiQWRpdHlhIiwibGFzdE5hbWUiOiJUZXN0ZXIifSwiaWF0IjoxNzQ2MjM2MTIwLCJleHAiOjE3NDYzMjI1MjB9.i0oAr3SxmjL8Lt83IONYc0eZCQoRhnh3ftPduSUH-Ac',
          },
        });
        const data = await response.json();
        setSections(groupByState(data));
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };

    fetchData();
  }, []);

  return (
    <ScrollView
      style={[styles.container, { flex: 1 }]}
      contentContainerStyle={{ flexGrow: 1 }}
      horizontal={false}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={[textStyles.headingH6_5, styles.subtitle]}>
        <Text>Total Farmers</Text>/FPOs/Traders
      </Text>

      <View style={styles.tableHeader}>
        <Text style={[styles.headerCell]}>State</Text>
        <Text style={[styles.headerCell]}>District</Text>
        <Text style={[styles.headerCell]}>Total{'\n'}farmers</Text>
        <Text style={[styles.headerCell]}>Total FPOs</Text>
        <Text style={[styles.headerCell]}>Total traders</Text>
      </View>

      {sections.map((section) => (
        <View key={section.title} style={styles.sectionContainer}>
          <View style={[styles.stateColumn, getStateColor(section.title)]}>
            <Text style={styles.stateText}>{section.title}</Text>
          </View>

          <View style={{ flex: 1 }}>
            {section.data.map((item, index) => (
              <View key={index} style={styles.row}>
                <Text style={styles.cell}>{item.city}</Text>
                <Text style={styles.cell}>{item.totalfarmers}</Text>
                <Text style={styles.cell}>{item.totalFPO}</Text>
                <Text style={styles.cell}>{item.totalTraders}</Text>
              </View>
            ))}
          </View>
        </View>
      ))}
    </ScrollView>
  );
};

export default TotalFarmerFPOTraders;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#fff',
    margin: 9,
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
    fontWeight: 'bold',
    fontSize: 14,
    writingDirection: 'ltr',
    transform: [{ rotate: '-90deg' }],
  },
  row: {
    flexDirection: 'row',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  cell: {
    flex: 1,
    textAlign: 'center',
    fontSize: 14,
    padding: 1,
  },
  subtitle: {
    color: '#1C1C1C',
    paddingVertical: 6,
  },
});