import {FlatList, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React from 'react';
import {dummyWarehouses} from '../../utils/dummyData.js';
import textStyles from '../textStyles';
import Next from '../../assets/Next';
import { ScrollView } from 'react-native-gesture-handler';
import { Warehouse } from '../../types/entities.js';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import { RootStackParamList } from '../../types/navigationTypes.js';

const WarehousesList : React.FC<{warehouses : Warehouse[],onviewLive :()=>void}> = ({warehouses,onviewLive}) => {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>()
  return (
    <ScrollView style={styles.container}>
      <Text style={[textStyles.headingH7, styles.heading]}>Warehouses</Text>
      <FlatList
        data={warehouses}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({item}) => (
          <View style={styles.listItem}>
            <View style={styles.warehouseInfo}>
              <Text style={[textStyles.bodyB4, styles.text]}>
                {item.warehouse_name} - {item.warehouse_id}
              </Text>
              <Text style={[textStyles.bodyB4, styles.availableCapacity]}>
                Total Capacity -{item.total_capacity} MT
              </Text>
              <Text style={[textStyles.bodyBoldB3, styles.availableCapacity]}>
                Available Capacity - {item.remainingCapacity} MT
              </Text>
              <TouchableOpacity onPress={onviewLive}>
              <Text style={textStyles.buttonTextUnderline}>
                View Live
              </Text>
            </TouchableOpacity>
            </View>
            <TouchableOpacity onPress={()=>navigation.navigate('WarehouseDetailOwner',{
              warehouse: item,
            })}>
              <Next color={'#557CA4'} />
            </TouchableOpacity >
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
