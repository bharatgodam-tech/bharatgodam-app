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
import {warehouseApi} from '../../service/api';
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

  type TempEntry = [string, string, string, string, string, string];
  type Tempy = TempEntry[];

  let heading = ['Commodity', 'Bags', 'Added By', 'Archived', 'Active'];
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
  setMin(start);
  setMax(end);
  setData(dataSource.slice(start, end));

  setBack(start > 0);
  setFront(end < dataSource.length);
};


const handleSearch = () => {
  if (!search || search.trim() === '') {
    setFilteredData(Staticdata);
    updatePageData(0, 10, Staticdata);
    return;
  }

  const filtered = Staticdata.filter(item =>
    item.some(val =>
      String(val).toLowerCase().includes(search.toLowerCase())
    )
  );

  setFilteredData(filtered);
  updatePageData(0, 10, filtered);
};

  const handleNext = () => {
  const source = Staticdata;
  if (max >= source.length) return;

    const newMin = max;
    const newMax = Math.min(max + 10, filteredData.length);
    updatePageData(newMin, newMax, filteredData);
  };

const handlePrev = () => {
  const source = Staticdata;
  if (min === 0) return;

    const newMax = min;
    const newMin = Math.max(0, min - 10);
    updatePageData(newMin, newMax, filteredData);
  };

  const getData = async () => {
    setLoading(true);
    setError(null);
    try {
      let temp = await warehouseApi.getAllWarehousesForOwner();
      let tempy: Tempy = [];
      temp &&
        temp.forEach(warehouse => {
          warehouse.Commodity.forEach(commodity => {
            const bagSizes = commodity.price_perday
              .map(price => `${price.weight.split(' ')[0]} kg`)
              .join(', '); // Creates something like "25kg, 50kg, 75kg"

            tempy.push([
              commodity.name,
              bagSizes || 'No bag info',
              warehouse.warehouse_name || 'Unknown',
              warehouse.isArchived ? 'Yes' : 'No',
              warehouse.isActive ? 'Yes' : 'No',
              warehouse._id,
            ]);
          });
        });
      setStaticData(tempy);
      setFilteredData(tempy); // Sync filteredData with Staticdata
      const max = tempy.length >= 10 ? 10 : tempy.length;
      setMax(max);
      setFront(tempy.length > 10);
      setData(tempy.slice(0, max));
    } catch (error) {
      console.error(error);
      setError('Failed to fetch data');
    } finally {
      setLoading(false);
      setReload(false);
    }
  };

  useEffect(() => {
    getData();
  }, [route.params]);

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
            {Staticdata.length}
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
