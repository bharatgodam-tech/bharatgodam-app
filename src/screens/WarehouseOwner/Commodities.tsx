import React, {useEffect, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {
  Dimensions,
  Modal,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import {ScrollView} from 'react-native-gesture-handler';
import {SafeAreaView} from 'react-native-safe-area-context';
import {NativeStackScreenProps} from 'react-native-screens/lib/typescript/native-stack/types';
import Next from '../../assets/Next';
import Prev from '../../assets/Prev';
import Searching from '../../assets/Searching';
import HeaderComponent from '../../components/Header';
import HomeMenu from '../../components/HomeMenu';
import HomeNotification from '../../components/HomeNotification';
import CustomModal from '../../components/LoadingModal';
import Table from '../../components/Table';
import {getallCommodity, warehouseApi} from '../../service/api';
import {RootStackParamList} from '../../types/navigationTypes';

type WeighbridgeDetailsProps = NativeStackScreenProps<
  RootStackParamList,
  'Commodities'
>;

const height = Dimensions.get('window').height;

const CommodityDetails: React.FC<WeighbridgeDetailsProps> = ({
  route,
  navigation,
}) => {
  const variant = 'outbound';
  const [menu, setMenu] = useState<boolean>(false);
  const [notification, setNotification] = useState<boolean>(false);
  const [search, setSearch] = useState('');
  const [back, setBack] = useState(false);
  const [front, setFront] = useState(true);
  const [min, setMin] = useState(0);
  const [max, setMax] = useState(10);
  const [reload, setReload] = useState(true);
  const [loading, setLoading] = useState(false);
  const {t, i18n} = useTranslation();
  const [error, setError] = useState<string | null>(null);

  type TempEntry = [string, string, string, string];
  type Tempy = TempEntry[];

  let heading = ['Commodity', 'Bag Sizes', 'Added By', 'Archived'];
  const [Staticdata, setStaticData] = useState<
    (string | boolean | undefined)[][]
  >([]);
  const [data, setData] = useState<(string | boolean | undefined)[][]>([]);
  const [filteredData, setFilteredData] = useState<(string | boolean | undefined)[][]>([]);
  const handleMenu = () => {
    setMenu(!menu);
  };
  const handleNotification = () => {
    setNotification(!notification);
  };
  // handle search logic here
  const updatePageData = (start, end, dataSource) => {
  console.log(`Commodities: Updating page data - start: ${start}, end: ${end}, total items: ${dataSource.length}`);
  
  setMin(start);
  setMax(end);
  
  const slicedData = dataSource.slice(start, end);
  console.log(`Commodities: Setting data with ${slicedData.length} items for display`);
  
  // Debug first item if available
  if (slicedData.length > 0) {
    console.log('Commodities: First item in current page data:', slicedData[0]);
  } else {
    console.log('Commodities: No data available for current page');
  }
  
  setData(slicedData);

  setBack(start > 0);
  setFront(end < dataSource.length);
  
  console.log(`Commodities: Pagination buttons - back: ${start > 0}, front: ${end < dataSource.length}`);
};


const handleSearch = () => {
  console.log('Commodities: Search triggered with query:', search);
  
  if (!search || search.trim() === '') {
    console.log('Commodities: Empty search query, showing all data');
    setFilteredData(Staticdata);
    updatePageData(0, 10, Staticdata);
    return;
  }

  console.log('Commodities: Filtering data with search term:', search);
  console.log('Commodities: Total items before filtering:', Staticdata.length);
  
  const filtered = Staticdata.filter(item =>
    item.some(val =>
      String(val).toLowerCase().includes(search.toLowerCase())
    )
  );
  
  console.log('Commodities: Found', filtered.length, 'items after filtering');
  
  setFilteredData(filtered);
  updatePageData(0, 10, filtered);
};

  const handleNext = () => {
  console.log('Commodities: Next page button clicked');
  console.log('Commodities: Current pagination state - min:', min, 'max:', max, 'total items:', filteredData.length);
  
  const source = filteredData;
  if (max >= source.length) {
    console.log('Commodities: Already at the last page, nothing to do');
    return;
  }

  const newMin = max;
  const newMax = Math.min(max + 10, filteredData.length);
  console.log('Commodities: Moving to next page - newMin:', newMin, 'newMax:', newMax);
  
  updatePageData(newMin, newMax, filteredData);
};

const handlePrev = () => {
  console.log('Commodities: Previous page button clicked');
  console.log('Commodities: Current pagination state - min:', min, 'max:', max, 'total items:', filteredData.length);
  
  const source = filteredData;
  if (min === 0) {
    console.log('Commodities: Already at the first page, nothing to do');
    return;
  }

  const newMax = min;
  const newMin = Math.max(0, min - 10);
  console.log('Commodities: Moving to previous page - newMin:', newMin, 'newMax:', newMax);
  
  updatePageData(newMin, newMax, filteredData);
};

  const getData = async () => {
    console.log('Commodities: getData function called');
    setLoading(true);
    setError(null);
    try {
      console.log('Commodities: Fetching all commodities...');
      const commodities = await getallCommodity();
      
      // The response is now a list of commodities directly
      console.log('Commodities: API response received:', 
        commodities ? `Found ${commodities.length} commodities` : 'No commodities found or undefined response');
      
      // Log a sample commodity if available
      if (commodities && commodities.length > 0) {
        console.log('Commodities: Sample commodity structure:', {
          id: commodities[0]._id,
          name: commodities[0].name,
          bags: commodities[0].bags ? 
            `${commodities[0].bags.length} bag types` : 'No bag data',
          active: commodities[0].active
        });
      }
      
      let tempy: Tempy = [];
      console.log('Commodities: Processing commodities data...');
      
      if (commodities && commodities.length > 0) {
        commodities.forEach((commodity: any, index: number) => {
          console.log(`Commodities: Processing commodity ${index+1}/${commodities.length}: ${commodity.name || 'Unnamed'}`);
          
          if (!commodity.bags || !commodity.bags.length) {
            console.log(`Commodities: No bags data for commodity: ${commodity.name || 'Unnamed'}`);
            return;
          }
          
          const bagSizes = commodity.bags.map((bag: string) => {
            const match = bag.match(/^(\d+)(kg|MT|QT)$/i);
            if (match) {
              return `${match[1]}${t(match[2])}`;
            }
            return bag;
          }).join(', '); // Creates something like "25किलोग्राम, 50किलोग्राम, 75किलोग्राम"

          tempy.push([
            commodity.name,
            bagSizes || 'No bag info',
            'Admin', // Changed from 'System' to 'Admin' to better represent who added it
            'No', // No archive information available
          ]);
          
          console.log(`Commodities: Added commodity row: [${commodity.name}, ${bagSizes || 'No bag info'}, Admin, No]`);
        });
      } else {
        console.log('Commodities: No commodities found in the response');
      }
      
      console.log(`Commodities: Processed data - Found ${tempy.length} total commodity entries`);
      if (tempy.length > 0) {
        console.log('Commodities: First 3 entries:', tempy.slice(0, Math.min(3, tempy.length)));
      } else {
        console.log('Commodities: No commodity entries found');
      }
      
      setStaticData(tempy);
      setFilteredData(tempy); // Sync filteredData with Staticdata
      const max = tempy.length >= 10 ? 10 : tempy.length;
      setMax(max);
      setFront(tempy.length > 10);
      setData(tempy.slice(0, max));
      
      console.log(`Commodities: State updated - StaticData: ${tempy.length} items, displaying: ${tempy.slice(0, max).length} items`);
    } catch (error: any) {
      console.error('Commodities: Error fetching data:', error);
      if (error.response) {
        console.error('Commodities: API error response:', error.response.status, error.response.data);
      }
      setError('Failed to fetch data');
    } finally {
      setLoading(false);
      setReload(false);
      console.log('Commodities: getData function completed');
    }
  };

  useEffect(() => {
    console.log('Commodities: Component mounted or route params changed');
    console.log('Commodities: Route params:', route.params);
    getData();
    
    return () => {
      console.log('Commodities: Component unmounting');
    };
  }, [route.params]);

  // Add a useEffect for logging render state
  useEffect(() => {
    console.log('Commodities: Component state updated');
    console.log('Commodities: State values -', {
      dataLength: data.length,
      filteredDataLength: filteredData.length,
      staticDataLength: Staticdata.length,
      min,
      max,
      loading,
      error
    });
  }, [data, filteredData, Staticdata, min, max, loading, error]);

  return (
    <SafeAreaView style={styles.container}>
      <HeaderComponent title={t("Commodities")} />
      <ScrollView
        style={styles.container}
        contentContainerStyle={{alignItems: 'center', paddingRight: 10}}>
        <View style={styles.filterContainer}>
          <View style={styles.searchContainer}>
            <Searching />
            <TextInput
              style={styles.search}
              placeholder={t('Search')}
              placeholderTextColor={'#707371'}
              onChangeText={text => setSearch(text)}
              onSubmitEditing={handleSearch}
            />
          </View>
        </View>
        <CustomModal isVisible={loading} setIsVisible={setLoading} />
        
        {loading ? (
          null // Loading state handled by CustomModal
        ) : error ? (
          <Text style={{color: 'red', margin: 20}}>{error}</Text>
        ) : data.length === 0 ? (
          <View style={{
            padding: 20,
            alignItems: 'center',
            justifyContent: 'center',
            width: '90%',
            backgroundColor: '#f8f8f8',
            borderRadius: 8,
            marginVertical: 20
          }}>
            <Text style={{
              fontSize: 18,
              fontWeight: 'bold',
              color: '#333',
              marginBottom: 10,
              textAlign: 'center'
            }}>No commodities found.</Text>
            <Text style={{
              fontSize: 14,
              color: '#666',
              textAlign: 'center',
              marginBottom: 20
            }}>
              There are no commodities in the system.
              Please contact an administrator if you believe this is an error.
            </Text>
            <TouchableOpacity 
              style={{
                backgroundColor: '#0C447D',
                paddingVertical: 12,
                paddingHorizontal: 20,
                borderRadius: 8
              }}
              onPress={() => navigation.goBack()}>
              <Text style={{
                color: 'white',
                fontWeight: '600'
              }}>Go Back</Text>
            </TouchableOpacity>
          </View>
        ) : null}
        
        <Table
          height={height}
          heading={heading}
          data={data}
          commodity={4}
        />
        <View style={styles.navigationContainer}>
          <TouchableOpacity
            style={[
              {
                backgroundColor: back ? '#0C447D' : '#E0E1E1',
              },
              styles.navButton,
            ]}
            disabled={!back}
            onPress={handlePrev}>
            <Prev color={back && 'white'} />
          </TouchableOpacity>
          <Text style={styles.navText}>
            {t('showing')} {min + 1} {t('to')} {max} {t('of')}{' '}
            {filteredData.length}
          </Text>
          <TouchableOpacity
            style={[
              {
                backgroundColor: front ? '#0C447D' : '#E0E1E1',
              },
              styles.navButton,
            ]}
            disabled={!front}
            onPress={handleNext}>
            <Next color={!front && '#C1C4C2'} />
          </TouchableOpacity>
        </View>
        <Modal visible={menu} transparent={true}>
          <HomeMenu exitCallBack={handleMenu} />
        </Modal>
        <Modal visible={notification} transparent={true}>
          <HomeNotification exitCallBack={handleNotification} />
        </Modal>
      </ScrollView>
    </SafeAreaView>
  );
};

export default CommodityDetails;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  sortText: {
    color: 'white',
    fontFamily: 'NotoSerif-Regular',
    fontSize: 14,
    marginLeft: 5,
  },
  filterContainer: {
    height: height * 0.06,
    width: '90%',
    marginVertical: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  searchContainer: {
    width: '45%',
    height: '100%',
    borderWidth: 1,
    borderColor: '#707371',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  search: {
    width: '70%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 5,
    color: '#707371',
  },
  sortby: {
    width: '50%',
    height: '100%',
    borderWidth: 1,
    borderRadius: 8,
    borderColor: '#707371',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    backgroundColor: '#0C447D',
  },
  navigationContainer: {
    width: '90%',
    height: height * 0.15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  navButton: {
    width: 40,
    aspectRatio: 1,
    borderRadius: 100,
    alignItems: 'center',
    justifyContent: 'center',
  },
  navText: {
    flexGrow: 1,
    textAlign: 'center',
    color: 'black',
  },
});
