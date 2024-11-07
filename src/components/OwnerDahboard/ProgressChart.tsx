import React from 'react';
import {View, Text, Dimensions, StyleSheet} from 'react-native';
import {ProgressChart} from 'react-native-chart-kit';
import textStyles from '../textStyles';

const screenWidth = Dimensions.get('window').width;

const data = {
  labels: ['Capacity'], // Chart label
  data: [6080 / 16200], // Available capacity fraction
};

const chartConfigOuter = {
  backgroundGradientFrom: '#FFF7E0',
  backgroundGradientTo: '#FFF7E0',
  color: (opacity = 1) => `rgba(255, 247, 224, ${opacity})`, // Matches bg
  strokeWidth: 2, // optional, default 3
  useShadowColorFromDataset: false, // optional
};

const chartConfigInner = {
  backgroundGradientFrom: '#FFF7E0',
  backgroundGradientTo: '#FFF7E0',
  color: (opacity = 1) => `rgba(84, 125, 247, ${opacity})`, // Main progress color
  strokeWidth: 2,
  useShadowColorFromDataset: false,
};

export default function CapacityChart() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Capacity</Text>

      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}>
        
        <View style={styles.chartContainer}>
          {/* Outer Progress Bar */}
          <ProgressChart
            data={{ labels: [], data: [1] }} // Full outer circle
            width={screenWidth / 3} // Adjust size
            height={130}
            strokeWidth={16} // Thicker outer ring
            radius={52}
            chartConfig={chartConfigOuter}
            hideLegend={true}
            style={StyleSheet.absoluteFillObject} // Center it perfectly
          />

          {/* Inner Progress Bar */}
          <ProgressChart
            data={data}
            width={screenWidth / 4}
            height={104}
            strokeWidth={12}
            radius={40}
            chartConfig={chartConfigInner}
            hideLegend={true}
          />
        </View>

        {/* Capacity Info */}
        <View style={styles.capacityInfo}>
          <View style={styles.capacityRow}>
            <View style={[styles.square, {backgroundColor: '#FFF0A1'}]} />
            <Text
              style={[
                styles.textLabel,
                textStyles.bodyBoldB3,
                {color: '#1C1C1C'},
              ]}>
              Total
            </Text>
            <Text style={[textStyles.bodyBoldB3, {color: '#1C1C1C'}]}>
              16200 MT
            </Text>
          </View>
          <View style={styles.capacityRow}>
            <View style={[styles.square, {backgroundColor: '#6190FF'}]} />
            <Text
              style={[
                styles.textLabel,
                textStyles.bodyBoldB3,
                {color: '#1C1C1C'},
              ]}>
              Available
            </Text>
            <Text style={[textStyles.bodyBoldB3, {color: '#1C1C1C'}]}>
              6080 MT
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 20,
    height: 200,
  },
  heading: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1C1C1C',
    marginBottom: 20,
    textAlign: 'left',
  },
  chartContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  capacityInfo: {
    width: '60%',
  },
  capacityRow: {
    flexDirection: 'row',
    marginVertical: 10,
  },
  square: {
    width: 20,
    height: 20,
    marginRight: 10,
  },
  textLabel: {
    fontSize: 16,
    color: '#1C1C1C',
    flex: 1,
  },
});
