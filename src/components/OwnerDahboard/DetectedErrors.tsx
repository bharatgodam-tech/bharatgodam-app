import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React from 'react';
import textStyles from '../textStyles';
import Next from '../../assets/Next';

const DetectedErrors = () => {
  return (
    <View style={styles.container}>
      <Text style={[textStyles.headingH7, styles.title]}>
        Errors detected
      </Text>
      <View style={styles.errorContainer}>
        <View>
          <Text style={[textStyles.headingH7, styles.errorText]}>
            4 errors
          </Text>
          <Text style={[textStyles.bodyB3, styles.subtitle]}>
            during counting
          </Text>
        </View>
        <TouchableOpacity style={styles.navButton}>
          <Next color={'#C1C4C2'} />
        </TouchableOpacity>
      </View>
      <View style={styles.errorContainer}>
        <View>
          <Text style={[textStyles.headingH7, styles.errorText]}>
            4 errors
          </Text>
          <Text style={[textStyles.bodyB3, styles.subtitle]}>
            during counting
          </Text>
        </View>
        <TouchableOpacity style={styles.navButton}>
          <Next color={'#C1C4C2'} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default DetectedErrors;

const styles = StyleSheet.create({
  container: {
    padding: '4%',
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
  },
  title: {
    color: '#1C1C1C',
    paddingVertical: 6,
  },
  errorContainer: {
    backgroundColor: '#FFE2E5',
    borderRadius: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: '6%',
    alignItems: 'center',
    paddingHorizontal: '12%',
    marginVertical: 8,
  },
  errorText: {
    color: '#1C1C1C',
    paddingVertical: 2,
    fontWeight:'500',
    fontSize:16
  },
  subtitle: {
    color: '#1C1C1C',
    paddingVertical: 2,
  },
  navButton: {
    width: '14%',
    aspectRatio: 1,
    borderRadius: 100,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#0C447D',
  },
});
