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
        console.log('Transaction Table: No cached data, fetching fresh data');
        setInitialLoading(true);
        setLoadingMore(false);
      } else {
        setLoadingMore(true);
        setInitialLoading(false);
      }
      
      setError(null);
      
      // Setup safety timeout to prevent infinite loading
      console.log('Transaction Table: Setting up loading timeout safety');
      let loadingTimeout = setTimeout(() => {
        console.log('Transaction Table: Loading timeout reached. Force resetting loading state.');
        setInitialLoading(false);
        setLoadingMore(false);
      }, 30000);
      
      // Track API performance
      const startTime = Date.now();
      
      try {
        // Log the API call start
        console.log('Transaction Table: Fetching user data...');
        const userResponse = await getallusers();
        
        // Debug the user response structure
        console.log('Transaction Table: User response type:', typeof userResponse);
        console.log('Transaction Table: User response has data property:', userResponse && typeof userResponse === 'object' && 'data' in userResponse);
        
        // Safely extract users data, handling potential response formats
        let temp: any[] = [];
        if (Array.isArray(userResponse)) {
          // Old format - direct array
          console.log('Transaction Table: User response is an array');
          temp = userResponse;
        } else if (userResponse && typeof userResponse === 'object' && 'data' in userResponse) {
          // New format with pagination
          console.log('Transaction Table: User response has data property');
          temp = userResponse.data;
        } else {
          console.error('Transaction Table: Unexpected user response format:', JSON.stringify(userResponse));
          temp = [];
        }
        
        console.log('Transaction Table: User data fetched, count:', temp?.length || 0);
        
        console.log('Transaction Table: Fetching booking data...');
        console.log('Transaction Table: API URL for bookings:', '/api/admin/get-all-bookings');
        const bookingResponse = await api.get('/api/admin/get-all-bookings');
        
        const endTime = Date.now();
        console.log(`Transaction data fetched in ${endTime - startTime}ms`);
        
        // Debug booking response
        console.log('Transaction Table: Booking response status:', bookingResponse?.status);
        console.log('Transaction Table: Booking response has data:', bookingResponse?.data ? 'Yes' : 'No');
        if (bookingResponse?.data) {
          console.log('Transaction Table: Booking data structure:', 
            Object.keys(bookingResponse.data).join(', '));
        }
        
        // IMPORTANT: Clear safety timeout
        console.log('Transaction Table: Clearing loading timeout');
        clearTimeout(loadingTimeout);
        
        // Always reset loading states when data is returned
        console.log('Transaction Table: Final reset of loading states');
        setInitialLoading(false);
        setLoadingMore(false);
        
        // Validate booking data
        if (!bookingResponse?.data?.data) {
          console.log('Transaction Table: No booking data returned from API', 
            bookingResponse?.data ? 'Has data object but no data array' : 'No data object');
          setError('No booking data available. Please try again.');
          setStaticData([]);
          setData([]);
          setLastFetchTime(currentTime);
          console.log('getData completed. Setting loading states to false');
          return;
        }

        // Check if booking data is an array
        if (!Array.isArray(bookingResponse.data.data)) {
          console.error('Transaction Table: Booking data is not an array:', 
            typeof bookingResponse.data.data);
          setError('Invalid booking data format. Please contact support.');
          setStaticData([]);
          setData([]);
          setLastFetchTime(currentTime);
          console.log('getData completed. Setting loading states to false');
          return;
        }

        // Debug booking data
        console.log('Transaction Table: Booking data found. Total items:', 
          bookingResponse.data.data.length);
        
        // Log sample booking if available
        if (bookingResponse.data.data.length > 0) {
          const sampleBooking = bookingResponse.data.data[0];
          console.log('Transaction Table: Sample booking structure:', {
            id: sampleBooking._id,
            status: sampleBooking.status,
            isBookingWithdrawn: sampleBooking.isBookingWithdrawn,
            hasGradeDetails: !!sampleBooking.gradeDetails,
            hasWithdrawalDetails: !!sampleBooking.withdrawalDetails,
            hasCommodity: !!(sampleBooking.Commodity && sampleBooking.Commodity.length > 0)
          });
        }

        // Filter users by role
        temp = temp.filter(
          item => item.role !== 'manager' && item.role !== 'admin',
        );
        
        // Initialize result array
        const tempy: any[][] = [];

        // Filter bookings - for transition details, we want to show:
        // 1. Bookings that are withdrawn (isBookingWithdrawn)
        // 2. Bookings that are deposited (isBookingDeposited)
        // 3. Non-expired bookings that have reached warehouse or are processed
        const filteredBookings = bookingResponse.data.data.filter(
          (item: any) => {
            // Skip expired bookings
            if (item.status === 'Expired') return false;
            
            // Include bookings with any of these flags
            return item.isBookingWithdrawn === true || 
                   item.isBookingDeposited === true ||
                   item.isItemInWarehouse === true;
          }
        );
        
        // Log detailed information about the filtered bookings
        console.log('Filtered bookings for transitions count:', filteredBookings.length);
        
        // Count bookings by type for debugging
        const withdrawnCount = bookingResponse.data.data.filter((item: any) => 
          item.isBookingWithdrawn === true).length;
        console.log('Bookings with isBookingWithdrawn=true:', withdrawnCount);
        
        const depositedCount = bookingResponse.data.data.filter((item: any) => 
          item.isBookingDeposited === true).length;
        console.log('Bookings with isBookingDeposited=true:', depositedCount);
        
        const inWarehouseCount = bookingResponse.data.data.filter((item: any) => 
          item.isItemInWarehouse === true).length;
        console.log('Bookings with isItemInWarehouse=true:', inWarehouseCount);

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

        // Process bookings in batches to improve performance
        for (const item of bookingsToProcess) {
          // Handle missing items gracefully
          if (!item) {
            console.log('Transaction Table: Skipping undefined item');
            continue;
          }
          
          try {
            // Sample log first item for debugging
            if (bookingsToProcess.indexOf(item) === 0) {
              console.log('Transaction Table: Processing sample booking:', {
                _id: item._id,
                bookingId: item.bookingId,
                status: item.status,
                hasGradeDetails: !!item.gradeDetails,
                isBookingWithdrawn: !!item.isBookingWithdrawn,
                isBookingDeposited: !!item.isBookingDeposited,
                warehouse: item.warehouse
              });
            }
            
            // For withdrawal ID, use different strategies based on available data
            let withdrawalID = 'N/A';
            if (item.withdrawalDetails?.withdrawalId) {
              withdrawalID = item.withdrawalDetails.withdrawalId;
            } else if (item.bookingId) {
              withdrawalID = item.bookingId;
            } else if (item._id) {
              withdrawalID = item._id.toString();
            }

            // Get warehouse name with better error handling
            let warehouseName = 'Unknown Warehouse';
            try {
              if (item.warehouse) {
                warehouseName = await getwarehousename(item.warehouse as string);
              }
            } catch (warehouseErr) {
              console.error('Error getting warehouse name for item:', item._id);
              warehouseName = 'Error Loading';
            }
            
            // Get deposit date - try different sources in order of preference
            let depositDate = 'N/A';
            if (item.gradeDetails?.depositDate) {
              depositDate = formatDate(item.gradeDetails.depositDate);
            } else if (item.fromDate) {
              depositDate = formatDate(item.fromDate);
            } else if (item.createdAt) {
              depositDate = formatDate(item.createdAt);
            }
            
            // Get slot number
            const slotNumber = item.gradeDetails?.slotNumber || 'N/A';
            
            // Get total weight
            const totalWeight = item.totalWeight?.toString() || 'N/A';
            
            // Get withdrawal date
            let withdrawalDate = 'N/A';
            if (item.withdrawalDetails?.withdrawalDate) {
              withdrawalDate = formatDate(item.withdrawalDetails.withdrawalDate);
            } else if (item.isBookingWithdrawn && item.updatedAt) {
              withdrawalDate = formatDate(item.updatedAt);
            }
            
            // Get commodity name
            let commodityName = 'N/A';
            if (item.Commodity && item.Commodity.length > 0 && item.Commodity[0].name) {
              commodityName = item.Commodity[0].name;
            }
            
            // Prepare data array with better null/undefined handling
            const rowData = [
              warehouseName,
              depositDate,
              slotNumber,
              withdrawalID,
              totalWeight,
              withdrawalDate,
              commodityName,
              item._id?.toString() || 'N/A',
            ];

            tempy.push(rowData);
          } catch (processError) {
            console.error('Error processing booking:', processError, 'for item:', item?._id);
            // Create a fallback row with error indication
            const errorRow = [
              'Error Loading',
              'N/A',
              'N/A',
              item?.bookingId || item?._id?.toString() || 'N/A',
              item?.totalWeight?.toString() || 'N/A',
              'N/A',
              item?.Commodity && item.Commodity.length > 0 ? item.Commodity[0].name : 'N/A',
              item?._id?.toString() || 'N/A',
            ];
            tempy.push(errorRow);
          }
        }

        // Sort data by deposit date (newest first)
        tempy.sort((a: any[], b: any[]) => {
          // The deposit date is the second element in the array (index 1)
          const dateA = a[1] as string;
          const dateB = b[1] as string;
          
          // If either date is 'N/A', push it to the end
          if (dateA === 'N/A' && dateB !== 'N/A') return 1;
          if (dateB === 'N/A' && dateA !== 'N/A') return -1;
          if (dateA === 'N/A' && dateB === 'N/A') return 0;
          
          // Compare dates (descending order - newest first)
          return dateB.localeCompare(dateA);
        });
        
        console.log(`Final data array length: ${tempy.length}`);
        
        // If we have data, update the UI
        if (tempy.length > 0) {
          const max = tempy.length >= 10 ? 10 : tempy.length;
          setFront(tempy.length > 10);
          setBack(false); // Reset back button state
          setMax(max);
          setMin(0);
          setStaticData(tempy);
          setData(tempy.slice(0, max));
        } else {
          // No data case
          console.log('Transaction Table: No data items could be processed');
          setStaticData([]);
          setData([]);
          setMin(0);
          setMax(0);
          setFront(false);
          setBack(false);
        }
        
        // Always update last fetch time and reset reload flag
        setReload(false);
        setLastFetchTime(currentTime);
        console.log('Transaction Table: Data processing complete, resetting loading states');
      } catch (apiError) {
        console.error('API error in getData:', apiError);
        setError('Failed to load transaction data. Server error occurred.');
        setLastFetchTime(currentTime); // Still update timestamp to prevent continuous retries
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
        lastFetchTime: lastFetchTime ? new Date(lastFetchTime).toLocaleTimeString() : 'none',
        dataLength: Staticdata.length
      });
      
      // Force reset loading state as a safety measure
      setInitialLoading(false);
      setLoadingMore(false);
      
      // Decide if we need fresh data based on cache time and data availability
      const currentTime = Date.now();
      const needsFreshData = !lastFetchTime || 
                            (currentTime - lastFetchTime > CACHE_DURATION) || 
                            Staticdata.length === 0;
                            
      if (needsFreshData) {
        console.log('Transaction Table: Need fresh data, fetching...');
        // Small delay before fetching to ensure loading state is visible
        setTimeout(() => {
          getData(true); // Force refresh
        }, 100);
      } else {
        console.log('Transaction Table: Using cached data from:', new Date(lastFetchTime).toLocaleTimeString());
      }
      
      // Cleanup function
      return () => {
        // Any cleanup needed when screen loses focus
        console.log('Transaction Table: Screen losing focus');
      };
    }, [])  // Empty dependency array to run only when screen comes into focus
  );
  
  // Add a safety mechanism to prevent infinite loading
  useEffect(() => {
    console.log('Transaction Table: Safety effect triggered, initialLoading:', initialLoading);
    
    // If we have data but still showing loading, fix it
    if (Staticdata.length > 0 && initialLoading) {
      console.log('Transaction Table: Safety mechanism - Data loaded but initialLoading still true. Fixing...');
      setInitialLoading(false);
    }
    
    // Fail-safe: Never show loading for more than 10 seconds
    let loadingTimeout: NodeJS.Timeout | null = null;
    if (initialLoading) {
      console.log('Transaction Table: Setting up loading timeout safety');
      loadingTimeout = setTimeout(() => {
        console.log('Transaction Table: Loading timeout reached. Force resetting loading state.');
        setInitialLoading(false);
        setLoadingMore(false);
        
        // If we have no data after timeout, show an error
        if (Staticdata.length === 0) {
          setError('Loading timed out. Please try again later.');
        }
      }, 10000); // 10 seconds max loading time
    }
    
    // Cleanup timeout when component unmounts or loading state changes
    return () => {
      if (loadingTimeout) {
        console.log('Transaction Table: Clearing loading timeout');
        clearTimeout(loadingTimeout);
      }
    };
  }, [Staticdata, initialLoading]);
  
  // Test API connection directly
  const testApiConnection = async () => {
    try {
      console.log('Test API: Starting direct API test...');
      setLoading(true);
      
      // Test the users API
      console.log('Test API: Testing users endpoint...');
      const userResponse = await getallusers();
      console.log('Test API: User response received:', 
        userResponse ? 'Data received' : 'No data received');
      
      // Test the bookings API
      console.log('Test API: Testing bookings endpoint...');
      const bookingResponse = await api.get('/api/admin/get-all-bookings');
      console.log('Test API: Booking response status:', bookingResponse?.status);
      console.log('Test API: Booking response has data:', 
        bookingResponse?.data ? 'Yes' : 'No');
      
      if (bookingResponse?.data?.data) {
        console.log('Test API: Found', bookingResponse.data.data.length, 'bookings');
        
        // Check for any withdrawn bookings
        const withdrawnBookings = bookingResponse.data.data.filter(
          (item: any) => item.isBookingWithdrawn === true
        );
        console.log('Test API: Found', withdrawnBookings.length, 'withdrawn bookings');
        
        // Verify if data structure matches expectations
        if (bookingResponse.data.data.length > 0) {
          const sample = bookingResponse.data.data[0];
          console.log('Test API: Sample booking properties:', Object.keys(sample).join(', '));
        }
      }
      
      Toast.show({
        type: 'success',
        text1: 'API Test Complete',
        text2: 'Check console logs for details',
      });
    } catch (error) {
      console.error('Test API Error:', error);
      Toast.show({
        type: 'error',
        text1: 'API Test Failed',
        text2: error instanceof Error ? error.message : 'Unknown error',
      });
    } finally {
      setLoading(false);
    }
  };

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
          <View style={styles.buttonContainer}>
            <TouchableOpacity
              style={styles.apiTestButton}
              onPress={testApiConnection}>
              <Text style={[textStyles.headingH6_5, {color: 'white', fontSize: 12}]}>
                {t('Test API')}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.sortContainer}
              onPress={() => printTable(heading, Staticdata as string[][])}>
              <Text style={[textStyles.headingH6_5, {color: 'white'}]}>
                {t('download')}
              </Text>
            </TouchableOpacity>
          </View>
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
  buttonContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: 10,
  },
  apiTestButton: {
    height: 40,
    paddingHorizontal: 10,
    borderWidth: 1,
    borderColor: '#707371',
    backgroundColor: '#E87800',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  }
});
