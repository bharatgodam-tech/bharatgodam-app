import {
  Dimensions,
  FlatList,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useEffect, useState, useCallback, useMemo} from 'react';
import HeaderComponent from '../../components/Header';
import Searching from '../../assets/Searching';
import {getLoanRequests} from '../../service/api';
import Dropdown_btn from '../../components/Dropdown_btn';
import CustomModal from '../../components/LoadingModal';
import Table from '../../components/Admin_Table';
import Prev from '../../assets/Prev';
import Next from '../../assets/Next';
import { convertDate, formaLoanDate } from '../../utils/date';
import { useTranslation } from 'react-i18next';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { RefreshControl, ScrollView as RNScrollView } from 'react-native';

const height = Dimensions.get('window').height;

const LoanRequestsTabel = () => {
  const {t} = useTranslation();  
  const [search, setSearch] = useState('');
  const [data, setData] = useState<(string | boolean | React.ReactNode)[][]>([]);
  const [Staticdata, setStaticData] = useState<(string | boolean | React.ReactNode)[][]>([]);
  const [back, setBack] = useState(false);
  const [front, setFront] = useState(true);
  const [min, setMin] = useState(0);
  const [max, setMax] = useState(10);
  const [reload, setReload] = useState(true);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [cachedData, setCachedData] = useState<(string | boolean | React.ReactNode)[][] | null>(null);
  const [filteredData, setFilteredData] = useState(Staticdata);

  const CACHE_KEY = 'loan_requests_cache';
  const CACHE_DURATION = 2 * 60 * 1000; // 2 minutes cache

  const saveToCache = async (data: any[]) => {
    try {
      const cacheData = {
        data: data,
        timestamp: Date.now(),
      };
      await AsyncStorage.setItem(CACHE_KEY, JSON.stringify(cacheData));
    } catch (error) {
      console.error('Error saving to cache:', error);
    }
  };

  const getFromCache = async (): Promise<any[] | null> => {
    try {
      const cached = await AsyncStorage.getItem(CACHE_KEY);
      if (cached) {
        const cacheData = JSON.parse(cached);
        const now = Date.now();
        if (now - cacheData.timestamp < CACHE_DURATION) {
          return cacheData.data;
        } else {
          // Cache expired, remove it
          await AsyncStorage.removeItem(CACHE_KEY);
        }
      }
      return null;
    } catch (error) {
      console.error('Error reading from cache:', error);
      return null;
    }
  };

  // Helper function to transform raw API data into table format
  const transformDataForTable = (rawData: any[]) => {
    return rawData.map(item => [
      item.userName,
      item.warehouseName,
      item.bookingId?.warehouse,
      item.bookingId?.Commodity?.map((commodity: any) => commodity.name),
      formaLoanDate(item?.bookingId?.fromDate),
      formaLoanDate(item?.bookingId?.toDate),
      item?.bookingId?.totalWeight + ' MT',
      item?.bookingId?.noOfBags,
      item?.bookingId?.bagSize.replace(' kg bag', '') +' Bag',
      '₹' + item.loanAmount?.toLocaleString(),
      <Dropdown_btn onSelect={(selectedOption) => {
        console.log(selectedOption, item._id);
      }} options={['Verify', 'Reject']} title={item.status.isLoanApproved
        ? 'Accepted'
        : item.status.isLoanRejected
        ? 'Rejected'
        : 'Pending'} bgcolor={item.status.isLoanApproved ? 'green' : item.status.isLoanRejected?'rgba(255, 32, 32, 1)':'#0C447D'} dropdown={false}/>,
      item._id,
    ]);
  };


  const fetchLoanRequests = async () => {
    try {
      const response = await getLoanRequests();
      setData(response.data);
    } catch (error) {
      console.log('🚀 ~ fetchLoanRequests ~ error:', error);
    }
  };


  const updatePageData = (start: number, end: number, dataSource: (string | boolean | React.ReactNode)[][]) => {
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
    const source = filteredData;
    if (max >= source.length) return;
  
    const newMin = max;
    const newMax = Math.min(max + 10, source.length);
    updatePageData(newMin, newMax, source);
  };
  
  const handlePrev = () => {
    const source = filteredData;
    if (min === 0) return;
  
    const newMax = min;
    const newMin = Math.max(0, min - 10);
    updatePageData(newMin, newMax, source);
  };

  const headings = [
    t('Name'),
    t('Warehouse name'),
    t('Warehouse ID'),
    t('Commodity'),
    t('Start date'),
    t('End date'),
    t('Total weight'),
    t('No. of bags'),
    t('Bag size'),
    t('Loan amount'),
    t('status'),
  ]

  const getData = async (forceRefresh = false) => {
    try {
      setLoading(true);

      // Check cache first unless force refresh
      if (!forceRefresh) {
        const cached = await getFromCache();
        if (cached) {
          console.log('Using cached loan requests data');
          const tableData = transformDataForTable(cached);
          const max = tableData.length >= 10 ? 10 : tableData.length;
          const condition = tableData.length >= 10;
          setFront(condition);
          setMax(max);
          setMin(0);
          setStaticData(tableData);
          setData(tableData.slice(0, max));
          setFilteredData(tableData);
          setReload(false);
          setLoading(false);
          return;
        }
      }

      // Fetch from API if no cache or force refresh
      console.log('Fetching loan requests from API');
      let temp = await getLoanRequests();
      
      // Save raw API data to cache
      await saveToCache(temp.data);
      
      // Transform data for table display
      const tempy = transformDataForTable(temp.data);

      const max = tempy.length >= 10 ? 10 : tempy.length;
      const condition = tempy.length >= 10;
      setFront(condition);
      setMax(max);
      setMin(0)
      setStaticData(tempy);
      setData(tempy.slice(0, max));
      setFilteredData(tempy);
      setReload(false);
    } catch (error) {
      console.error('[getLoanRequests-error]', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getData();
  }, []);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await getData(true); // Force refresh
    setRefreshing(false);
  }, []);

  const formatDate = (dateNumber: number) => {
    const dateString = dateNumber.toString();
    const year = dateString.substring(0, 4);
    const month = dateString.substring(4, 6);
    const day = dateString.substring(6, 8);
    return `${day}-${month}-${year}`;
  };
  return (
    <SafeAreaView style={styles.safeArea}>
      <HeaderComponent title="Loan requests" />
      <ScrollView
        style={styles.container}
        contentContainerStyle={{alignItems: 'center'}}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }>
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
          heading={headings}
          data={data}
          commodity={3}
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
            {t("Showing")} {min + 1} {t("to")} {max} {t("of")} {filteredData.length}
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
      </ScrollView>
    </SafeAreaView>
  );
};

export default LoanRequestsTabel;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fff',
  },
  container: {
    flex: 1,
    backgroundColor: 'white',
    //paddingLeft: 18,
  },
  cellContainer: {
    width: 110,
    height: 60,
    justifyContent: 'center',
  },
  filterContainer: {
    height: height * 0.06,
    width: '90%',
    marginVertical: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  searchContainer: {
    width: '40%',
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
    width: '30%',
    height: '100%',
    borderWidth: 1,
    borderRadius: 8,
    borderColor: '#707371',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  navigationContainer: {
    width: '90%',
    height: height * 0.15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  navButton: {
    width: '10%',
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
  lstContainer: {
    margin: 10,
  },
  row: {
    flexDirection: 'row',
    // borderBottomWidth: 1,
    // borderColor: '#ccc',
    paddingVertical: 10,
  },
  headerRow: {
    backgroundColor: '#F7F7F7',
  },
  cell: {
    paddingHorizontal: 10,
    // textAlign: 'center',
    minWidth: 100,
    justifyContent: 'center',
    fontFamily: 'NotoSerif-Regular',
    fontSize: 14,
    lineHeight: 21,
  },
  headerCell: {
    paddingHorizontal: 10,
    minWidth: 100,
    fontFamily: 'Poppins-SemiBold',
    fontSize: 14,
  },
  statusBadge: {
    paddingHorizontal: 10,
    marginVertical: 5,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  accepted: {
    backgroundColor: '#28a745',
    paddingHorizontal: 10,
    marginVertical: 12,
    borderRadius: 8,
    justifyContent: 'center',
  },
  rejected: {
    backgroundColor: '#FF5858',
    paddingHorizontal: 12,
    marginVertical: 12,
    borderRadius: 8,
    justifyContent: 'center',
  },
  statusText: {
    color: 'black',
    fontFamily: 'Poppins-SemiBold',
    fontSize: 14,
  },
  commotityContainer: {
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFE4F2',
    paddingHorizontal: 10,
  },
});

// Email: yanisem956@heweek.com
// Password: BharatGodam@123