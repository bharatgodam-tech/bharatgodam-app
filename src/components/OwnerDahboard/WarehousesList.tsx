import { NavigationProp, useNavigation } from '@react-navigation/native';
import React from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import Next from '../../assets/Next';
import { Warehouse } from '../../types/entities.js';
import { RootStackParamList } from '../../types/navigationTypes.js';
import textStyles from '../textStyles';
import { useTranslation } from 'react-i18next';

const WarehousesList: React.FC<{
  warehouses: Warehouse[];
  onviewLive: () => void;
}> = ({warehouses, onviewLive}) => {
   const { t } = useTranslation();
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();
  return (
    <ScrollView style={styles.container}>
      <Text style={[textStyles.headingH7, styles.heading]}>{t("Warehouses")}</Text>
      <FlatList
        data={warehouses}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({item}) => (
          <View style={styles.listItem}>
            <View style={styles.warehouseInfo}>
              <Text style={[textStyles.bodyB4, styles.text]}>
                {item.warehouse_name} - {item.warehouse_id}
              </Text>
              <Text style={[textStyles.bodyB4, styles.text]}>
                {t("Total capacity")} -{item.total_capacity} MT
              </Text>
              <Text style={[textStyles.bodyBoldB3, styles.availableCapacity]}>
                {t("Available_Capacity")} - {item.remainingCapacity} MT
              </Text>
              <TouchableOpacity onPress={onviewLive}>
                <Text style={textStyles.buttonTextUnderline}>{t("View_Live")}</Text>
              </TouchableOpacity>
            </View>
            <TouchableOpacity
              onPress={() =>
                navigation.navigate('ViewDetails', {
                  warehouse: item,
                })
              }>
              <Next color={'#557CA4'} />
            </TouchableOpacity>
          </View>
        )}
      />
    </ScrollView>
  );
};

export default WarehousesList;

const styles = StyleSheet.create({
  container: {
    height: 428,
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
