import {NavigationProp, useNavigation} from '@react-navigation/native';
import React, {useEffect, useState} from 'react';
import {FlatList} from 'react-native-gesture-handler';
import {useSelector} from 'react-redux';
import Dissmiss from '../../assets/Dissmiss';
import Edit from '../../assets/Edit';
import Location from '../../assets/Location';
import Plus from '../../assets/Plus';
import ButtonWithAutoWidth from '../../components/ButtonWithAutoWidth';
import HomeHeader from '../../components/HomeHeader';
import {
  ActivityIndicator,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import HomeMenu from '../../components/HomeMenu';
import HomeNotification from '../../components/HomeNotification';
import NavBar from '../../components/NavBar';
import textStyles from '../../components/textStyles';
import Layout from '../../layouts/layout';
import {RootState} from '../../redux/store';
import {Booking, authApi, warehouseApi} from '../../service/api';
import {Warehouse as warehouse} from '../../types/entities';
import CustomText from '../../components/Customtext';
import {useTranslation} from 'react-i18next';
import {SafeAreaView} from 'react-native-safe-area-context';
import Icons from 'react-native-vector-icons/MaterialCommunityIcons';
import Toast from 'react-native-toast-message';
import {Dimensions} from 'react-native';
 import logger from '../../utils/logger';

const {width: screenWidth, height: screenHeight} = Dimensions.get('window');

type DeleteBoxProps = {
  onConfirm: () => void;
  onCancel: () => void;
};

const Warehouse = ({route}:any) => {
  const data = route.params && route.params.data ? route.params.data : [];
  const [menu, setMenu] = useState<boolean>(false);
  const [notification, setNotification] = useState<boolean>(false);
  const [isVisible, setIsVisible] = useState<boolean | undefined>(false);
  const [kycStatus, setKycStatus] = useState(false);
  const [booking, setBooking] = useState<warehouse[] | null>(null);
  const {t} = useTranslation();
  const [selectedToDelete, setSelectedToDelete] = useState<warehouse | null>(
    null,
  );
  const [loading, setLoading] = useState<boolean>(true); 
  const [loadingMore, setLoadingMore] = useState<boolean>(false); 
  const [error, setError] = useState<string | null>(null);
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const role = useSelector((state: RootState) => state.user.role);
  
  // Pagination state
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [totalPages, setTotalPages] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(20); // Increased from 5 to 20
  const [totalItems, setTotalItems] = useState<number>(0);
  
  // Add cache state to reduce API calls
  const [lastFetchTime, setLastFetchTime] = useState<number>(0);
  const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes cache
  
  // State to track which warehouses are being loaded
  const [loadingWarehouses, setLoadingWarehouses] = useState<Record<string, boolean>>({});
  const [warehouseDetails, setWarehouseDetails] = useState<Record<string, any>>({});
  const [warehouseError, setWarehouseError] = useState<Record<string, string>>({});

  // Function to fetch complete warehouse details
  const fetchWarehouseDetails = async (warehouseId: string) => {
    if (!warehouseId) return;
    
    // Skip if already loading or if we already have the data
    if (loadingWarehouses[warehouseId] || 
        (warehouseDetails[warehouseId] && 
         warehouseDetails[warehouseId].warehouse_name)) {
      return;
    }
    
    // Mark as loading
    setLoadingWarehouses(prev => ({
      ...prev,
      [warehouseId]: true
    }));
    
    try {
      console.log(`[LOCATION DEBUG] Fetching details for warehouse ${warehouseId}...`);
      const warehouseData = await warehouseApi.getWarehouseById(warehouseId);
      
      if (warehouseData) {
        console.log(`[LOCATION DEBUG] Successfully fetched details for warehouse ${warehouseId}`);
        
        // Log the location and capacity data from the response
        let locationInfo = 'No location data';
        let capacityInfo = 'No capacity data';
        
        if (warehouseData.location && typeof warehouseData.location === 'object') {
          locationInfo = JSON.stringify(warehouseData.location);
        }
        
        if (warehouseData.capacity && typeof warehouseData.capacity === 'object') {
          capacityInfo = JSON.stringify(warehouseData.capacity);
        }
        
        console.log('[LOCATION DEBUG] Warehouse data:', {
          warehouse_name: warehouseData.warehouse_name || 'No name',
          hasLocationObject: warehouseData.location ? 'Yes' : 'No',
          locationInfo,
          hasCapacityObject: warehouseData.capacity ? 'Yes' : 'No',
          capacityInfo,
          total_capacity: warehouseData.capacity?.total || warehouseData.total_capacity || 'N/A',
          filled_capacity: warehouseData.capacity?.filled || warehouseData.filled_capacity || 'N/A',
          remainingCapacity: warehouseData.capacity?.remaining || warehouseData.remainingCapacity || 'N/A',
          locality_area: warehouseData.location?.locality_area || warehouseData.locality_area || 'No locality',
          city: warehouseData.location?.city || warehouseData.city || 'No city',
          state: warehouseData.location?.state || warehouseData.State || 'No state',
          fullData: JSON.stringify(warehouseData).substring(0, 500) + '...' // Log first 500 chars to avoid console overflow
        });
        
        // Store the complete warehouse data
        setWarehouseDetails(prev => ({
          ...prev,
          [warehouseId]: warehouseData
        }));
        
        // Clear any previous errors
        setWarehouseError(prev => ({
          ...prev,
          [warehouseId]: ''
        }));
      } else {
        logger.error(`[LOCATION DEBUG] No data returned for warehouse ${warehouseId}`);
        setWarehouseError(prev => ({
          ...prev,
          [warehouseId]: 'Failed to load warehouse details'
        }));
      }
    } catch (error: any) {
      logger.error(`[LOCATION DEBUG] Error fetching warehouse ${warehouseId}:`, error);
      console.log('[LOCATION DEBUG] Error response:', error.response?.data || 'No response data');
      setWarehouseError(prev => ({
        ...prev,
        [warehouseId]: error.message || 'Failed to load warehouse details'
      }));
    } finally {
      // Mark as not loading anymore
      setLoadingWarehouses(prev => ({
        ...prev,
        [warehouseId]: false
      }));
    }
  };

  const getData = async (isRefresh = false, forceRefresh = false, page = currentPage, retryCount = 0) => {
    setLoadingMore(true);
    
    // Performance measurements
    const overallStartTime = performance.now();
    // console.log(`[PERF] Starting data fetch at ${new Date().toISOString()}`);
    
    // We still use the refreshing state for pull-to-refresh
    if (isRefresh) {
      setLoading(true);
      // Reset to first page on refresh
      page = 1;
      setCurrentPage(1);
    }
    
    setError(null);
    
    // Check if we can use cached data (unless force refresh is requested)
    const now = Date.now();
    if (!forceRefresh && booking && booking.length > 0 && (now - lastFetchTime < CACHE_DURATION) && page === currentPage) {
      // console.log('[PERF] Using cached warehouse data');
      setLoading(false);
      setLoadingMore(false);
      return;
    }
    
    try {
      // console.log(`[PERF] Fetching warehouse data for page ${page}... (start time:`, new Date().toISOString(), ')');
      const apiCallStartTime = performance.now();
      
      let response = null;
      
      // Add a timeout for the API request
      const requestTimeout = 15000; // 15 seconds
      
      try {
        // Use simpler timeout mechanism with AbortController
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), requestTimeout);
        
        if (role === 'manager') {
          // Update the API call to include pagination parameters
          response = await warehouseApi.getAllWarehousesForManager(page, pageSize);
        } else {
          // Update the API call to include pagination parameters
          response = await warehouseApi.getAllWarehousesForOwner(page, pageSize);
        }
        
        clearTimeout(timeoutId);
      } catch (apiError: any) {
        // Handle specific API errors
        if (apiError.message === 'Request timed out') {
          throw new Error('Server is taking too long to respond. Please try again later.');
        }
        throw apiError;
      }
      
      const apiCallEndTime = performance.now();
      const apiCallDuration = apiCallEndTime - apiCallStartTime;
      // console.log(`[PERF] API call completed in ${apiCallDuration.toFixed(2)}ms`);
      
      // Check response size
      const responseSize = JSON.stringify(response).length / 1024;
      // console.log(`[PERF] Response size: ${responseSize.toFixed(2)} KB`);
      
      // Check if response has the expected structure
      if (response && typeof response === 'object') {
        // Use type assertion for TypeScript
        const typedResponse = response as any;
        
        // Validate the data structure
        const hasValidData = typedResponse.data && Array.isArray(typedResponse.data);
        
        if (!hasValidData) {
          logger.error('[PERF] Invalid response format:', typedResponse);
          throw new Error('Server returned an invalid data format');
        }
        
        const temp = typedResponse.data;
        
        // console.log(`[PERF] Number of items returned: ${temp.length}`);
        
        // Update pagination metadata if available
        if (typedResponse.meta && typeof typedResponse.meta === 'object') {
          setTotalPages(typedResponse.meta.totalPages || 1);
          setTotalItems(typedResponse.meta.totalItems || temp.length);
          setCurrentPage(typedResponse.meta.currentPage || page);
          // console.log('[PERF] Pagination info:', typedResponse.meta);
        }
        
        // Process warehouse data more efficiently (only essential processing)
        const processingStartTime = performance.now();
        
        // Process in batches to avoid blocking the main thread
        const processedWarehouses: any[] = [];
        const batchSize = 10;
        
        for (let i = 0; i < temp.length; i += batchSize) {
          const batch = temp.slice(i, i + batchSize);
          
          // Process this batch
          const processedBatch = batch.map((warehouse: any) => {
            // Only calculate remaining capacity if needed
            if (warehouse.total_capacity !== undefined && 
                warehouse.filled_capacity !== undefined && 
                warehouse.remainingCapacity === undefined) {
              
              const total = typeof warehouse.total_capacity === 'string' 
                ? parseFloat(warehouse.total_capacity) 
                : warehouse.total_capacity || 0;
                
              const filled = typeof warehouse.filled_capacity === 'string'
                ? parseFloat(warehouse.filled_capacity)
                : warehouse.filled_capacity || 0;
                
              warehouse.remainingCapacity = total - filled;
            }
            return warehouse;
          });
          
          processedWarehouses.push(...processedBatch);
          
          // Allow UI to breathe between batches if needed
          if (i + batchSize < temp.length) {
            await new Promise(resolve => setTimeout(resolve, 0));
          }
        }
        
        const processingEndTime = performance.now();
        const processingDuration = processingEndTime - processingStartTime;
        // console.log(`[PERF] Data processing completed in ${processingDuration.toFixed(2)}ms`);
        
        const renderStartTime = performance.now();
        
        // Sort warehouses by latest first (using MongoDB ObjectId timestamp)
        const sortedWarehouses = processedWarehouses.sort((a, b) => {
          // Extract timestamp from MongoDB ObjectId (first 8 characters are timestamp in hex)
          const getTimestamp = (id: string) => {
            if (!id || typeof id !== 'string' || id.length < 8) return 0;
            try {
              // Convert first 8 hex characters to timestamp
              return parseInt(id.substring(0, 8), 16) * 1000;
            } catch {
              return 0;
            }
          };
          
          const timestampA = getTimestamp(a._id || a.id);
          const timestampB = getTimestamp(b._id || b.id);
          
          // Sort by newest first (descending order)
          return timestampB - timestampA;
        });
        
        // If refreshing or first page, replace the data
        // Otherwise for subsequent pages, append the data
        if (isRefresh || page === 1) {
          setBooking(sortedWarehouses);
        } else {
          setBooking(prevBookings => {
            // Sort the combined array to maintain latest-first order
            const combined = [...(prevBookings || []), ...sortedWarehouses];
            return combined.sort((a, b) => {
              const getTimestamp = (id: string) => {
                if (!id || typeof id !== 'string' || id.length < 8) return 0;
                try {
                  return parseInt(id.substring(0, 8), 16) * 1000;
                } catch {
                  return 0;
                }
              };
              
              const timestampA = getTimestamp(a._id || a.id);
              const timestampB = getTimestamp(b._id || b.id);
              
              return timestampB - timestampA;
            });
          });
        }
        
        const renderEndTime = performance.now();
        const renderDuration = renderEndTime - renderStartTime;
        // console.log(`[PERF] State update completed in ${renderDuration.toFixed(2)}ms`);
        
        setLastFetchTime(now);
      } else {
        logger.error('[PERF] Invalid data format received:', response);
        setError('Received invalid data format from server');
      }
      
      // Get user profile separately - only if we don't have it yet or on force refresh
      if (!kycStatus || forceRefresh) {
        try {
          const profileStartTime = performance.now();
          const user = await authApi.getUserProfile();
          const profileEndTime = performance.now();
          // console.log(`[PERF] User profile fetch completed in ${(profileEndTime - profileStartTime).toFixed(2)}ms`);
          setKycStatus(user.isKycDone);
        } catch (profileError) {
          logger.error('[PERF] Failed to fetch user profile:', profileError);
          // Don't block main data if profile fails
        }
      }
      
      const overallEndTime = performance.now();
      const totalDuration = overallEndTime - overallStartTime;
      // console.log(`[PERF] Total getData operation completed in ${totalDuration.toFixed(2)}ms`);
    } catch (error: any) {
      logger.error('[PERF] Failed to fetch warehouse data:', error);
      
      // Implement retry logic (max 2 retries)
      const MAX_RETRIES = 2;
      if (retryCount < MAX_RETRIES && (error.message.includes('timeout') || error.message.includes('Network Error'))) {
        logger.info(`[PERF] Retrying API call (${retryCount + 1}/${MAX_RETRIES})...`);
        
        // Wait a bit before retrying (exponential backoff)
        const backoffTime = 1000 * Math.pow(2, retryCount);
        await new Promise(resolve => setTimeout(resolve, backoffTime));
        
        // Retry with incremented retry count
        return getData(isRefresh, forceRefresh, page, retryCount + 1);
      }
      
      // If retries failed or other error, show appropriate message
      // Specific error handling
      if (error.message === 'Server returned an invalid data format') {
        setError('Server returned invalid data. Please try again later.');
      } else if (error.message.includes('timeout') || error.message.includes('Network Error')) {
        setError('Network timeout. Server is taking too long to respond.');
      } else {
        setError('Failed to load warehouses. Please try again.');
      }
      
      // Show a toast with more details
      Toast.show({
        type: 'error',
        text1: 'Connection issue',
        text2: error.message || 'Please try again later',
        visibilityTime: 4000
      });
      
      // Keep previous data if available
      // Don't update state if we have data and this is just a background refresh
      if (!booking || booking.length === 0) {
        setBooking([]);
      }
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  };
  useEffect(() => {
    // Add a small delay on initial load to allow UI to render first
    const timer = setTimeout(() => {
      getData(false, false); // Initial load, not a refresh, not forced
    }, 100);
    
    return () => clearTimeout(timer);
  }, [refreshTrigger]);
  
  // Fetch warehouse details when the warehouse list changes
  useEffect(() => {
    if (booking && booking.length > 0) {
      // Limit initial fetch to first 5 visible warehouses to speed up rendering
      const visibleWarehouses = booking.slice(0, 5);
      
      // Fetch details for initial visible warehouses in parallel
      const fetchInitialDetails = async () => {
        const fetchPromises = visibleWarehouses.map(warehouse => {
          if (warehouse && warehouse._id) {
            return fetchWarehouseDetails(warehouse._id);
          }
          return Promise.resolve();
        });
        
        await Promise.all(fetchPromises);
        
        // Then fetch the rest with a slight delay
        setTimeout(() => {
          const remainingWarehouses = booking.slice(5);
          remainingWarehouses.forEach((warehouse, index) => {
            if (warehouse && warehouse._id) {
              // Spread out requests to reduce server load
              setTimeout(() => fetchWarehouseDetails(warehouse._id), index * 300);
            }
          });
        }, 1000);
      };
      
      fetchInitialDetails();
    }
  }, [booking?.length]);

  const deleteWarehouse = async (id: any) => {
    try {
      setLoading(true);
      const response = await warehouseApi.deleteWarehouse(id);
      
      // Check if deletion was successful
      if (response?.status === 200) {
        Toast.show({
          type: 'success',
          text1: 'Warehouse deleted successfully',
        });
        // Refresh data after deletion (force refresh to get accurate data)
        getData(true, true);
      } else {
        Toast.show({
          type: 'error',
          text1: response?.data?.message ? String(response.data.message) : 'Unknown error',
        });
      }
    } catch (error: any) {
      Toast.show({
        type: 'error',
        text1: error?.message,
      });
    } finally {
      setLoading(false);
      setSelectedToDelete(null);
    }
  };

  const handleMenu = () => {
    setMenu(!menu);
  };
  const handleNotification = () => {
    setNotification(!notification);
  };
  const navigation = useNavigation<NavigationProp<Record<string, object>>>();
  return (
    <SafeAreaView style={{flex: 1, backgroundColor: '#FFFFFF'}}>
      <Layout>
        <HomeHeader
          menuCallBack={handleMenu}
          notificationCallBack={handleNotification}
        />
        
        {/* Empty State */}
        {!error && booking && booking.length === 0 ? (
          <View style={{marginHorizontal: 16}}>
            <View
              style={{
                backgroundColor: '#F7F7F7',
                width: 328,
                padding: 16,
                borderRadius: 8,
                alignItems: 'center',
                gap: 16,
              }}>
              <Text
                style={[textStyles.bodyB4, {width: 243, textAlign: 'center'}]}>
                {t('complete_info_text')}
              </Text>
              <View style={{width: 194, height: 48}}>
                <ButtonWithAutoWidth
                  role="iButton"
                  text="  Add warehouse"
                  txtcolor="#FFFFFF"
                  bgcolor="#0C447D"
                  borderColor="#0C447D"
                  component={() => <Plus color={'#fff'} props={undefined} />}
                  onPress={() => {
                    // if kyc is false we will add kyc
                    if (kycStatus === true) {
                      navigation.navigate('AddWarehouse', {data: data});
                    } else {
                      setIsVisible(true);
                    }
                  }}
                />
              </View>
            </View>
          </View>
        ) : (
          <View style={{flex: 1}}>
            <View style={{gap: 4, marginBottom: 24}}>
              <CustomText
                translationKey="Warehouses"
                style={[
                  textStyles.headingH6,
                  {textAlign: 'center', color: '#1C1C1C', padding: 3},
                ]}
              />

              {role === 'manager' ? null : (
                <TouchableOpacity
                  style={{
                    gap: 4,
                    padding: 4,
                    flexDirection: 'row',
                    justifyContent: 'center',
                    alignItems: 'center',
                  }}
                  onPress={() => {
                    navigation.navigate('AddWarehouse', {data: data});
                  }}>
                  <Plus color={'#0C447D'} props={undefined} />
                  <CustomText
                    style={[textStyles.buttonTextUnderline, {}]}
                    translationKey="Add warehouse"
                  />
                </TouchableOpacity>
              )}
            </View>
            <FlatList
              scrollEnabled
              data={booking || []} 
              keyExtractor={(item, index) => item?._id || index.toString()}
              ListEmptyComponent={
                !loading && !loadingMore && !error && booking && booking.length === 0 ? (
                  <View style={{padding: 20, alignItems: 'center'}}>
                    <Text style={{color: '#1C1C1C'}}>No warehouses found</Text>
                  </View>
                ) : null
              }
              ListFooterComponent={
                <>
                  {loading || loadingMore ? (
                    <View style={{padding: 20, alignItems: 'center'}}>
                      <ActivityIndicator color="#0C447D" size="large" />
                    </View>
                  ) : error ? (
                    <View style={{padding: 20, alignItems: 'center'}}>
                      <Text style={{color: 'red', marginBottom: 16, textAlign: 'center'}}>{error}</Text>
                      <View style={{flexDirection: 'row', justifyContent: 'space-around', width: '80%'}}>
                        {booking && booking.length > 0 && (
                          <TouchableOpacity 
                            style={{
                              backgroundColor: '#E0E0E0',
                              padding: 12,
                              borderRadius: 8,
                              width: '45%',
                              alignItems: 'center'
                            }}
                            onPress={() => {
                              // Use cached data
                              setError(null);
                            }}>
                            <Text style={{color: '#0C447D'}}>Use Cached</Text>
                          </TouchableOpacity>
                        )}
                        <TouchableOpacity 
                          style={{
                            backgroundColor: '#0C447D',
                            padding: 12,
                            borderRadius: 8,
                            width: booking && booking.length > 0 ? '45%' : '80%',
                            alignItems: 'center'
                          }}
                          onPress={() => getData(true, true)}>
                          <Text style={{color: 'white'}}>Retry</Text>
                        </TouchableOpacity>
                      </View>
                    </View>
                  ) : null}
                </>
              }
              onRefresh={() => getData(true, false)}
              refreshing={loading}
              onEndReached={() => {
                // Load more data when user reaches the end of the list
                if (!loadingMore && currentPage < totalPages) {
                  // console.log(`End of list reached, loading page ${currentPage + 1}...`);
                  getData(false, false, currentPage + 1);
                }
              }}
              onEndReachedThreshold={0.5}
              renderItem={({item, index}) => {
                // Get warehouse details if available
                const warehouseId = item._id;
                const isLoading = loadingWarehouses[warehouseId];
                const details = warehouseDetails[warehouseId];
                const error = warehouseError[warehouseId];
                
                // Combine basic data with detailed data
                const warehouse = {
                  ...item,
                  ...(details || {})
                };
                
                // Normalize warehouse data based on API response structure
                // Check if we need to process capacity data from the new structure
                if (!warehouse.remainingCapacity && warehouse.capacity) {
                  if (warehouse.capacity.remaining !== undefined) {
                    warehouse.remainingCapacity = warehouse.capacity.remaining;
                  } else if (warehouse.capacity.total !== undefined && warehouse.capacity.filled !== undefined) {
                    warehouse.remainingCapacity = warehouse.capacity.total - warehouse.capacity.filled;
                  }
                }
                
                // Process capacity based on old structure if needed
                if (!warehouse.remainingCapacity && 
                    warehouse.total_capacity !== undefined && 
                    warehouse.filled_capacity !== undefined) {
                  const total = typeof warehouse.total_capacity === 'string' 
                    ? parseFloat(warehouse.total_capacity) 
                    : warehouse.total_capacity || 0;
                    
                  const filled = typeof warehouse.filled_capacity === 'string'
                    ? parseFloat(warehouse.filled_capacity)
                    : warehouse.filled_capacity || 0;
                    
                  warehouse.remainingCapacity = total - filled;
                }
                
                // Debug log for rendering item
                // console.log(`Rendering warehouse ${index}:`, 
                //   `id: ${warehouse._id}`,
                //   `name: ${warehouse.warehouse_name || 'Loading...'}`,
                //   `hasDetails: ${!!details}`,
                //   `isLoading: ${isLoading}`,
                //   `hasError: ${!!error}`
                // );
                
                return (
                <View style={{alignItems: 'center'}}>
                  <Modal
                    transparent={true}
                    visible={!!selectedToDelete}
                    animationType="fade"
                    onRequestClose={() => setSelectedToDelete(null)}>
                    <View
                      style={{
                        flex: 1,
                        justifyContent: 'center',
                        alignItems: 'center',
                        backgroundColor: 'rgba(0,0,0,0.5)',
                      }}>
                      <View style={styles.deleteModal}>
                        {loading && (
                          <ActivityIndicator color={'#ccc'} size={'large'} />
                        )}
                        <Text
                          style={{
                            fontSize: 16,
                            marginBottom: 16,
                            color: '#000',
                          }}>
                          {`${t('confirmDelete')}`}
                        </Text>
                        <View
                          style={{
                            flexDirection: 'row',
                            justifyContent: 'space-around',
                          }}>
                          <TouchableOpacity
                            onPress={() => setSelectedToDelete(null)}>
                            <Text style={{color: 'gray'}}>{t('Cancel')}</Text>
                          </TouchableOpacity>
                          <TouchableOpacity
                            onPress={() => {
                              deleteWarehouse(selectedToDelete?._id);
                            }}>
                            <Text style={{color: 'red'}}>{t('delete')}</Text>
                          </TouchableOpacity>
                        </View>
                      </View>
                    </View>
                  </Modal>

                  <View
                    style={{alignItems: 'center', padding: screenWidth * 0.04}}>
                    <View>
                      <Text
                        style={[
                          textStyles.headingH6_5,
                          {color: 'black', marginBottom: screenHeight * 0.01},
                        ]}>
                        {loadingWarehouses[item._id] 
                          ? 'Loading...' 
                          : warehouse.warehouse_name || 'Warehouse'}
                      </Text>
                      {warehouseError[item._id] ? (
                        <Text style={{color: 'red', fontSize: 12}}>
                          {warehouseError[item._id]}
                        </Text>
                      ) : null}
                    </View>

                    <View style={styles.locationContainer}>
                      <TouchableOpacity
                        style={styles.deleteButton}
                        onPress={() => setSelectedToDelete(item)}>
                        <Icons
                          name="delete"
                          color="white"
                          size={20}
                          style={{alignSelf: 'center'}}
                        />
                      </TouchableOpacity>
                      <View style={styles.addressContainer}>
                        <Location />
                        <Text style={[textStyles.bodyB3, styles.addressText]}>
                          {(() => {
                            if (loadingWarehouses[item._id]) {
                              return 'Loading location...';
                            }
                            
                            // Try to get location from different possible structures in the API response
                            let locality, city, state, pincode;
                            
                            // First check if we have the location object as shown in Postman response
                            if (warehouse.location && typeof warehouse.location === 'object') {
                              locality = warehouse.location.locality_area;
                              city = warehouse.location.city;
                              state = warehouse.location.state;
                              pincode = warehouse.location.pincode;
                              
                              // If we have a fullAddress, we can use that directly
                              if (warehouse.location.fullAddress) {
                                return warehouse.location.fullAddress;
                              }
                            }
                            
                            // Fallback to the old structure if needed
                            if (!locality && warehouse.locality_area) locality = warehouse.locality_area;
                            if (!city && warehouse.city) city = warehouse.city;
                            if (!state && warehouse.State) state = warehouse.State;
                            if (!pincode && warehouse.pincode) pincode = warehouse.pincode;
                            
                            // Log location data for debugging
                            console.log(`[LOCATION DEBUG] Rendering address for warehouse ${item._id}:`, {
                              item_id: item._id,
                              warehouse_id: warehouse._id,
                              warehouse_name: warehouse.warehouse_name || 'N/A',
                              locationObject: warehouse.location ? 'Present' : 'Missing',
                              locality: locality || 'N/A',
                              city: city || 'N/A',
                              state: state || 'N/A',
                              pincode: pincode || 'N/A',
                              hasDetails: !!warehouseDetails[item._id],
                              hasError: !!warehouseError[item._id],
                              isLoading: !!loadingWarehouses[item._id]
                            });
                            
                            const addressString = `${locality || 'N/A'}, ${t(city) || 'N/A'}, ${t(state) || 'N/A'} ${pincode ? `- ${pincode}` : ''}`;
                            console.log(`[LOCATION DEBUG] Final address string: "${addressString}"`);
                            
                            return addressString;
                          })()}
                        </Text>
                      </View>
                    </View>
                  </View>
                  <View style={{gap: 24, flexDirection: 'row', marginTop: 8}}>
                    <View
                      style={{
                        borderRadius: 8,
                        gap: 8,
                        paddingHorizontal: 12,
                        paddingVertical: 8,
                        backgroundColor: '#FFE4F2',
                        alignItems: 'center',
                      }}>
                      <CustomText
                        translationKey="Total capacity"
                        style={[
                          textStyles.bodyTable,
                          {color: '#1C1C1C', width: 70},
                        ]}
                      />

                      <Text style={[textStyles.headingH7, {color: '#1C1C1C'}]}>
                        {(() => {
                          if (loadingWarehouses[item._id]) {
                            return '...';
                          }
                          
                          // Try to get total capacity from different structures
                          if (warehouse.capacity && warehouse.capacity.total !== undefined) {
                            return warehouse.capacity.total.toString();
                          }
                          
                          return warehouse.total_capacity !== undefined 
                            ? warehouse.total_capacity.toString() 
                            : 'N/A';
                        })()}
                      </Text>
                    </View>
                    <View
                      style={{
                        borderRadius: 8,
                        gap: 8,
                        paddingHorizontal: 12,
                        paddingVertical: 8,
                        backgroundColor: '#C8FFF5',
                        alignItems: 'center',
                      }}>
                      <Text
                        style={[
                          textStyles.bodyTable,
                          {color: '#1C1C1C', width: 65, padding: 3},
                        ]}>
                        {t('Filled capacity')}
                      </Text>
                      <Text style={[textStyles.headingH7, {color: '#1C1C1C'}]}>
                        {(() => {
                          if (loadingWarehouses[item._id]) {
                            return '...';
                          }
                          
                          // Try to get filled capacity from different structures
                          if (warehouse.capacity && warehouse.capacity.filled !== undefined) {
                            return warehouse.capacity.filled.toString();
                          }
                          
                          return warehouse.filled_capacity !== undefined 
                            ? warehouse.filled_capacity.toString() 
                            : '0';
                        })()}
                      </Text>
                    </View>
                    <View
                      style={{
                        borderRadius: 8,
                        gap: 8,
                        paddingHorizontal: 12,
                        paddingVertical: 8,
                        backgroundColor: '#FFE3AC',
                        alignItems: 'center',
                      }}>
                      <Text
                        style={[
                          textStyles.bodyTable,
                          {color: '#1C1C1C', width: 78, padding: 3},
                        ]}>
                        {t('Remaining capacity')}
                      </Text>
                      <Text style={[textStyles.headingH7, {color: '#1C1C1C'}]}>
                        {(() => {
                          if (loadingWarehouses[item._id]) {
                            return '...';
                          }
                          
                          let displayValue = 'N/A';
                          
                          // Try to get remaining capacity from different structures
                          if (warehouse.capacity && warehouse.capacity.remaining !== undefined) {
                            return warehouse.capacity.remaining.toString();
                          }
                          
                          if (warehouse.remainingCapacity !== undefined) {
                            displayValue = warehouse.remainingCapacity.toString();
                          } else if (warehouse.capacity && warehouse.capacity.total !== undefined && warehouse.capacity.filled !== undefined) {
                            displayValue = (warehouse.capacity.total - warehouse.capacity.filled).toString();
                          } else if (warehouse.total_capacity !== undefined && warehouse.filled_capacity !== undefined) {
                            const total = typeof warehouse.total_capacity === 'string' 
                              ? parseFloat(warehouse.total_capacity) 
                              : warehouse.total_capacity;
                              
                            const filled = typeof warehouse.filled_capacity === 'string'
                              ? parseFloat(warehouse.filled_capacity)
                              : warehouse.filled_capacity;
                              
                            displayValue = (total - filled).toString();
                          }
                          
                          return displayValue;
                        })()}
                      </Text>
                    </View>
                  </View>
                  <View
                    style={{
                      flexDirection: 'row',
                      gap: 24,
                      marginHorizontal: 16,
                      marginTop: 16,
                    }}>
                    <View style={{width: '46%'}}>
                      <ButtonWithAutoWidth
                        role="iButton"
                        text="View details"
                        borderColor="#07294B"
                        txtcolor="#07294B"
                        onPress={() => {
                          if (loadingWarehouses[item._id]) {
                            Toast.show({
                              type: 'info',
                              text1: 'Still loading warehouse details',
                              text2: 'Please wait a moment...',
                            });
                            return;
                          }
                          
                          navigation.navigate('ViewDetails', {
                            warehouse: warehouse as warehouse,
                          });
                        }}
                      />
                    </View>
                    <View style={{width: '46%'}}>
                      <ButtonWithAutoWidth
                        role="iButton"
                        text="Edit details"
                        borderColor="#07294B"
                        txtcolor="#07294B"
                        onPress={() => {
                          if (loadingWarehouses[item._id]) {
                            Toast.show({
                              type: 'info',
                              text1: 'Still loading warehouse details',
                              text2: 'Please wait a moment...',
                            });
                            return;
                          }
                          
                          navigation.navigate('WarehouseDetailOwner', {
                            warehouse: warehouse as warehouse,
                          });
                        }}
                        component={() => <Edit />}
                      />
                    </View>
                  </View>
                  <View style={{width: '46%', marginTop: 24}}>
                    <ButtonWithAutoWidth
                      role="iButton"
                      text={t('Book warehouse')}
                      borderColor="#0C447D"
                      bgcolor="#0C447D"
                      txtcolor="#FFFFFF"
                      onPress={() => {
                        if (loadingWarehouses[item._id]) {
                          Toast.show({
                            type: 'info',
                            text1: 'Still loading warehouse details',
                            text2: 'Please wait a moment...',
                          });
                          return;
                        }
                        
                        navigation.navigate('WOBookWarehouse', {
                          warehouse: warehouse as Partial<warehouse>,
                        });
                      }}
                    />
                  </View>
                  <View
                    style={{
                      borderBottomWidth: 1,
                      width: 328,
                      borderColor: '#C1C4C2',
                      marginVertical: 32,
                      marginHorizontal: 16,
                    }}
                  />
                </View>
              )}}
            />
          </View>
        )}
        <Modal
          animationType="fade"
          transparent={true}
          visible={isVisible}
          onRequestClose={() => setIsVisible(false)}>
          <View style={styles.modalOverlay} />
          <View style={styles.modalContainer}>
            <TouchableOpacity
              onPress={() => setIsVisible(false)}
              style={styles.DissmissBotton}>
              <Dissmiss />
            </TouchableOpacity>
            <View style={styles.optionPosition}>
              <View style={styles.modalTitle}>
                <Text style={[textStyles.headingH7, styles.modalText]}>
                  {t('complete_kyc_info')}
                </Text>
                <View style={styles.buttonRow}>
                  <View style={styles.buttonHalf}>
                    <ButtonWithAutoWidth
                      txtcolor="#07294B"
                      borderColor="#07294B"
                      text="Back"
                      role="iButton"
                      onPress={() => setIsVisible(false)}
                    />
                  </View>
                  <View style={styles.buttonHalf}>
                    <ButtonWithAutoWidth
                      role="iButton"
                      text="Verify KYC"
                      bgcolor="#0C447D"
                      borderColor="#0C447D"
                      txtcolor="#FFFFFF"
                      onPress={() => {
                        navigation.navigate('KycOwner', {});
                        setIsVisible(false);
                      }}
                    />
                  </View>
                </View>
              </View>
            </View>
          </View>
        </Modal>
        <Modal visible={menu} transparent={true}>
          <HomeMenu exitCallBack={handleMenu} />
        </Modal>
        <Modal visible={notification} transparent={true}>
          <HomeNotification exitCallBack={handleNotification} />
        </Modal>
      </Layout>
      <NavBar current="Warehouse" />
    </SafeAreaView>
  );
};

export default Warehouse;

const styles = StyleSheet.create({
  modalOverlay: {
    backgroundColor: '#5E5E5EB2',
    width: '100%',
    height: '100%',
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: screenWidth * 0.9,
    marginBottom: screenHeight * 0.015,
    position: 'relative',
  },
  deleteButton: {
    position: 'absolute',
    right: 0,
    bottom: screenHeight * 0.06,
    backgroundColor: 'red',
    borderWidth: 1,
    borderRadius: 8,
    borderColor: 'red',
    padding: screenWidth * 0.005,
    paddingHorizontal: screenWidth * 0.035,
  },
  addressContainer: {
     flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'center',
  width: '100%',          
  },

  addressText: {
    color: 'black',
    textAlign: 'center',
    paddingLeft: 5,
  },

  modalContainer: {
    width: 330,
    height: 222,
    top: 257,
    left: 16,
    borderRadius: 8,
    backgroundColor: '#FFFFFF',
    position: 'absolute',
  },
  DissmissBotton: {
    position: 'absolute',
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
    right: 22,
    top: 24,
  },
  optionPosition: {
    top: 70,
    marginHorizontal: '10%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalTitle: {
    top: 36,
    position: 'absolute',
    width: 285,
    height: 38,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalText: {
    color: '#1C1C1C',
    textAlign: 'center',
  },
  buttonRow: {
    width: '100%',
    marginHorizontal: '5%',
    marginVertical: '2%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 32,
  },
  buttonHalf: {
    flexDirection: 'row',
    width: '48%',
  },
  deleteModal: {
    width: '80%',
    padding: 20,
    backgroundColor: 'white',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ccc',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
});
