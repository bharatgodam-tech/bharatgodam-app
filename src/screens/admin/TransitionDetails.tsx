import React, {useCallback, useEffect, useState} from 'react';
import {
  Dimensions,
  Modal,
  RefreshControl,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ActivityIndicator,
  Image,
  FlatList,
} from 'react-native';
import {ScrollView} from 'react-native-gesture-handler';
import RNPrint from 'react-native-print';
import Toast from 'react-native-toast-message';
import Next from '../../assets/Next';
import Prev from '../../assets/Prev';
import Table from '../../components/Admin_Table';
import HomeHeader from '../../components/HomeHeader';
import HomeMenu from '../../components/HomeMenu';
import HomeNotification from '../../components/HomeNotification';
import CustomModal from '../../components/LoadingModal';
import textStyles from '../../components/textStyles';
import {api, getallusers, verifyKYC} from '../../service/api';
import {getwarehousename} from '../../utils/api';
import {formatDate} from '../../utils/date';
import { useTranslation } from 'react-i18next';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import DatePicker from 'react-native-date-picker';
import { format } from 'date-fns';
import BackIcon from '../../assets/Back';
import CalendarIcon from '../../assets/Calender';

const height = Dimensions.get('window').height;

const Transition_Table = ({route}: any) => {
  //const { variant } = route.params;
  const {t} = useTranslation(); 
  const navigation = useNavigation<any>();

  const [menu, setMenu] = useState<boolean>(false);
  const [notification, setNotification] = useState<boolean>(false);
  const [search, setSearch] = useState('');
  const [toggleSort, setToggleSort] = useState(false);
  const [back, setBack] = useState(false);
  const [front, setFront] = useState(true);
  const [min, setMin] = useState(0);
  const [max, setMax] = useState(10);
  const [reload, setReload] = useState(false);
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastFetchTime, setLastFetchTime] = useState<number | null>(null);
  const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes in milliseconds
  //const SortcontainerHeight = variant === 'accepted' ? '650%' : '850%';

  let heading = [
    'Warehouse',
    'Deposit Date',
    'Slot No.',
    'Withdrawal ID',
    'Total Weight',
    'Withdrawal Date',
    'Commodity',
  ];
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

  const handleSelect = async (option: string, userId: string) => {
    if (option === 'Verify') {
      try {
        const res = await verifyKYC(userId);
        Toast.show({
          type: 'success',
          text1: 'Success',
          text2: 'KYC verified successfully',
        });
        getData();
      } catch (error: any) {
        Toast.show({
          type: 'error',
          text1: 'Oops!',
          text2:
            error.response.data.error ||
            'An error occurred while verifying KYC',
        });
      }
    } else {
      console.log('option');
      console.log('userId');
    }
  };

  const escapeHtml = (str: string): string => {
    return str.replace(/[&<>"']/g, char => {
      const map: Record<string, string> = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;',
      };
      return map[char] || char;
    });
  };

  const generateHTML = (headings: string[], data: any[][]): string => {
    const tableHead = `<tr>${headings
      .map(head => `<th>${head}</th>`)
      .join('')}</tr>`;

    const tableRows = data
      .map(
        row =>
          `<tr>${row
            .map(
              cell =>
                `<td style="border: 1px solid #ddd; padding: 8px;">${escapeHtml(
                  formatCell(cell),
                )}</td>`,
            )
            .join('')}
          </tr>`,
      )
      .join('');

    return `
        <html>
          <head>
            <style>
              table {
                width: 100%;
                border-collapse: collapse;
                margin: 20px 0;
                font-size: 18px;
                text-align: left;
              }
              th, td {
                border: 1px solid #ddd;
                padding: 8px;
              }
              th {
                background-color: #f4f4f4;
              }
            </style>
          </head>
          <body>
            <h1>Transition Data</h1>
            <table>
              ${tableHead}
              ${tableRows}
            </table>
          </body>
        </html>
      `;
  };

  const formatCell = (cell: any): string => {
    if (cell === null || cell === undefined) return '';
    if (typeof cell === 'object') {
      if (cell._id) return cell._id.toString();
      return JSON.stringify(cell);
    }
    return cell.toString();
  };

  const printTable = async (
    headings: string[],
    data: any[][],
  ): Promise<void> => {
    try {
      const cleanedData = data.map(row =>
        row.map(cell =>
          typeof cell === 'object' && cell !== null
            ? cell._id
              ? cell._id.toString()
              : JSON.stringify(cell)
            : cell,
        ),
      );

      const htmlContent = generateHTML(headings, cleanedData);

      await RNPrint.print({html: htmlContent});
    } catch (error) {
      console.error('Error printing table:', error);
    }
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
      console.log('Transaction Table: getData called with forceRefresh:', forceRefresh);
      
      // If we have data that's less than 5 minutes old and we're not forcing a refresh
      const currentTime = Date.now();
      if (
        !forceRefresh &&
        lastFetchTime &&
        currentTime - lastFetchTime < CACHE_DURATION &&
        Staticdata.length > 0
      ) {
        console.log('Transaction Table: Using cached transaction data');
        setInitialLoading(false);
        setLoadingMore(false);
        return;
      }

      // If this is the initial load, show the full screen loader
      // Otherwise, show a bottom loading indicator for refreshing
      if (!lastFetchTime || Staticdata.length === 0) {
        setInitialLoading(true);
        setLoadingMore(false);
      } else {
        setLoadingMore(true);
        setInitialLoading(false);
      }
      
      setError(null);
      
      // Track API performance
      const startTime = Date.now();
      
      try {
        // Log the API call start
        console.log('Transaction Table: Fetching user data...');
        let temp = await getallusers();
        console.log('Transaction Table: User data fetched, count:', temp?.length || 0);
        
        console.log('Transaction Table: Fetching booking data...');
        const temp1 = await api.get('/api/admin/get-all-bookings');
        
        const endTime = Date.now();
        console.log(`Transaction data fetched in ${endTime - startTime}ms`);
        
        // IMPORTANT: Reset loading states immediately after fetch completes
        setInitialLoading(false);
        setLoadingMore(false);
        
        // Check if we have valid booking data
        if (!temp1?.data?.data) {
          console.log('Transaction Table: No booking data returned from API');
          setError('No booking data available. Please try again.');
          return;
        }

        temp = temp.filter(
          item => item.role !== 'manager' && item.role !== 'admin',
        );
        const tempy = [];

        console.log('Booking data length:', temp1.data.data?.length || 0);

        const filteredBookings = temp1.data.data.filter(
          (item: any) => item.status !== 'Expired' && item.isBookingWithdrawn,
        );
        
        console.log('Filtered bookings count:', filteredBookings.length);

        // If we have no filtered bookings, still update state with empty array
        if (filteredBookings.length === 0) {
          console.log('Transaction Table: No withdrawn bookings found');
          setStaticData([]);
          setData([]);
          setMin(0);
          setMax(0);
          setFront(false);
          setLastFetchTime(currentTime);
          return;
        }

        // Set a limit on how many bookings to process to prevent performance issues
        const bookingsToProcess = filteredBookings.slice(0, 100); // Limit to 100 items
        console.log(`Processing ${bookingsToProcess.length} bookings (limited to prevent performance issues)`);

        for (const item of bookingsToProcess) {
          // Skip processing if item is missing critical data
          if (!item || !item.gradeDetails) {
            console.log('Transaction Table: Skipping item with missing gradeDetails', item?._id);
            continue;
          }
          
          const withdrawalID = item?.gradeDetails?._id
            ? item.gradeDetails._id.toString()
            : 'Invalid ID';

          if (withdrawalID === 'Invalid ID') {
            console.log(`Invalid Withdrawal ID for item with _id: ${item?._id}`);
            continue;
          }

          try {
            // Get warehouse name without waiting for each request to complete
            // This allows us to add items to the array faster
            const warehouseName = await getwarehousename(item?.warehouse)
              .catch(err => {
                console.error('Error getting warehouse name:', err);
                return 'Error Loading';
              });

            const data = [
              warehouseName || 'Unknown Warehouse',
              formatDate(item?.gradeDetails?.depositDate) || 'N/A',
              item?.gradeDetails?.slotNumber || 'N/A',
              withdrawalID,
              item.totalWeight || 'N/A',
              formatDate(item?.gradeDetails?.createdAt) || 'N/A',
              (item.Commodity && item.Commodity.length > 0) ? item.Commodity[0].name : 'N/A',
              item._id?.toString() || 'N/A',
            ];

            tempy.push(data);
          } catch (warehouseError) {
            console.error('Error in booking processing:', warehouseError);
            // Still include the item, but with 'Error' as warehouse name
            const data = [
              'Error Loading',
              formatDate(item?.gradeDetails?.depositDate) || 'N/A',
              item?.gradeDetails?.slotNumber || 'N/A',
              withdrawalID,
              item.totalWeight || 'N/A',
              formatDate(item?.gradeDetails?.createdAt) || 'N/A',
              (item.Commodity && item.Commodity.length > 0) ? item.Commodity[0].name : 'N/A',
              item._id?.toString() || 'N/A',
            ];
            tempy.push(data);
          }
        }

        const max = tempy.length >= 10 ? 10 : tempy.length;
        console.log(`Final data array length: ${tempy.length}`);
        setFront(tempy.length >= 10);
        setMax(max);
        setMin(0);
        setStaticData(tempy);
        setData(tempy.slice(0, max));
        setReload(false);
        setLastFetchTime(currentTime);
        
        console.log('Transaction Table: Data processing complete, resetting loading states');
      } catch (apiError) {
        console.error('API error in getData:', apiError);
        setError('Failed to load transaction data. Server error occurred.');
      }
    } catch (error) {
      console.error('Error in getData:', error);
      setError('Failed to load transaction data. Please try again.');
    } finally {
      // Always reset loading states
      console.log('Transaction Table: Final reset of loading states');
      setInitialLoading(false);
      setLoadingMore(false);
      setLoading(false);
    }
  };

  useEffect(() => {
    if (route.params) {
      getData(true);
    }
  }, [route.params]);

  // Use useFocusEffect to load data when screen comes into focus
  useFocusEffect(
    useCallback(() => {
      // Debug loading states
      console.log('Transaction Table: Focus effect triggered. Loading states:', {
        initialLoading,
        loadingMore,
        lastFetchTime,
        dataLength: Staticdata.length
      });
      
      // Force reset loading state as a safety measure
      setInitialLoading(false);
      
      // Only make the initial API call if we don't have cached data or if it's the first load
      if (!lastFetchTime || Staticdata.length === 0) {
        console.log('Transaction Table: No cached data, fetching fresh data');
        // Small delay before fetching to ensure loading state is reset
        setTimeout(() => {
          getData();
        }, 100);
      } else {
        console.log('Transaction Table: Using cached data from lastFetchTime:', new Date(lastFetchTime).toLocaleTimeString());
      }
    }, [])  // Empty dependency array to run only when screen comes into focus
  );
  
  // Add a safety mechanism to prevent infinite loading
  useEffect(() => {
    console.log('Transaction Table: Safety effect triggered, initialLoading:', initialLoading);
    
    if (Staticdata.length > 0 && initialLoading) {
      console.log('Transaction Table: Safety mechanism - Data loaded but initialLoading still true. Fixing...');
      setInitialLoading(false);
    }
    
    // Fail-safe: Never show loading for more than 10 seconds (reduced from 30)
    let loadingTimeout: any = null;
    if (initialLoading) {
      console.log('Transaction Table: Setting up loading timeout safety');
      loadingTimeout = setTimeout(() => {
        console.log('Transaction Table: Loading timeout reached. Force resetting loading state.');
        setInitialLoading(false);
        
        // If we have no data after timeout, show an error
        if (Staticdata.length === 0) {
          setError('Loading timed out. Please try again.');
        }
      }, 10000); // Reduced to 10 seconds
    }
    
    return () => {
      if (loadingTimeout) {
        console.log('Transaction Table: Clearing loading timeout');
        clearTimeout(loadingTimeout);
      }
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
        contentContainerStyle={{alignItems: 'center'}}
        refreshControl={
          <RefreshControl
            refreshing={loadingMore}
            onRefresh={handleRefresh}
            colors={['#E87800']}
          />
        }>
        <HomeHeader
          menuCallBack={handleMenu}
          notificationCallBack={handleNotification}
        />
        <View style={styles.rowContainer}>
          <Text style={styles.heading}>{t('Admin Panel')}</Text>
          
        </View>

        <View style={styles.userKycContainer}>
          <Text style={textStyles.headingH6_5}>{t('Transition details')}</Text>
          <TouchableOpacity
            style={styles.sortContainer}
            onPress={() => printTable(heading, Staticdata as string[][])}>
            <Text style={[textStyles.headingH6_5, {color: 'white'}]}>
              {t('download')}
            </Text>
          </TouchableOpacity>
        </View>
        
        {initialLoading ? (
          <View style={styles.loaderContainer}>
            <ActivityIndicator size="large" color="#E87800" />
            <Text style={styles.loadingText}>Loading transactions...</Text>
          </View>
        ) : error ? (
          <View style={styles.errorContainer}>
            <Text style={styles.errorText}>{error}</Text>
            <TouchableOpacity 
              style={styles.retryButton} 
              onPress={() => getData(true)}>
              <Text style={styles.retryButtonText}>Retry</Text>
            </TouchableOpacity>
          </View>
        ) : Staticdata.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No transaction data available</Text>
          </View>
        ) : (
          <>
            <Table
              height={height}
              heading={heading}
              data={data}
              //componentIndexes={[0, 3, 4, 5, 6, 7]}
              //action={true}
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
                Showing {min + 1} to {max} of {Staticdata.length}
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
          </>
        )}
        
        <CustomModal isVisible={loading} setIsVisible={setLoading} />
        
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

export default Transition_Table;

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
  // New styles for loading, error, and empty states
  loaderContainer: {
    width: '100%',
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 20,
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: '#333',
    textAlign: 'center',
  },
  errorContainer: {
    width: '90%',
    padding: 20,
    backgroundColor: '#FFEEEE',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 20,
  },
  errorText: {
    fontSize: 16,
    color: '#D32F2F',
    textAlign: 'center',
    marginBottom: 15,
  },
  retryButton: {
    backgroundColor: '#0C447D',
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  retryButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '500',
  },
  emptyContainer: {
    width: '90%',
    padding: 40,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 20,
  },
  emptyText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },
});
