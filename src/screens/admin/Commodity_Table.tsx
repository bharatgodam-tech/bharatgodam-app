import {useFocusEffect, useNavigation} from '@react-navigation/native';
import React, {useCallback, useEffect, useState} from 'react';
import {
  Dimensions,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  SafeAreaView,
  ActivityIndicator,
  Alert,
} from 'react-native';
import {ScrollView} from 'react-native-gesture-handler';
import Next from '../../assets/Next';
import Plus from '../../assets/Plus';
import Prev from '../../assets/Prev';
import Table from '../../components/Admin_Table';
import HomeHeader from '../../components/HomeHeader';
import HomeMenu from '../../components/HomeMenu';
import HomeNotification from '../../components/HomeNotification';
import CustomModal from '../../components/LoadingModal';
import textStyles from '../../components/textStyles';
import {getallCommodity} from '../../service/api';
import {useTranslation} from 'react-i18next';
import Commodity_CreateTable from '../../components/Commodity_CreateTable';

const height = Dimensions.get('window').height;

const Commodity_table = ({route}) => {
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
  
  const navigation = useNavigation<any>();
  //const SortcontainerHeight = variant === 'accepted' ? '650%' : '850%';

  const {t} = useTranslation();

  let heading = ['Commodity', 'Bags', '', 'Edit', 'Active'];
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
        console.log('Using cached commodity data');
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
      const commodities = await getallCommodity();
      const endTime = Date.now();
      console.log(`Commodity data fetched in ${endTime - startTime}ms`);

      const max = commodities.length >= 10 ? 10 : commodities.length;
      const condition = commodities.length >= 10;
      setFront(condition);
      setMax(max);
      setMin(0);

      const tempyData = commodities.map((item, index: any) => {
        return [
          item.name, // Commodity name
          ,
          <View
            key={index}
            style={{
              // position: 'absolute'/, // or 'absolute' if needed
              // backgroundColor: 'black',
              paddingHorizontal: 4,
              zIndex: 100,
            }}>
            <View
              style={{
                flexDirection: 'row',
                gap: 5,
                marginLeft: 100,
                zIndex: 100,
              }}>
              {(item.bags || []).map(bag => (
                <View
                  key={bag}
                  style={{
                    height: 25,
                    width: 47,
                    borderWidth: 1,
                    borderColor: 'rgba(193, 196, 194, 1)',
                    alignContent: 'center',
                    justifyContent: 'center',
                  }}>
                  <Text
                    style={{
                      fontSize: 14,
                      color: 'rgba(28, 28, 28, 1)',
                      textAlign: 'center',
                      fontFamily: 'NotoSerif-Regular',
                    }}>
                    {bag}
                  </Text>
                </View>
              ))}
            </View>
          </View>,
          '',
          <TouchableOpacity
            key={index}
            onPress={() => {
              navigation.navigate('Edit Commodity', {item, getData});
            }}
            style={{
              flexDirection: 'row',
              width: 47,
              height: 25,
              borderWidth: 1,
              zIndex: 100,
              borderColor: 'rgba(193, 196, 194, 1)',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
            <Plus color={'black'} />
          </TouchableOpacity>,
          <View
            style={{
              height: 25,
              width: 40,
              backgroundColor: 'rgba(193, 196, 194, 1)',
            }}>
            <Text
              style={{
                fontWeight: '600',
                fontSize: 14,
                color: 'white',
                textAlign: 'center',
              }}>
              {t('yes')}
            </Text>
          </View>,
          item.name, // Adding the name again for the 5th column
        ];
      });

      setLastFetchTime(currentTime);
      setStaticData(tempyData); // Update the static data with the initial data
      setData(tempyData.slice(0, max)); // Set the initial data for display
    } catch (error) {
      console.error('Error fetching commodity data:', error);
      setError('Failed to load commodity data. Please try again.');
    } finally {
      setLoading(false);
      setInitialLoading(false);
      setLoadingMore(false);
    }
  };

  // Only fetch data when route.params changes (like after adding/editing a commodity)
  useEffect(() => {
    if (route.params) {
      // Force refresh when coming back from Add/Edit Commodity
      getData(true);
    }
  }, [route.params]);

  // Use useFocusEffect to load data when screen comes into focus
  useFocusEffect(
    useCallback(() => {
      // Debug loading states
      console.log('Commodity Table: Focus effect triggered. Loading states:', {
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
      console.log('Commodity Table: Safety mechanism - Data loaded but initialLoading still true. Fixing...');
      setInitialLoading(false);
    }
    
    // Fail-safe: Never show loading for more than 30 seconds
    let loadingTimeout: any = null;
    if (initialLoading) {
      loadingTimeout = setTimeout(() => {
        console.log('Commodity Table: Loading timeout reached. Force resetting loading state.');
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
        contentContainerStyle={{alignItems: 'center'}}>
        <HomeHeader
          menuCallBack={handleMenu}
          notificationCallBack={handleNotification}
        />
        <View style={styles.rowContainer}>
          <Text style={styles.heading}>{t('Admin Panel')}</Text>
        </View>

        <View style={styles.userKycContainer}>
          <Text style={textStyles.headingH6_5}>{t('Commodities')}</Text>
          <TouchableOpacity
            style={styles.sortContainer}
            onPress={() => navigation.navigate('Add Commodity', {getData})}>
            <Text style={[textStyles.headingH8, {color: 'white'}]}>
              {t('Add Commodity')}
            </Text>
          </TouchableOpacity>
        </View>

        <CustomModal isVisible={loading} setIsVisible={setLoading} />
        
        {Staticdata.length === 0 && initialLoading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#0C447D" />
            <Text style={styles.loadingText}>Loading commodities...</Text>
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
            <Commodity_CreateTable
              height={height}
              heading={heading}
              data={data}
              //componentIndexes={[0,3]}
              //action={true}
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
                {t('Showing')} {min + 1} {t('to')} {max} {t('of')}{' '}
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
    </SafeAreaView>
  );
};

export default Commodity_table;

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
  dropDownOptions: {height: '10%', width: '80%', justifyContent: 'center'},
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
    shadowOffset: {width: 5, height: 2},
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
    backgroundColor: '#0C447D',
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
    height: height * 0.08,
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
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '90%',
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
