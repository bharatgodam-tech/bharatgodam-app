import React, { useEffect, useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { TouchableOpacity } from 'react-native-gesture-handler';
import { NativeStackScreenProps } from 'react-native-screens/lib/typescript/native-stack/types';
import ArrowSwap from '../../assets/ArrowSwap';
import Back from '../../assets/Back';
import Dropdown from '../../assets/Dropdown';
import Edit from '../../assets/Edit';
import Filter from '../../assets/Filter';
import Location from '../../assets/Location';
import textStyles from '../../components/textStyles';
import Layout from '../../layouts/layout';
import { Warehouse } from '../../types/entities';
import { RootStackParamList } from '../../types/navigationTypes';
import { NavigationData } from './SearchWarehouse';
//   import HeartIcon from '../../assets/add-fav';
import HeartIcon from '../../assets/add-fav';
import Star from '../../assets/Star';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useTranslation} from 'react-i18next';
import { useSelector } from 'react-redux';
import { RootState } from '../../redux/store';
import { searchWarehousesForFarmer } from '../../service/api';
import Toast from 'react-native-toast-message';

type SearchScreenProps = NativeStackScreenProps<
  RootStackParamList,
  'SearchResult'
>;

function calculateCostPerBagPerDay(
  warehouse: Warehouse,
  bookingdata: NavigationData,
): number {
  const selectedCommodity = warehouse.Commodity.find(
    commodity => commodity.name === bookingdata.SelectedCommodity,
  );
  if (!selectedCommodity) {
    // console.error('Commodity not found in the warehouse');
    return 0;
  }
  const bagWeight = parseFloat(bookingdata.SelectedBagsize!.split(' ')[0]);
  const pricePerDay = selectedCommodity.price_perday.find(
    price => parseFloat(price.weight) === bagWeight,
  );
  if (!pricePerDay) {
    console.error('Price per day not found for the selected bag size');
    return 0;
  }

  return pricePerDay.price;
}

const filterWarehousesByBagSize = (
  warehouses: Warehouse[] | null | undefined,
  commodityName: string,
  desiredBagSize: string,
): Warehouse[] => {
  if (!warehouses || !Array.isArray(warehouses)) return [];
  return warehouses.filter(warehouse =>
    warehouse.Commodity.some(
      commodity =>
        commodity.name === commodityName &&
        commodity.price_perday.some(
          price => price.weight === desiredBagSize.split(' ')[0],
        ),
    ),
  );
};

const SearchResult: React.FC<SearchScreenProps> = ({ route, navigation }) => {
  const { addr, Bookingdata } = route?.params;
  const [filteredWarehouses, setFilteredWarehouses] = useState([])
 
  const handleRating = (option: string) => {
    console.log(option);
    let sortedData;
    if (option === t('3 star')) {
      // console.log('h');
      // console.log(filteredWarehouses.filter((item)=>item.avgRating));
      sortedData = filteredWarehouses.filter(
        item => item.avgRating && item.avgRating >= 3 && item.avgRating < 4,
      );
    } else if (option === t('4 star')) {
      sortedData = [
        ...filteredWarehouses.filter(
          item => item.avgRating && item.avgRating >= 4 && item.avgRating < 5,
        ),
      ];
    } else if (option === t('5 star')) {
      sortedData = [
        ...filteredWarehouses.filter(
          item => item.avgRating && item.avgRating == 5,
        ),
      ];
    }
    setSortedWarehouses(sortedData);
    settogglesort(false);
    setRating(!Rating);
  };

  const renderDropdownOptions = (option: string) => {
    return (
      <TouchableOpacity
        style={styles.dropDownOptions}
        onPress={() => handleSort(option)}>
        <Text style={styles.dropDownText}>{option}</Text>
      </TouchableOpacity>
    );
  };

  const renderRatings = (option: string) => {
    return (
      <TouchableOpacity
        style={styles.dropDownOptions}
        onPress={() => handleRating(option)}>
        <Text style={styles.dropDownText}>{option}</Text>
      </TouchableOpacity>
    );
  };

  function formatDate(date: Date): string {
    const day = date.getDate();
    const month = date.toLocaleString('en-US', { month: 'short' });
    const weekDay = date.toLocaleString('en-US', { weekday: 'short' });

    return `${day} ${month}, ${weekDay}`;
  }

  const today = new Date();
  // const filteredWarehouses = filterWarehousesByBagSize(
  //   warehouses,
  //   Bookingdata?.SelectedCommodity!,
  //   Bookingdata?.SelectedBagsize!,
  // );
  const {t} = useTranslation();
  const [sortedWarehouses, setSortedWarehouses] = useState(filteredWarehouses);
  const [togglesort, settogglesort] = useState(false);
  const [Rating, setRating] = useState(false);
  const [warehouses, setWarehouse] = useState([]);
  const facilities = useSelector((state: RootState) => state.user.facilities);

  const rangeOptions = [
    t('Cost : Low to high'),
    t('Cost : High to low'),
    t('Highest User Ratings'),
  ];

  const handleSort = (option: string) => {
    let sortedData;

    if (option === 'Cost : Low to high') {
      sortedData = [...filteredWarehouses].sort(
        (a, b) =>
          calculateCostPerBagPerDay(a, Bookingdata!) -
          calculateCostPerBagPerDay(b, Bookingdata!),
      );
    } else if (option === 'Cost : High to low') {
      sortedData = [...filteredWarehouses].sort(
        (a, b) =>
          calculateCostPerBagPerDay(b, Bookingdata!) -
          calculateCostPerBagPerDay(a, Bookingdata!),
      );
    } else if (option === 'Highest User Ratings') {
      sortedData = [...filteredWarehouses.filter(item => item.avgRating)].sort(
        (a, b) => b.avgRating - a.avgRating,
      );
    }

    setSortedWarehouses(sortedData!);
    settogglesort(false); // Close dropdown after sorting
  };

  const [favorites, setFavorites] = useState([]); // Store favorite warehouses
  const getWarehouses = async () => {
    try {
      const warehouses = await searchWarehousesForFarmer(
        Bookingdata.city,
        Bookingdata?.numberOfBags,
        Bookingdata?.State,
        facilities?.length > 0 ? facilities?.join(',') : null,
      );
      let temp = [...warehouses]
      // temp = temp.filter(wh => wh.Commodity.filter(com => com.name === Bookingdata?.SelectedCommodity))
      temp = temp.filter(wh =>
        wh.Commodity?.some(com => com?.name?.toLowerCase() === Bookingdata?.SelectedCommodity?.toLowerCase())
      );
      // temp = temp.filter(item => item?.bags?.includes(SelectedBagsize))
    
      // console.log('[whs]' ,JSON.stringify(temp))
      setWarehouse(temp);
    } catch (error: any) {
      const errorMessage =
        error.response?.data?.error ||
        'No warehouses found.';

      Toast.show({
        type: 'error',
        text2: errorMessage,
      });

      console.error('Search Error:', errorMessage, error);
    }
  };
  useEffect(() => {
    getWarehouses();
    getFavorites(); // Fetch favorites when component mounts
  }, [facilities, Bookingdata]);

  const handleToggleFavorite = async ( warehouse, Bookingdata, simmilarWarehouses) => {
    try {
      const warehouseData = { warehouse, Bookingdata, simmilarWarehouses };
      
      // Fetch stored favorites from AsyncStorage
      const storedFavorites = await AsyncStorage.getItem('favorites');
      let favorites = storedFavorites ? JSON.parse(storedFavorites) : [];
  
      // Check if warehouse is already in favorites
      const isFavorite = favorites.some(item => item.warehouse._id === warehouse._id);
     
      // console.log(isLiked, isFavorite);

      if (isFavorite) {
        // Remove the warehouse if it's already in favorites
        
        favorites = favorites.filter(item => item.warehouse._id !== warehouse._id);
      } else {
        console.log('pushedx')
        // Add the warehouse if it's not already in favorites
        favorites.push(warehouseData);
      }
  
      // Save the updated list back to AsyncStorage
      await AsyncStorage.setItem('favorites', JSON.stringify(favorites));
  
      // await AsyncStorage.setItem('favorites', JSON.stringify([]));
      // Refresh the list of favorites
      getFavorites();

    } catch (error) {
      console.error('Error toggling favorite:', error);
    }
  };
  
  const getFavorites = async () => {
    try {
      // Fetch existing favorites from AsyncStorage
      const storedFavorites = await AsyncStorage.getItem('favorites');
      console.log('storedFavorites', storedFavorites)
      if (storedFavorites) {
        setFavorites(JSON.parse(storedFavorites)); // Update state with fetched favorites
      }
    } catch (error) {
      console.error('Error fetching favorites:', error);
    }
  };
  
  useEffect(() => {
    setFilteredWarehouses(warehouses)
  }, [warehouses])

  useEffect(() => {
    setSortedWarehouses(filteredWarehouses)
  }, [filteredWarehouses])
  // console.log('[filteredWarehouses]', filteredWarehouses);
  console.log('[sortedWarehouses]', JSON.stringify(sortedWarehouses));

  return (
    <Layout>
      <View style={styles.container}>
        <View style={styles.headerContainer}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <TouchableOpacity
              style={{ marginLeft: 20, marginRight: 8 }}
              onPress={() => navigation.goBack()}>
              <Back />
            </TouchableOpacity>
            <View>
              <Text style={[textStyles.headingH8, { color: 'black' }]}>
                {addr}
              </Text>
              <Text style={textStyles.bodyB4}>{formatDate(today)}</Text>
            </View>
          </View>
          <TouchableOpacity
            style={{ marginRight: 8 }}
            onPress={() => navigation.goBack()}>
            <Edit />
            <Text style={textStyles.bodyB4}>Edit</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.filtersContainer}>
          <TouchableOpacity
            style={styles.sortBy}
            onPress={() => {
              settogglesort(!togglesort);
            }}>
            <Text style={[textStyles.uiText, { lineHeight: 20 }]}>{t("SortBy")}</Text>
            <View>
              <ArrowSwap />
            </View>
          </TouchableOpacity>
          {togglesort && (
            <View style={[styles.dropDownOptionsContainer]}>
              {rangeOptions.map(option => renderDropdownOptions(option))}
            </View>
          )}
          <TouchableOpacity
            onPress={() => navigation.navigate('Filter')}
            style={styles.filters}>
            <Text style={[textStyles.uiText, { lineHeight: 20 }]}>{t("Filters")}</Text>
            <View>
              <Filter />
            </View>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => {
              settogglesort(false);
              setRating(!Rating);
            }}
            style={styles.ratings}>
            <Text style={[textStyles.uiText, { lineHeight: 20 }]}>{t("Ratings")}</Text>
            <View>
              <Dropdown />
            </View>
          </TouchableOpacity>
          {Rating && (
            <View style={[styles.RatingsContainer]}>
              {[3, 4, 5].map(option => renderRatings(t(`${option} star`)))}
            </View>
          )}
        </View>
        <View style={styles.resultListTitle}>
          <Text style={[textStyles.headingH6, { color: 'black' }]}>
          {t("Showing warehouses in .....")} {addr?.split(',')[0]}
          </Text>
        </View>
        <View style={{ padding: 16, height: '76.5%', zIndex: -10 }}>
          <ScrollView>
            {warehouses && filteredWarehouses.length > 0 ? (
              sortedWarehouses.map((item, index) => {
                // console.log('Warehouses :', warehouses);
                const isFavorite = favorites.some(fav => {
                  const isMatch = fav.warehouse._id === item._id;
                  // console.log(fav.warehouse._id === item._id);
                  return isMatch;
                });
                
                const firstCommodity = item.Commodity[0];
                return (
                  <View key={index} style={styles.warehouseCard}>
                    <View style={styles.warehouseImageContainer}>
                      <Image
                        source={{uri: item.main_photo[0]}}
                        style={styles.warehouseImage}
                      />
                      <View style={styles.addToFavIcon}>
                        <TouchableOpacity style={{borderRadius: 50, backgroundColor: isFavorite ? 'red' : 'black'}} onPress={() => {handleToggleFavorite( 
                          item, Bookingdata, filteredWarehouses,
                        )}}>
                          <HeartIcon />
                        </TouchableOpacity>
                      </View>
                    </View>
                    <TouchableOpacity
                      key={index + 1}
                      onPress={() =>
                        navigation.navigate('WarehouseDetails', {
                          warehouse: item,
                          Bookingdata: Bookingdata,
                          simmilarWarehouses: filteredWarehouses,
                        })
                      }
                      style={styles.warehouseDetailsContainer}>
                      <View style={styles.titleContainer}>
                        <Text
                          style={[textStyles.headingH6_5, {color: 'black'}]}>
                          {item.warehouse_name}
                        </Text>
                        <View style={styles.ratingContainer}>
                          <Star height={16} width={16} />
                          <Text>{item.avgRating || 3.5}</Text>
                        </View>
                      </View>
                      <View style={styles.locationContainer}>
                        <View style={{padding: 5}}>
                          <Location />
                        </View>
                        <Text
                          style={[
                            textStyles.bodyB3,
                            {color: 'black', marginLeft: 6},
                          ]}>{`${item.locality_area},\n${item.city},`}</Text>
                      </View>
                      <View>
                        <Text style={textStyles.bodyB4}>
                          {item.remainingCapacity}MT Available capacity
                        </Text>
                      </View>
                      <View style={{alignItems: 'flex-end'}}>
                        <View style={{flexDirection: 'row', marginBottom: 4}}>
                          <Text
                            style={[textStyles.headingH7, {color: 'black'}]}>
                            ₹{calculateCostPerBagPerDay(item, Bookingdata!)}
                          </Text>
                          <Text style={[textStyles.bodyB4, {color: 'black'}]}>
                            /{firstCommodity ? firstCommodity.weight : '15'}{' '}
                            bag/day
                          </Text>
                        </View>
                        <View>
                          {/* <Text style={textStyles.bodyB4}>
                              {'+₹ 5/km transport charge'}
                            </Text> */}
                        </View>
                      </View>
                    </TouchableOpacity>
                  </View>
        );
              })
        ) : (
        <View>
          <Text style={styles.noWarehouse}>
          {t("No_Warehouse_found")}
          </Text>
        </View>
            )}
      </ScrollView>
    </View>
      </View >
    </Layout >
  );
};

export default SearchResult;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F7F7',
  },
  headerContainer: {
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
  },
  filtersContainer: {
    flexDirection: 'row',
    width: '90%',
    marginHorizontal: '5%',
    marginBottom: 24,
    justifyContent: 'space-between',
  },
  sortBy: {
    borderWidth: 1,
    height: 32,
    alignItems: 'center',
    justifyContent: 'space-evenly',
    borderRadius: 8,
    borderColor: '#707371',
    flexDirection: 'row',
    width: 100,
    // marginRight: 70,
  },
  filters: {
    borderWidth: 1,
    height: 32,
    justifyContent: 'space-evenly',
    alignItems: 'center',
    borderRadius: 8,
    borderColor: '#707371',
    flexDirection: 'row',
    width: 88,
    marginLeft: 20,
  },
  ratings: {
    borderWidth: 1,
    height: 32,
    alignItems: 'center',
    borderRadius: 8,
    borderColor: '#707371',
    flexDirection: 'row',
    width: 100,
    marginLeft: 20,
    justifyContent: 'space-evenly',
  },
  resultListTitle: {
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 12,
    zIndex: -10,
  },
  warehouseCard: {
    width: '99%',
    height: 'auto',
    borderRadius: 8,
    backgroundColor: '#FFFFFF',
    marginBottom: 16,
  },
  warehouseImageContainer: {
    width: '99%',
    height: 200,
    backgroundColor: 'brown',
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
  },
  warehouseImage: {
    width: '100%',
    height: '100%',
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
  },
  warehouseDetailsContainer: {
    width: '99%',
    height: 160,
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 12,
    flexDirection: 'column',
    justifyContent: 'space-evenly',
  },
  noWarehouse: {
    textAlign: 'center',
  },
  addToFavIcon: { position: 'absolute', right: 15, top: 15 },
  ratingContainer: { marginLeft: 6, flexDirection: 'row' },
  titleContainer: { flexDirection: 'row' },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
  },
  dropDownOptions: {
    width: '80%',
    justifyContent: 'flex-start',
    marginVertical: 6,
  },
  dropDownText: {
    fontFamily: 'NotoSerif-Regular',
    color: 'black',
    fontSize: 14,
    marginLeft: 16,
  },
  dropDownOptionsContainer: {
    backgroundColor: 'white',
    width: '69%',
    zIndex: 1,
    position: 'absolute',
    top: '110%',
    // height: '500%',
    //right: 0,
    marginRight: 10,
    paddingVertical: 1,
    borderColor: '#989E9A',
    borderWidth: 1,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 5, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
  },
  RatingsContainer: {
    backgroundColor: 'white',
    width: '29%',
    zIndex: 1,
    position: 'absolute',
    top: '110%',
    height: '310%',
    right: -10,
    marginRight: 10,
    paddingVertical: 1,
    borderColor: '#989E9A',
    borderWidth: 1,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 5, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
  },
});
