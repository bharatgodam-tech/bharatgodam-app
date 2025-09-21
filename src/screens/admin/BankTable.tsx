import React, { useCallback, useEffect, useState } from 'react';
import {
  Dimensions,
  Image,
  SafeAreaView,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Platform,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import Next from '../../assets/Next';
import Prev from '../../assets/Prev';
import Table from '../../components/Admin_Table';
import Dropdown_btn from '../../components/Dropdown_btn';
import HomeHeader from '../../components/HomeHeader';
import HomeMenu from '../../components/HomeMenu';
import HomeNotification from '../../components/HomeNotification';
import Sort from '../../assets/Sort';
import Searching from '../../assets/Searching';
import NavBar from '../../components/NavBar';
import { convertDate } from '../../utils/date';
import { AdminSideUpdateBank, Booking, UpdateBank, authApi, getallBankUsers, getallusers } from '../../service/api';
import { NativeStackScreenProps } from 'react-native-screens/lib/typescript/native-stack/types';
import { RootStackParamList } from '../../types/navigationTypes';
import CustomModal from '../../components/LoadingModal';
import textStyles from '../../components/textStyles';
import InvoiceDropdown from '../../components/InvoiceDropdown';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';



const height = Dimensions.get('window').height;

const Bank_table = ({ route }) => {
  const { t, i18n } = useTranslation();
  const navigation = useNavigation<any>();
  
  const [menu, setMenu] = useState<boolean>(false);
  const [notification, setNotification] = useState<boolean>(false);
  const [search, setSearch] = useState('');
  const [toggleSort, setToggleSort] = useState(false);
  const [back, setBack] = useState(false);
  const [front, setFront] = useState(true);
  const [min, setMin] = useState(0);
  const [max, setMax] = useState(10);
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastFetchTime, setLastFetchTime] = useState<number | null>(null);
  const [loadingMore, setLoadingMore] = useState(false);
  const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes in milliseconds
  //const SortcontainerHeight = variant === 'accepted' ? '650%' : '850%';

  let heading = ['Profile', 'Name', 'Bank Name', 'Active'];
  // if (variant === 'accepted') {
  //   heading.pop();
  //   heading = ['Booking ID', ...heading];
  // }

  const [Staticdata, setStaticData] = useState<(string | boolean)[][]>([]);
  const [data, setData] = useState<(string | boolean)[][]>([]);
  const handleMenu = () => {
    setMenu(!menu);
  };
  const handleNotification = () => {
    setNotification(!notification);
  };
  // handle search logic here
  const handleSearch = () => {
    if (!search || search === '') {
      setData(Staticdata.slice(min, max));
      return;
    }
    const filteredData = Staticdata.filter(item =>
      item.some(val =>
        String(val).toLowerCase().includes(search.toLowerCase()),
      ),
    );
    setData(filteredData.slice(min, max));
  };


  const handleSelect = async (bankId: string, option: string) => {
    console.log(bankId, option);
    const res = await AdminSideUpdateBank(bankId, option);
    getData();
  };

  const handleNext = () => {
    if (max + 10 > Staticdata.length) {
      if (max + 1 <= Staticdata.length) {
        setMin(max);
        setMax(max + (Staticdata.length % 10));
        setFront(false);
        setBack(true);
        setData(Staticdata.slice(max, max + (Staticdata.length % 10)));
        return;
      }
      return;
    }
    if (max + 10 === Staticdata.length) {
      setMin(max);
      setMax(max + 10);
      setFront(false);
      setBack(true);
      setData(Staticdata.slice(max, max + 10));
      return;
    }
    setMin(max);
    setMax(max + 10);
    setBack(true);
    setFront(true);
    setData(Staticdata.slice(max, max + 10));
  };
  const handlePrev = () => {
    if (max % 10 > 1) {
      setMax(max - (max % 10));
      setMin(min - 10);
      setData(Staticdata.slice(min - 10, max - (max % 10)));
      setBack(true);
      setFront(true);
      return;
    }
    if (min - 10 === 0) {
      setMax(max - 10);
      setMin(min - 10);
      setData(Staticdata.slice(min - 10, max - 10));
      setBack(false);
      setFront(true);
      return;
    }

    setMax(max - 10);
    setMin(min - 10);
    setData(Staticdata.slice(min - 10, max - 10));
  };
  // const renderDropdownOptions = (option: string) => {
  //   return (
  //     <TouchableOpacity
  //       style={styles.dropDownOptions}
  //       onPress={() => handleSort(option)}>
  //       <Text style={styles.dropDownText}>{option}</Text>
  //     </TouchableOpacity>
  //   );
  // };
  const getData = async (forceRefresh = false) => {
    try {
      // If we have data that's less than 5 minutes old and we're not forcing a refresh
      const currentTime = Date.now();
      if (
        !forceRefresh &&
        lastFetchTime &&
        currentTime - lastFetchTime < CACHE_DURATION &&
        Staticdata.length > 0
      ) {
        console.log('Using cached bank data');
        setInitialLoading(false);
        return;
      }

      // If this is the initial load, show the full screen loader
      // Otherwise, show a bottom loading indicator for refreshing
      if (!lastFetchTime || Staticdata.length === 0) {
        setInitialLoading(true);
      } else {
        setLoadingMore(true);
      }
      
      setError(null);
      
      // Track API performance
      const startTime = Date.now();
      let temp = await getallBankUsers();
      const endTime = Date.now();
      console.log(`Bank user data fetched in ${endTime - startTime}ms`);

      console.log(temp);

      const tempy = [];
      for (const item of temp) {
        console.log(item._id);

        const data = [
          <Image
            source={{ uri: item.profilePicture || '' }}
            style={{
              width: 40,
              height: 40,
              borderRadius: 99,
              backgroundColor: '#00000033',
            }}
          />,
          item.firstName,
          item.bankName,
          <Dropdown_btn 
          onSelect={(selectedOption) => {
            handleSelect(item._id, selectedOption);

            if (Platform.OS === 'ios') {
              setLoadingMore(false);
              setLoading(false);
            }
          }}
          options={[t('Active'), t('Inactive')]} title={item.status == 'Active' ? t('Active') : t('Inactive')} 
          />,
          item._id,
        ];

        //console.log(data[4]);

        tempy.push(data);
      }
      const max = tempy.length >= 10 ? 10 : tempy.length;
      const condition = tempy.length >= 10;
      setFront(condition);
      setMax(max);
      setMin(0);
      setLastFetchTime(currentTime);
      setStaticData(tempy);
      setData(tempy.slice(0, max));
    } catch (error) {
      console.error('Error fetching bank user data:', error);
      setError('Failed to load bank user data. Please try again.');
    } finally {
      setLoading(false);
      setInitialLoading(false);
      setLoadingMore(false);
    }
  };

  // Only fetch data when route.params changes (like after adding/editing a bank)
  useEffect(() => {
    if (route.params) {
      // Force refresh when coming back from Add/Edit Bank
      getData(true);
    }
  }, [route.params]);

  // Use useFocusEffect to load data when screen comes into focus
  useFocusEffect(
    useCallback(() => {
      // Debug loading states
      console.log('Bank Table: Focus effect triggered. Loading states:', {
        initialLoading,
        loadingMore,
        lastFetchTime,
        dataLength: Staticdata.length
      });
      
      // Only make the initial API call if we don't have cached data
      if (!lastFetchTime || Staticdata.length === 0) {
        getData();
      } else {
        setInitialLoading(false); // Ensure we're not stuck in loading state
      }
    }, [lastFetchTime, Staticdata, initialLoading, loadingMore])
  );
  
  // Add a safety mechanism to prevent infinite loading
  useEffect(() => {
    if (Staticdata.length > 0 && initialLoading) {
      console.log('Bank Table: Safety mechanism - Data loaded but initialLoading still true. Fixing...');
      setInitialLoading(false);
    }
    
    // Fail-safe: Never show loading for more than 30 seconds
    let loadingTimeout: any = null;
    if (initialLoading) {
      loadingTimeout = setTimeout(() => {
        console.log('Bank Table: Loading timeout reached. Force resetting loading state.');
        setInitialLoading(false);
      }, 30000);
    }
    
    return () => {
      if (loadingTimeout) clearTimeout(loadingTimeout);
    };
  }, [Staticdata, initialLoading]);

  // Pull-to-refresh functionality
  const handleRefresh = () => {
    getData(true); // Force a refresh
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={{ alignItems: 'center' }}>
        <HomeHeader
          menuCallBack={handleMenu}
          notificationCallBack={handleNotification}
        />
        <View style={styles.rowContainer}>
          <Text style={styles.heading}>{t('Admin Panel')}</Text>
          <TouchableOpacity onPress={() => navigation.navigate('AddBank')}>
            <Text style={[textStyles.buttonTextUnderline]}>{t('Add Bank')}</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => navigation.navigate('EditBank')}>
            <Text style={[textStyles.buttonTextUnderline]}>{t('Edit Bank')}</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.userKycContainer}>
          <Text style={textStyles.headingH6_5}>{t('Bank User Details')}</Text>
          <TouchableOpacity style={styles.sortContainer} onPress={() => navigation.navigate('AddUser')}>
            <Text style={[textStyles.headingH8, { color: 'white' }]}>{t('Add Bank User')}</Text>
          </TouchableOpacity>
        </View>

        {Staticdata.length === 0 && initialLoading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#0C447D" />
            <Text style={styles.loadingText}>Loading bank users...</Text>
          </View>
        ) : error ? (
          <View style={styles.errorContainer}>
            <Text style={styles.errorText}>{error}</Text>
            <TouchableOpacity 
              style={styles.retryButton}
              onPress={() => getData(true)}>
              <Text style={styles.retryButtonText}>Try Again</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <>
            <Table
              height={height}
              heading={heading}
              data={data}
              componentIndexes={[0, 3]}
            />
            
            {loadingMore && (
              <View style={styles.bottomLoader}>
                <ActivityIndicator size="small" color="#0C447D" />
                <Text style={styles.loadingText}>Refreshing data...</Text>
              </View>
            )}
            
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
                {t('Showing')} {min + 1} {t('to')} {max} {t('of')} {Staticdata.length}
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
            
            <TouchableOpacity 
              style={styles.refreshButton}
              onPress={handleRefresh}>
              <Text style={styles.refreshButtonText}>Refresh Data</Text>
            </TouchableOpacity>
          </>
        )}
        <Modal visible={menu} transparent={true}>
          <HomeMenu exitCallBack={handleMenu} />
        </Modal>
        <Modal visible={notification} transparent={true}>
          <HomeNotification
            exitCallBack={handleNotification}
          //Notification={[]}
          />
        </Modal>
      </ScrollView>

      {Platform.OS == 'ios' ? (loading && 
          <View
            style={{
              position: 'absolute',
              bottom: 0,
                            height: '110%',
              width: '100%',
              backgroundColor: 'rgba(0, 0, 0, 0.5)',
              flex: 1,
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              <ActivityIndicator
                color="white"
                size={'large'}
              />
          </View>
         ) : 
         <CustomModal isVisible={loading} setIsVisible={setLoading} />
         }
    </SafeAreaView>
  );
};

export default Bank_table;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  heading: {
    fontFamily: 'Poppins-SemiBold',
    color: 'black',
    fontSize: 20,
  },
  navigationButtonContainer: {
    flexDirection: 'row',
    width: '95%',
    height: height * 0.055,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 4,
  },
  focusButton: {
    width: '47%',
    height: '100%',
    backgroundColor: '#0038FF',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 4,
  },
  idleButton: {
    width: '47%',
    height: '100%',
    backgroundColor: '#F7F7F7',
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    fontFamily: 'Poppins-Regular',
    color: 'white',
    fontSize: 16,
  },
  buttonTextIdle: {
    fontFamily: 'Poppins-Regular',
    color: '#989E9A',
    fontSize: 16,
  },
  sortText: {
    color: '#707371',
    fontFamily: 'NotoSerif-Regular',
    fontSize: 14,
    marginRight: 5,
  },
  dropDownOptions: { height: '10%', width: '80%', justifyContent: 'center' },
  dropDownText: {
    fontFamily: 'NotoSerif-Regular',
    color: 'black',
    fontSize: 14,
    marginRight: 8,
  },
  dropDownOptionsContainer: {
    backgroundColor: 'white',
    width: '72%',
    zIndex: 2,
    position: 'absolute',
    top: '110%',
    height: '850%',
    right: 0,
    marginRight: 10,
    paddingVertical: '1%',
    borderColor: '#989E9A',
    borderWidth: 1,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 5, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    alignItems: 'center',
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
    //width: '40%',
    height: '100%',
    //borderWidth: 1,
    borderColor: '#707371',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },

  sortContainer: {
    width: '40%',
    height: 40,
    borderWidth: 1,
    borderColor: '#707371',
    backgroundColor: 'rgba(12, 68, 125, 1)',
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
  rowContainer: {
    flexDirection: 'row',
    width: '90%',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 10,
    marginBottom: 14,
  },
  userKycContainer: {
    flexDirection: 'row',
    width: '90%',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 16,
  },
  // New styles for loading and error UI
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 50,
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: '#666',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 50,
  },
  errorText: {
    fontSize: 16,
    color: '#c00',
    marginBottom: 15,
    textAlign: 'center',
  },
  retryButton: {
    backgroundColor: '#0C447D',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 5,
  },
  retryButtonText: {
    color: 'white',
    fontSize: 16,
  },
  bottomLoader: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 10,
  },
  refreshButton: {
    backgroundColor: '#0C447D',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 5,
    marginVertical: 15,
    alignSelf: 'center',
  },
  refreshButtonText: {
    color: 'white',
    fontSize: 16,
  },
});
