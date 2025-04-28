import React from 'react';
import { Dimensions, StyleSheet, Text, View } from 'react-native';
import { ProgressChart } from 'react-native-chart-kit';
import { Warehouse } from '../../types/entities';
import textStyles from '../textStyles';

const screenWidth = Dimensions.get('window').width;

const data = {
  labels: ['Capacity'], // Chart label
  data: [6080 / 16200], // Available capacity fraction
};



export const CapacityChart: React.FC<{warehouses ?: Warehouse[]}> = ({warehouses}) =>{
  const totalCapacity = warehouses?.reduce(
    (total, warehouse) => total + warehouse.total_capacity,
    0
  );
  const totalRemainingCapacity = warehouses?.reduce(
    (total, warehouse) => total + warehouse.remainingCapacity,
    0
  );
  const chartConfig = {
    backgroundGradientFrom: '#FFF7E0',
    backgroundGradientTo: '#FFF7E0',
    color: (opacity = 1) => `rgba(84, 125, 247, ${opacity})`,
    strokeWidth: 2, // optional, default 3
    barPercentage: totalRemainingCapacity/totalCapacity,
    useShadowColorFromDataset: false, // optional
  };
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Capacity</Text>

      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}>
        {/* Progress Chart */}
        <View style={styles.chartContainer}>
          <ProgressChart
            data={data}
            width={screenWidth / 4} // Adjust to make the chart smaller
            height={104}
            strokeWidth={12}
            radius={40}
            chartConfig={chartConfig}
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
              {totalCapacity} MT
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
             {totalRemainingCapacity} MT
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
    // alignItems: 'center',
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
    // marginTop: 20,
    width: '60%',
  },
  capacityRow: {
    width: 'auto',
    flexDirection: 'row',
    // alignItems: 'center',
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
  textValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1C1C1C',
  },
});