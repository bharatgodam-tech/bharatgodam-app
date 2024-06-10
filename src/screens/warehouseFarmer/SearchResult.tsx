import {Image, ScrollView, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {TouchableOpacity} from 'react-native-gesture-handler';
import {
  CompositeScreenProps,
  NavigationProp,
  useNavigation,
} from '@react-navigation/native';
import textStyles from '../../components/textStyles';
import Location from '../../assets/Location';
import Back from '../../assets/Back';
import Dropdown from '../../assets/Dropdown';
import ArrowSwap from '../../assets/ArrowSwap';
import Filter from '../../assets/Filter';
import Edit from '../../assets/Edit';
import {NativeStackScreenProps} from 'react-native-screens/lib/typescript/native-stack/types';
import {RootStackParamList} from '../../types/navigationTypes';

type SearchScreenProps = NativeStackScreenProps<
  RootStackParamList,
  'SearchResult'
>;

const SearchResult: React.FC<SearchScreenProps> = ({route, navigation}) => {
  const {warehouses, addr} = route.params;
  // console.log("warehouses in search results :",warehouses);

  // const data = [
  //     { warehouseName: 'Janko warehouse', warehouseLocation: 'Araria, Bihar', availableCapacity: '788.00 MT', totalCapacity: '988.00 MT', price: '₹0.3', bagSize: '/25 kg bag/day', img: 'https://s3-alpha-sig.figma.com/img/eda3/a744/06b063ca426f3e1483290b1c01ebba1d?Expires=1717977600&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=qnUF-esk6fgw6mCHmHbonA4jrCEN0hy~FGvrxZGovqThJL1cRPzmqCrrTDPzoeDPq07Q1MlyXgjttu4JZ4recJmlfLVTqYI14ZitRvTln7UYpEiY89DZTJeZ0Eq3j3H439VK55JIUYJQ~yK4HJODIAnzl117QoKm-48BiY3rsx4aF-WJ4AW5HwAvUmkN-gA8bx9ByYZ5KbJqQGpWAbHa4W0BlXNiyjx8uO~NOsFwgIikqyC0pAItO6rYOsP7xrikfHtyVX7z8GbLvpIGyk7p6FVyA6z3PH-4vFsWvgschlNE3dOsElAxNFiedMWnCkj1mPSXowtxFdzW3~pMLj8xJw__', transportCharge: '+₹5/km transport charge' },
  //     { warehouseName: 'Janko warehouse', warehouseLocation: 'Araria, Bihar', availableCapacity: '788.00 MT', totalCapacity: '988.00 MT', price: '₹0.3', bagSize: '/25 kg bag/day', img: 'https://s3-alpha-sig.figma.com/img/eda3/a744/06b063ca426f3e1483290b1c01ebba1d?Expires=1717977600&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=qnUF-esk6fgw6mCHmHbonA4jrCEN0hy~FGvrxZGovqThJL1cRPzmqCrrTDPzoeDPq07Q1MlyXgjttu4JZ4recJmlfLVTqYI14ZitRvTln7UYpEiY89DZTJeZ0Eq3j3H439VK55JIUYJQ~yK4HJODIAnzl117QoKm-48BiY3rsx4aF-WJ4AW5HwAvUmkN-gA8bx9ByYZ5KbJqQGpWAbHa4W0BlXNiyjx8uO~NOsFwgIikqyC0pAItO6rYOsP7xrikfHtyVX7z8GbLvpIGyk7p6FVyA6z3PH-4vFsWvgschlNE3dOsElAxNFiedMWnCkj1mPSXowtxFdzW3~pMLj8xJw__', transportCharge: '+₹5/km transport charge' },
  //     { warehouseName: 'Janko warehouse', warehouseLocation: 'Araria, Bihar', availableCapacity: '788.00 MT', totalCapacity: '988.00 MT', price: '₹0.3', bagSize: '/25 kg bag/day', img: 'https://s3-alpha-sig.figma.com/img/eda3/a744/06b063ca426f3e1483290b1c01ebba1d?Expires=1717977600&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=qnUF-esk6fgw6mCHmHbonA4jrCEN0hy~FGvrxZGovqThJL1cRPzmqCrrTDPzoeDPq07Q1MlyXgjttu4JZ4recJmlfLVTqYI14ZitRvTln7UYpEiY89DZTJeZ0Eq3j3H439VK55JIUYJQ~yK4HJODIAnzl117QoKm-48BiY3rsx4aF-WJ4AW5HwAvUmkN-gA8bx9ByYZ5KbJqQGpWAbHa4W0BlXNiyjx8uO~NOsFwgIikqyC0pAItO6rYOsP7xrikfHtyVX7z8GbLvpIGyk7p6FVyA6z3PH-4vFsWvgschlNE3dOsElAxNFiedMWnCkj1mPSXowtxFdzW3~pMLj8xJw__', transportCharge: '+₹5/km transport charge' },
  // ]

  // const navigation = useNavigation<NavigationProp<Record<string, object>>>();

  return (
    <View style={styles.container}>
      <View
        style={{
          borderWidth: 1,
          borderRadius: 8,
          borderColor: '#707371',
          justifyContent: 'space-between',
          width: '90%',
          marginHorizontal: '5%',
          margin: 16,
          height: 56,
          flexDirection: 'row',
          alignItems: 'center',
        }}>
        <View style={{flexDirection: 'row', alignItems: 'center'}}>
          <TouchableOpacity
            style={{marginLeft: 20, marginRight: 8}}
            onPress={() => navigation.goBack()}>
            <Back />
          </TouchableOpacity>
          <View>
            <Text style={[textStyles.headingH8, {color: 'black'}]}>
              {addr.State}, {addr.city}
            </Text>
            <Text style={textStyles.bodyB4}>27 Apr, Tues</Text>
          </View>
        </View>
        <TouchableOpacity
          style={{marginRight: 8}}
          onPress={() => navigation.goBack()}>
          <Edit />
          <Text style={textStyles.bodyB4}>Edit</Text>
        </TouchableOpacity>
      </View>
      <View
        style={{
          flexDirection: 'row',
          width: '90%',
          marginHorizontal: '5%',
          marginBottom: 24,
        }}>
        <TouchableOpacity
          style={{
            borderWidth: 1,
            height: 32,
            alignItems: 'center',
            justifyContent: 'space-evenly',
            borderRadius: 8,
            borderColor: '#707371',
            flexDirection: 'row',
            width: 96,
          }}>
          <Text style={[textStyles.uiText, {lineHeight: 20}]}>Sort by</Text>
          <View>
            <ArrowSwap />
          </View>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => navigation.navigate('Filter')}
          style={{
            borderWidth: 1,
            height: 32,
            justifyContent: 'space-evenly',
            alignItems: 'center',
            borderRadius: 8,
            borderColor: '#707371',
            flexDirection: 'row',
            width: 88,
            marginLeft: 20,
          }}>
          <Text style={[textStyles.uiText, {lineHeight: 20}]}>Filters</Text>
          <View>
            <Filter />
          </View>
        </TouchableOpacity>
        <TouchableOpacity
          style={{
            borderWidth: 1,
            height: 32,
            alignItems: 'center',
            borderRadius: 8,
            borderColor: '#707371',
            flexDirection: 'row',
            width: 100,
            marginLeft: 20,
            justifyContent: 'space-evenly',
          }}>
          <Text style={[textStyles.uiText, {lineHeight: 20}]}>Ratings</Text>
          <View>
            <Dropdown />
          </View>
        </TouchableOpacity>
      </View>
      <View style={{justifyContent: 'center', alignItems: 'center'}}>
        <Text style={[textStyles.headingH6, {color: 'black'}]}>
          Showing warehouses in Maharashtra
        </Text>
      </View>
      <View style={{padding: 16, height: '76.5%'}}>
        <ScrollView>
          {warehouses.map((item, index) => (
            <View
              key={index}
              style={{
                width: 328,
                height: 'auto',
                borderRadius: 8,
                backgroundColor: '#FFFFFF',
                marginBottom: 16,
              }}>
              <View
                style={{
                  width: 328,
                  height: 172,
                  backgroundColor: 'brown',
                  borderTopLeftRadius: 8,
                  borderTopRightRadius: 8,
                }}>
                <Image
                  source={{uri: item.main_photo[0]}}
                  style={{
                    width: '100%',
                    height: '100%',
                    borderTopLeftRadius: 8,
                    borderTopRightRadius: 8,
                  }}></Image>
              </View>
              <TouchableOpacity
                onPress={() =>
                  navigation.navigate('WarehouseDetails', {
                    warehouseLocation: '',
                    WarehouseName: item.warehouse_name,
                    availableCapacity: item.remainingCapacity,
                    totalCapacity: item.total_capacity,
                    price: parseInt('100'),
                    bagSize: parseInt(item.Commodity[0].weight),
                    transportCharge: parseInt('100'),
                  })
                }
                style={{
                  width: 328,
                  height: 160,
                  borderBottomLeftRadius: 8,
                  borderBottomRightRadius: 8,
                  paddingHorizontal: 8,
                  paddingVertical: 12,
                  flexDirection: 'column',
                  justifyContent: 'space-evenly',
                }}>
                <View>
                  <Text style={[textStyles.headingH6_5, {color: 'black'}]}>
                    {item.warehouse_name}
                  </Text>
                </View>
                <View style={{flexDirection: 'row', alignItems: 'center'}}>
                  <View style={{padding: 5}}>
                    <Location />
                  </View>
                  <Text
                    style={[
                      textStyles.bodyB3,
                      {width: 58, color: 'black'},
                    ]}>{`${item.landmark}, ${item.locality_area}`}</Text>
                </View>
                <View>
                  <Text style={textStyles.bodyB4}>
                    {item.remainingCapacity}MT Available capacity
                  </Text>
                </View>
                <View style={{alignItems: 'flex-end'}}>
                  {/* <View style={{ flexDirection: 'row', marginBottom: 4 }} ><Text style={[textStyles.headingH7, { color: 'black' }]}>₹{item.Commodity[0].price_perday}</Text><Text style={[textStyles.bodyB4, { color: 'black' }]}>/{item.Commodity[0].weight} bag/day</Text></View> */}
                  {/* <View ><Text style={textStyles.bodyB4}>₹{item.Commodity[0].price_perday}</Text></View> */}
                </View>
              </TouchableOpacity>
            </View>
          ))}
        </ScrollView>
      </View>
    </View>
  );
};

export default SearchResult;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F7F7',
  },
});
