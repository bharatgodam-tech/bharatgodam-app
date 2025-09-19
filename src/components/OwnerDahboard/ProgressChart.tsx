import React from 'react';
import { Dimensions, StyleSheet, Text, View } from 'react-native';
import { ProgressChart } from 'react-native-chart-kit';
import { Warehouse } from '../../types/entities';
import textStyles from '../textStyles';
import { useTranslation } from 'react-i18next';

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
     const { t } = useTranslation();
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>{t("Capacity")}</Text>

      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}>
        <View style={styles.chartContainer}>
          <ProgressChart
          
            data={data}
            width={screenWidth / 4} 
            height={104}
            strokeWidth={12}
            radius={40}
            chartConfig={chartConfig}
            hideLegend={true}
          />
        </View>

        <View style={styles.capacityInfo}>
          <View style={styles.capacityRow}>
            <View style={[styles.square, {backgroundColor: '#FFF0A1'}]} />
            <Text
              style={[
                styles.textLabel,
                textStyles.bodyBoldB3,
                {color: '#1C1C1C'},
              ]}>
              {t("Total")}
            </Text>
            <Text style={[textStyles.bodyBoldB3, {color: '#1C1C1C'}]}>
              {totalCapacity} {t('MT')}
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
              {t("Available")}
            </Text>
            <Text style={[textStyles.bodyBoldB3, {color: '#1C1C1C'}]}>
             {totalRemainingCapacity} {t('MT')}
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
    borderRadius: 8,
    padding: 12,
    height: 160,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  heading: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1C1C1C',
    marginBottom: 12,
    textAlign: 'left',
    fontFamily: 'Poppins-SemiBold',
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
    alignItems: 'center',
    marginVertical: 6,
  },
  square: {
    width: 12,
    height: 12,
    marginRight: 6,
    borderRadius: 2,
  },
  textLabel: {
    fontSize: 12,
    color: '#1C1C1C',
    flex: 1,
    fontFamily: 'NotoSerif-Regular',
    fontWeight: '600',
  },
  textValue: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#1C1C1C',
    fontFamily: 'NotoSerif-Regular',
  },
});