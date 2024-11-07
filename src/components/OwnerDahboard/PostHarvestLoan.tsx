import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import textStyles from '../textStyles';

const PostHarvestLoan = () => {
  return (
    <View style={styles.container}>
      <Text style={[textStyles.headingH6_5, styles.heading]}>
        Post harvest loan
      </Text>
      <View style={styles.row}>
        <View style={styles.card}>
          <Text style={[textStyles.headingH7, styles.cardText]}>25</Text>
          <Text style={[textStyles.bodyB2, styles.cardSubText]}>Pledges</Text>
        </View>
        <View style={styles.card}>
          <Text style={[textStyles.headingH7, styles.cardText]}>15</Text>
          <Text style={[textStyles.bodyB2, styles.cardSubText]}>Warehouses</Text>
        </View>
      </View>
    </View>
  );
};

export default PostHarvestLoan;

const styles = StyleSheet.create({
  container: {
    padding: '4%',
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
  },
  heading: {
    color: '#1C1C1C',
    paddingVertical: 16,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  card: {
    backgroundColor: '#F5EBFF',
    width: '46%',
    borderRadius: 8,
    alignItems: 'center',
    paddingVertical: 16,
  },
  cardText: {
    color: '#1C1C1C',
    marginVertical: 6,
  },
  cardSubText: {
    color: '#1C1C1C',
    marginVertical: 6,
  },
});
