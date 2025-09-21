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
  Share,
} from 'react-native';
import {ScrollView} from 'react-native-gesture-handler';
import RNHTMLtoPDF from 'react-native-html-to-pdf';
import Toast from 'react-native-toast-message';
import Next from '../../assets/Next';
import Prev from '../../assets/Prev';
import Table from '../../components/Admin_Table';
import HomeHeader from '../../components/HomeHeader';
import HomeMenu from '../../components/HomeMenu';
import HomeNotification from '../../components/HomeNotification';
import CustomModal from '../../components/LoadingModal';
import textStyles from '../../components/textStyles';
import {api, getallusers, verifyKYC, getallBookings, warehouseApi} from '../../service/api';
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
  
  // Pagination state
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [totalPages, setTotalPages] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(10);
  const [totalItems, setTotalItems] = useState<number>(0);
  const [rawBookingData, setRawBookingData] = useState<any[]>([]);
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
  // Pagination navigation handlers
  const goToNextPage = useCallback(() => {
    if (currentPage < totalPages) {
      setCurrentPage(prev => prev + 1);
      setInitialLoading(true); // Trigger data reload
    }
  }, [currentPage, totalPages]);

  const goToPrevPage = useCallback(() => {
    if (currentPage > 1) {
      setCurrentPage(prev => prev - 1);
      setInitialLoading(true); // Trigger data reload
    }
  }, [currentPage]);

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

      // Generate PDF from HTML
      const options = {
        html: htmlContent,
        fileName: 'Transition_Data',
        directory: 'Documents',
      };

      const file = await RNHTMLtoPDF.convert(options);

      if (file.filePath) {
        // Share the PDF file
        await Share.share({
          title: 'Transition Data PDF',
          url: `file://${file.filePath}`,
          message: 'Here is the transition data PDF',
        });

        Toast.show({
          type: 'success',
          text1: 'Success',
          text2: 'PDF generated and ready to share',
        });
      } else {
        throw new Error('PDF generation failed');
      }
    } catch (error) {
      console.error('Error generating PDF:', error);
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: 'Failed to generate PDF. Please try again.',
      });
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
        
        console.log('Transaction Table: Fetching booking data with pagination...');
        console.log(`Transaction Table: Current page: ${currentPage}, Page size: ${pageSize}`);
        
        let bookingResponse;
        try {
          // Use the paginated getallBookings function
          console.log('Transaction Table: Calling getallBookings API function...');
          const { data: bookingsData, meta } = await getallBookings(currentPage, pageSize);
          
          // Store raw booking data for use in UI
          setRawBookingData(bookingsData || []);
          
          // Log the raw response from the API
          console.log('Transaction Table: Raw API response for bookings:', 
            bookingsData ? `Received ${bookingsData.length} bookings` : 'No bookings data received');
          console.log('Transaction Table: First booking item (if exists):', 
            bookingsData && bookingsData.length > 0 ? JSON.stringify(bookingsData[0], null, 2) : 'No booking items');
          
          // Update pagination metadata
          if (meta) {
            console.log('Transaction Table: Pagination metadata received:', JSON.stringify(meta, null, 2));
            setCurrentPage(meta.currentPage || 1);
            setTotalPages(meta.totalPages || 1);
            setTotalItems(meta.totalItems || 0);
            setPageSize(meta.pageSize || 10);
          }
          
          const endTime = Date.now();
          console.log(`Transaction data fetched in ${endTime - startTime}ms`);
          
          // Debug booking response in detail
          console.log('Transaction Table: Bookings data received, count:', bookingsData?.length || 0);
          
          // Log the full data for debugging
          console.log('Transaction Table: SAMPLE BOOKING DATA (first item):', 
            bookingsData && bookingsData.length > 0 ? JSON.stringify(bookingsData[0], null, 2) : 'No data');
          
          // Set the bookingResponse data for further processing
          bookingResponse = { data: { data: bookingsData } };
        } catch (error) {
          console.error('Transaction Table: Error fetching bookings:', error);
          setError('Failed to fetch booking data. Please try again.');
          bookingResponse = { data: { data: [] } };
        }
        
        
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
        
        // First, log the total bookings before filtering
        console.log('Transaction Table: Total bookings before filtering:', bookingResponse.data.data.length);
        
        // Log all the booking statuses for debugging
        const statusCounts: Record<string, number> = {};
        bookingResponse.data.data.forEach((item: any) => {
          const status = item.status || 'Unknown';
          statusCounts[status] = (statusCounts[status] || 0) + 1;
        });
        console.log('Transaction Table: Booking status counts:', JSON.stringify(statusCounts));
        
        // Log the first few bookings for structure inspection
        console.log('Transaction Table: Sample booking objects:');
        bookingResponse.data.data.slice(0, 3).forEach((item: any, index: number) => {
          console.log(`Sample ${index + 1}:`, JSON.stringify({
            _id: item._id,
            bookingId: item.bookingId,
            status: item.status,
            isBookingWithdrawn: item.isBookingWithdrawn,
            isBookingDeposited: item.isBookingDeposited,
            isItemInWarehouse: item.isItemInWarehouse,
            gradeDetails: item.gradeDetails ? 'Present' : 'Missing',
            withdrawalDetails: item.withdrawalDetails ? 'Present' : 'Missing',
            warehouse: item.warehouse
          }));
        });
        
        // Display ALL bookings without any filtering
        console.log('Transaction Table: Displaying ALL bookings without filtering');
        let filteredBookings = bookingResponse.data.data;
        
        // Log the number of bookings
        console.log(`Transaction Table: Total bookings to process: ${filteredBookings.length}`);
        
        // Apply minimal filtering - only filter out bookings with missing essential data
        filteredBookings = filteredBookings.filter((item: any) => {
          if (!item) return false; // Skip undefined items
          
          // Check if this booking has minimum data required for display
          const hasMinimumData = 
            item._id || // Has ID
            (item.bookingId && item.totalWeight); // Has booking ID and weight
            
          if (!hasMinimumData) {
            console.log('Filtering out booking with insufficient data:', item?._id || 'unknown');
          }
          
          return hasMinimumData;
        });
        
        console.log(`Transaction Table: After basic filtering: ${filteredBookings.length} bookings remain`);
        
        // Log a few sample bookings for debugging
        if (filteredBookings.length > 0) {
          console.log('Transaction Table: First 2 booking samples:');
          filteredBookings.slice(0, 2).forEach((item: any, idx: number) => {
            console.log(`Sample ${idx+1}:`, JSON.stringify({
              _id: item._id,
              bookingId: item.bookingId,
              status: item.status,
              warehouse: item.warehouse,
              hasGradeDetails: !!item.gradeDetails,
              hasWithdrawalDetails: !!item.withdrawalDetails
            }, null, 2));
          });
        }
        
        // Log detailed information about the filtered bookings
        console.log('Transaction Table: Filtered bookings for transitions count:', filteredBookings.length);
        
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
          console.log('Transaction Table: No non-expired bookings found');
          setStaticData([]);
          setData([]);
          setMin(0);
          setMax(0);
          setFront(false);
          setLastFetchTime(currentTime);
          return;
        }

        // Map of warehouse IDs to warehouse names for caching
        const warehouseCache: Record<string, string> = {};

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
            
            // Log dates in raw format to debug date conversion issues
            console.log('Transaction Table: Raw date values:', {
              gradeDetails_depositDate: item.gradeDetails?.depositDate,
              fromDate: item.fromDate,
              createdAt: item.createdAt,
              withdrawalDate: item.withdrawalDetails?.withdrawalDate,
              updatedAt: item.updatedAt
            });
            
            // Debug warehouse data
            console.log('Transaction Table: Warehouse ID type:', typeof item.warehouse);
            if (item.warehouse) {
              console.log('Transaction Table: Warehouse ID value:', item.warehouse);
            }
          }            // For withdrawal ID, use different strategies based on available data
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
                // Normalize warehouse ID - could be string, ObjectId, or nested object
                let warehouseId;
                
                if (typeof item.warehouse === 'string') {
                  warehouseId = item.warehouse;
                } else if (typeof item.warehouse === 'object' && item.warehouse !== null) {
                  // Handle case where warehouse might be an object with _id
                  warehouseId = item.warehouse._id || item.warehouse.id || JSON.stringify(item.warehouse);
                } else {
                  warehouseId = String(item.warehouse);
                }
                
                // Log warehouse ID type and value for debugging
                console.log(`Warehouse ID type: ${typeof warehouseId}, Value:`, warehouseId);
                
                // Check if we already have this warehouse in our cache
                if (warehouseCache[warehouseId]) {
                  warehouseName = warehouseCache[warehouseId];
                  console.log(`Using cached warehouse name for ${warehouseId}: ${warehouseName}`);
                } else {
                  console.log(`Fetching warehouse details for item ${item._id}, warehouse ID:`, warehouseId);
                  
                  try {
                    // Try to fetch warehouse directly with axios for more detailed debugging
                    const rawResponse = await api.get(`/api/warehouse/${warehouseId}`);
                    console.log('Raw warehouse API response:', 
                      rawResponse.status, 
                      rawResponse.data && rawResponse.data.success ? 'Success' : 'Failed');
                    
                    if (rawResponse.data && rawResponse.data.data) {
                      const warehouse = rawResponse.data.data;
                      warehouseName = warehouse.warehouse_name || 'No Name';
                      warehouseCache[warehouseId] = warehouseName;
                      console.log(`Successfully loaded warehouse name: ${warehouseName}`);
                    } else {
                      console.log(`No warehouse data in response for ID: ${warehouseId}`, rawResponse.data);
                    }
                  } catch (axiosError) {
                    console.error(`Direct API error for warehouse ${warehouseId}:`, axiosError);
                    // Fallback to using the warehouseApi
                    try {
                      const warehouseData = await warehouseApi.getWarehouseById(warehouseId);
                      if (warehouseData && warehouseData.warehouse_name) {
                        warehouseName = warehouseData.warehouse_name;
                        warehouseCache[warehouseId] = warehouseName;
                      }
                    } catch (fallbackError) {
                      console.error(`Fallback API error for warehouse ${warehouseId}:`, fallbackError);
                    }
                  }
                }
              } else {
                console.log(`No warehouse ID for item ${item._id}`);
              }
            } catch (warehouseErr) {
              console.error(`Error getting warehouse name for item ${item._id}:`, warehouseErr);
              warehouseName = 'Error Loading';
            }
            
            // Get deposit date - try different sources in order of preference
            let depositDate = 'N/A';
            console.log('Processing deposit date for item:', item._id);
            console.log('Date sources:', {
              gradeDetails: item.gradeDetails ? 'Present' : 'Missing',
              gradeDetailsDepositDate: item.gradeDetails?.depositDate || 'Missing',
              fromDate: item.fromDate || 'Missing',
              createdAt: item.createdAt || 'Missing'
            });
            
            // Try to get a valid date in order of preference
            if (item.gradeDetails?.depositDate) {
              console.log('Using gradeDetails.depositDate:', item.gradeDetails.depositDate);
              
              // Check if depositDate is in timestamp format (seconds or milliseconds)
              if (typeof item.gradeDetails.depositDate === 'number' || 
                  (typeof item.gradeDetails.depositDate === 'string' && /^\d+$/.test(item.gradeDetails.depositDate))) {
                let timestamp = Number(item.gradeDetails.depositDate);
                
                // If it's in seconds (10 digits or less), convert to milliseconds
                if (timestamp < 10000000000) {
                  timestamp *= 1000;
                }
                
                depositDate = formatDate(new Date(timestamp).toISOString());
                console.log('Converted timestamp depositDate:', depositDate);
              } else {
                depositDate = formatDate(item.gradeDetails.depositDate);
              }
            } else if (item.fromDate) {
              console.log('Using fromDate:', item.fromDate);
              
              // Check if fromDate is in timestamp format
              if (typeof item.fromDate === 'number' || 
                  (typeof item.fromDate === 'string' && /^\d+$/.test(item.fromDate))) {
                let timestamp = Number(item.fromDate);
                
                // If it's in seconds (10 digits or less), convert to milliseconds
                if (timestamp < 10000000000) {
                  timestamp *= 1000;
                }
                
                depositDate = formatDate(new Date(timestamp).toISOString());
                console.log('Converted timestamp fromDate:', depositDate);
              } else {
                depositDate = formatDate(item.fromDate);
              }
            } else if (item.createdAt) {
              console.log('Using createdAt:', item.createdAt);
              depositDate = formatDate(item.createdAt);
            }
            
            // If we still have 'N/A', 'Invalid Date', or '1 Jan 1970', try a fallback
            if (['N/A', 'Invalid Date', '1 Jan 1970'].includes(depositDate) && item.createdAt) {
              console.log('Deposit date invalid, falling back to createdAt');
              depositDate = formatDate(item.createdAt);
            }
            
            console.log('Final deposit date:', depositDate);
            
            // Get slot number
            const slotNumber = item.gradeDetails?.slotNumber || 'N/A';
            
            // Get total weight
            const totalWeight = item.totalWeight?.toString() || 'N/A';
            
            // Get withdrawal date
            let withdrawalDate = 'N/A';
            console.log('Processing withdrawal date for item:', item._id);
            console.log('Withdrawal date sources:', {
              withdrawalDetails: item.withdrawalDetails ? 'Present' : 'Missing',
              withdrawalDate: item.withdrawalDetails?.withdrawalDate || 'Missing',
              isBookingWithdrawn: item.isBookingWithdrawn || false,
              updatedAt: item.updatedAt || 'Missing'
            });
            
            if (item.withdrawalDetails?.withdrawalDate) {
              console.log('Using withdrawalDetails.withdrawalDate:', item.withdrawalDetails.withdrawalDate);
              
              // Check if withdrawalDate is in timestamp format (seconds or milliseconds)
              if (typeof item.withdrawalDetails.withdrawalDate === 'number' || 
                  (typeof item.withdrawalDetails.withdrawalDate === 'string' && /^\d+$/.test(item.withdrawalDetails.withdrawalDate))) {
                let timestamp = Number(item.withdrawalDetails.withdrawalDate);
                
                // If it's in seconds (10 digits or less), convert to milliseconds
                if (timestamp < 10000000000) {
                  timestamp *= 1000;
                }
                
                withdrawalDate = formatDate(new Date(timestamp).toISOString());
                console.log('Converted timestamp withdrawalDate:', withdrawalDate);
              } else {
                withdrawalDate = formatDate(item.withdrawalDetails.withdrawalDate);
              }
            } else if (item.isBookingWithdrawn && item.updatedAt) {
              console.log('Using updatedAt as fallback for withdrawal:', item.updatedAt);
              withdrawalDate = formatDate(item.updatedAt);
            }
            
            // If we still have 'N/A', 'Invalid Date', or '1 Jan 1970', and the booking is withdrawn, try a fallback
            if (['N/A', 'Invalid Date', '1 Jan 1970'].includes(withdrawalDate) && 
                item.isBookingWithdrawn && item.updatedAt) {
              console.log('Withdrawal date invalid, falling back to updatedAt');
              withdrawalDate = formatDate(item.updatedAt);
            }
            
            console.log('Final withdrawal date:', withdrawalDate);
            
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
        
        // Log sample of the processed data for debugging
        console.log('SAMPLE BOOKING DATA AFTER PROCESSING:');
        if (tempy.length > 0) {
          // Log first 3 items (or all if less than 3)
          const sampleSize = Math.min(3, tempy.length);
          for (let i = 0; i < sampleSize; i++) {
            console.log(`Row ${i+1}:`, JSON.stringify(tempy[i]));
          }
        }
        
          // If we have data, update the UI
          if (tempy.length > 0) {
            const max = tempy.length >= 10 ? 10 : tempy.length;
            setFront(tempy.length > 10);
            setBack(false); // Reset back button state
            setMax(max);
            setMin(0);
            setStaticData(tempy);
            setData(tempy.slice(0, max));
            
            // Log what is actually being set to the data state for rendering
            console.log('DATA BEING RENDERED TO TABLE:');
            console.log(`First page data (${Math.min(3, tempy.slice(0, max).length)} sample rows):`);
            const dataForRendering = tempy.slice(0, max);
            for (let i = 0; i < Math.min(3, dataForRendering.length); i++) {
              console.log(`Table Row ${i+1}:`, JSON.stringify(dataForRendering[i]));
            }
          } else {
            // No data case
            console.log('Transaction Table: No data items could be processed');
            console.log('Transaction Table: Original booking count was:', bookingResponse.data.data?.length || 0);
            
            // Try to see what's wrong with the data
            if (bookingResponse.data.data && bookingResponse.data.data.length > 0) {
              console.log('Transaction Table: DEBUGGING - Sample of raw bookings that failed processing:');
              bookingResponse.data.data.slice(0, 3).forEach((item: any, idx: number) => {
                console.log(`Failed Item ${idx+1}:`, JSON.stringify({
                  _id: item._id,
                  bookingId: item.bookingId,
                  warehouse: item.warehouse || 'Missing Warehouse',
                  dates: {
                    depositDate: item.gradeDetails?.depositDate || item.fromDate || item.createdAt || 'No Date',
                    withdrawalDate: item.withdrawalDetails?.withdrawalDate || (item.isBookingWithdrawn ? item.updatedAt : 'N/A')
                  }
                }, null, 2));
              });
              
              // Create fallback rows with basic info
              console.log('Transaction Table: Creating fallback rows from raw data');
              const fallbackRows: any[][] = [];
              
              for (const item of bookingResponse.data.data.slice(0, 15)) { // Process first 15 items
                try {
                  const fallbackRow = [
                    item.warehouse ? 'ID: ' + String(item.warehouse).substring(0, 8) + '...' : 'No Warehouse',
                    item.createdAt ? formatDate(item.createdAt) : 'No Date',
                    item.gradeDetails?.slotNumber || 'N/A',
                    item.bookingId || item._id?.toString() || 'N/A',
                    item.totalWeight?.toString() || 'N/A',
                    item.updatedAt ? formatDate(item.updatedAt) : 'N/A',
                    item.Commodity && item.Commodity.length > 0 ? item.Commodity[0].name : 'N/A',
                    item._id?.toString() || 'N/A',
                  ];
                  fallbackRows.push(fallbackRow);
                } catch (e) {
                  console.error('Error creating fallback row:', e);
                }
              }
              
              if (fallbackRows.length > 0) {
                console.log(`Created ${fallbackRows.length} fallback rows`);
                const max = fallbackRows.length >= 10 ? 10 : fallbackRows.length;
                setFront(fallbackRows.length > 10);
                setBack(false);
                setMax(max);
                setMin(0);
                setStaticData(fallbackRows);
                setData(fallbackRows.slice(0, max));
              } else {
                setStaticData([]);
                setData([]);
                setMin(0);
                setMax(0);
                setFront(false);
                setBack(false);
              }
            } else {
              setStaticData([]);
              setData([]);
              setMin(0);
              setMax(0);
              setFront(false);
              setBack(false);
            }
          }        // Always update last fetch time and reset reload flag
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

  // Add effect to refetch data when page changes
  useEffect(() => {
    if (lastFetchTime) { // Only trigger if we've already had an initial load
      console.log(`Transaction Table: Page changed to ${currentPage}, refetching data...`);
      getData(true); // Force refresh when page changes
    }
  }, [currentPage]);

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
        dataLength: Staticdata.length,
        currentPage,
        totalPages
      });
      
      // Force reset loading state as a safety measure
      setInitialLoading(false);
      setLoadingMore(false);
      
      // Reset to page 1 when screen is focused
      setCurrentPage(1);
      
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
    }, [currentPage])  // Include currentPage in dependencies
  );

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
              style={styles.downloadButton}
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
            <Text style={styles.emptyText}>
              {rawBookingData.length > 0 ? 
                `We found ${rawBookingData.length} bookings in the database, but they couldn't be displayed. This could be due to missing warehouse information or invalid date formats.` :
                "No bookings were found in the database. Try refreshing or checking other pages."
              }
            </Text>
            <TouchableOpacity 
              style={styles.retryButton} 
              onPress={() => getData(true)}>
              <Text style={styles.retryButtonText}>Retry</Text>
            </TouchableOpacity>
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
  downloadButton: {
    height: 40,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: '#707371',
    backgroundColor: 'rgba(12, 68, 125, 1)',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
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
