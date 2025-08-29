import {useFocusEffect, useNavigation} from '@react-navigation/native';
import React, {useCallback, useEffect, useState} from 'react';
import {
  ActivityIndicator,
  Dimensions,
  Image,
  Modal,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import DocumentPicker, {
  DocumentPickerResponse,
} from 'react-native-document-picker';
import {ScrollView} from 'react-native-gesture-handler';
import Icon from 'react-native-vector-icons/MaterialIcons';
import Edit from '../../assets/Edit';
import Next from '../../assets/Next';
import Prev from '../../assets/Prev';
import Upload from '../../assets/Upload';
import Table from '../../components/Admin_Table';
import HomeHeader from '../../components/HomeHeader';
import HomeMenu from '../../components/HomeMenu';
import HomeNotification from '../../components/HomeNotification';
import CustomModal from '../../components/LoadingModal';
import textStyles from '../../components/textStyles';
import {getallWarehouses} from '../../service/api';
import {FileType, UploadWarehouseData} from '../../service/fileupload';
import { useTranslation } from 'react-i18next';

const height = Dimensions.get('window').height;

const Warehouse_table = ({route}) => {
  const {t} = useTranslation(); 

  const navigation = useNavigation<any>();
  //const { variant } = route.params;
  const [menu, setMenu] = useState<boolean>(false);
  const [notification, setNotification] = useState<boolean>(false);
  const [search, setSearch] = useState('');
  const [toggleSort, setToggleSort] = useState(false);
  const [back, setBack] = useState(false);
  const [front, setFront] = useState(true);
  const [min, setMin] = useState(0);
  const [max, setMax] = useState(10);
  const [reload, setReload] = useState(true);
  const [initialLoading, setInitialLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastFetchTime, setLastFetchTime] = useState<number | null>(null);
  const [Id, setId] = useState('');
  const [fileUri, setFileUri] = useState<string | null>(null);
  const [file, setFile] = useState<FileType | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  // Pagination state
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [totalPages, setTotalPages] = useState<number>(1);
  //const SortcontainerHeight = variant === 'accepted' ? '650%' : '850%';

  // Cache duration: 5 minutes
  const CACHE_DURATION = 5 * 60 * 1000;

  let heading = [
    'warehouse Logo',
    'Name',
    'Total Capacity',
    'Available Capacity',
    'Edit Details',
    'Upload Data',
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

  const handleSelect = (option: string) => {
    console.log(option);
  };

  const pdfPicker = async (id: string): Promise<void> => {
    setId(id);
    try {
      const res: DocumentPickerResponse[] = await DocumentPicker.pick({
        type: [DocumentPicker.types.allFiles],
      });

      if (res.length > 0) {
        const file = res[0];
        setFile({
          uri: file.uri,
          type: file.type || 'application/octet-stream',
          name: file.name || 'file'
        });
        setFileUri(file.uri);
        setFileName(file.name);
        console.log('PDF File Picked: ', file);
      }
    } catch (err: unknown) {
      if (DocumentPicker.isCancel(err)) {
        console.log('User canceled the picker');
      } else {
        console.error(
          'DocumentPicker Error: ',
          err instanceof Error ? err.message : err,
        );
      }
    }
  };

  const truncateFileName = (name: string | null): string => {
    if (!name) return '';
    return name.length > 10 ? `${name.substring(0, 10)}...` : name;
  };

  const removeDocument = () => {
    setFileUri(null);
    setFileName(null);
  };

  const uploadDocument = async () => {
    const res = await UploadWarehouseData(Id, file!, t);
    setFileUri(null);
    setFileName(null);
  };

  const handleNext = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
      getData(false, true);
    }
    
    // Keep the existing UI pagination for in-memory data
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
  const getData = async (forceRefresh = false, isLoadMore = false) => {
    try {
      // Skip fetching if cache is valid and we're not forcing a refresh
      const now = Date.now();
      if (
        !forceRefresh &&
        lastFetchTime &&
        now - lastFetchTime < CACHE_DURATION &&
        Staticdata.length > 0
      ) {
        console.log('Using cached warehouse data');
        return;
      }

      // Set appropriate loading state
      if (!lastFetchTime || Staticdata.length === 0) {
        setInitialLoading(true);
        setError(null);
      } else {
        setLoadingMore(true);
      }

      console.log('Fetching warehouse data from API...');
      const startTime = Date.now();
      
      try {
        console.log(`Calling getallWarehouses API with params: page=${currentPage}, limit=10`);
        const response = await getallWarehouses(currentPage, 10);
        const endTime = Date.now();
        console.log(`Warehouse data fetched in ${endTime - startTime}ms`);
        
        // Log full response for debugging
        console.log('===== WAREHOUSE API RESPONSE BEGIN =====');
        console.log('Raw response:', JSON.stringify(response, null, 2));
        console.log('===== WAREHOUSE API RESPONSE END =====');
        
        // Log API response structure and metadata
        console.log('Warehouse API Response structure:', JSON.stringify({
          isArray: Array.isArray(response),
          hasData: response && response.data ? true : false,
          hasMeta: response && response.meta ? true : false,
          dataType: response && response.data ? typeof response.data : 'undefined',
          isDataArray: response && response.data ? Array.isArray(response.data) : false,
          responseType: typeof response,
          dataLength: Array.isArray(response) ? response.length : 
                      (response && response.data ? response.data.length : 0),
          responseKeys: response ? Object.keys(response) : []
        }, null, 2));
        
        // Log metadata if available
        if (response.meta) {
          console.log('Warehouse API Response metadata:', JSON.stringify({
            totalItems: response.meta?.totalItems,
            totalPages: response.meta?.totalPages,
            currentPage: response.meta?.currentPage,
            dataLength: response.data?.length
          }, null, 2));
          
          // Update pagination state
          setTotalPages(response.meta.totalPages || 1);
          setCurrentPage(response.meta.currentPage || 1);
        }
        
        // Handle both old and new API response formats
        let warehouseData: any[] = [];
        if (Array.isArray(response)) {
          // Old format (direct array)
          warehouseData = response;
        } else if (response && response.data) {
          // New format with pagination
          warehouseData = response.data;
        } else {
          console.error('Unexpected response format:', response);
          setError('Unexpected API response format');
          setInitialLoading(false);
          setLoadingMore(false);
          return;
        }
        
        // Print a sample warehouse if available
        if (warehouseData && warehouseData.length > 0) {
          console.log('===== SAMPLE WAREHOUSE DATA =====');
          console.log('First warehouse object:', JSON.stringify(warehouseData[0], null, 2));
          console.log('Properties available:', Object.keys(warehouseData[0]));
          
          // Log specific warehouse properties that we're using
          console.log('Specific properties being used:');
          console.log('- main_photo:', warehouseData[0].main_photo);
          console.log('- warehouse_name:', warehouseData[0].warehouse_name);
          console.log('- total_capacity:', warehouseData[0].total_capacity);
          console.log('- remainingCapacity:', warehouseData[0].remainingCapacity);
          console.log('- _id:', warehouseData[0]._id);
          console.log('===== END SAMPLE DATA =====');
        } else {
          console.log('No warehouse data returned from API');
          throw new Error('No warehouse data returned');
        }

        // Update pagination metadata already handled above
        
        const tempy: any[] = [];
        for (const item of warehouseData) {
          const data = [
            <Image
              source={{uri: item.main_photo && item.main_photo[0] ? item.main_photo[0] : ''}}
              style={{
                width: 40,
                height: 40,
                borderRadius: 99,
                backgroundColor: '#00000033',
              }}
            />,
            item.warehouse_name,
            item.total_capacity,
            item.remainingCapacity,
            <TouchableOpacity
              onPress={() => {
                navigation.navigate('WarehouseDetailOwner', {
                  warehouse: item,
                });
              }}>
              <Edit />
            </TouchableOpacity>,
            <TouchableOpacity onPress={() => pdfPicker(item._id)}>
              <Upload />
            </TouchableOpacity>,
            item._id,
          ];

          tempy.push(data);
        }
        const max = tempy.length >= 10 ? 10 : tempy.length;
        const condition = tempy.length >= 10;
        setFront(condition);
        setMax(max);
        setMin(0);
        
        if (isLoadMore) {
          setStaticData(prevData => [...prevData, ...tempy] as any);
          setData(prevData => [...prevData, ...tempy.slice(0, max)] as any);
        } else {
          setStaticData(tempy as any);
          setData(tempy.slice(0, max) as any);
        }
        
        setReload(false);
        setLastFetchTime(now);
      } catch (error) {
        console.error('Error processing warehouse data:', error);
        
        // Safely log error details with type checking
        if (error instanceof Error) {
          console.log('Error details:', {
            name: error.name,
            message: error.message,
            stack: error.stack,
            // Additional axios properties if available
            isAxiosError: (error as any).isAxiosError,
            responseStatus: (error as any).response?.status,
            responseData: (error as any).response?.data
          });
        }
        
        setError('Failed to load warehouse data. Please try again.');
        throw error; // Re-throw to be caught by the outer catch
      }
    } catch (error) {
      console.error('Error fetching warehouse data:', error);
      
      // Detailed error logging
      if (error instanceof Error) {
        console.log('API Error Details:', {
          message: error.message,
          name: error.name,
          // Additional axios properties if available
          isAxiosError: (error as any).isAxiosError,
          status: (error as any).response?.status,
          statusText: (error as any).response?.statusText,
          responseURL: (error as any).response?.config?.url,
          timeout: (error as any).response?.config?.timeout,
        });
      }
      
      setError('Failed to load warehouse data. Please try again.');
    } finally {
      setInitialLoading(false);
      setLoadingMore(false);
    }
  };

  useEffect(() => {
    getData();
  }, [route.params]);

  // Refetch when screen is focused if needed
  useFocusEffect(
    useCallback(() => {
      // Debug loading states
      console.log('Warehouse Table: Focus effect triggered. Loading states:', {
        initialLoading,
        loadingMore,
        lastFetchTime,
        dataLength: Staticdata.length,
        currentPage
      });
      
      if (!lastFetchTime || Staticdata.length === 0) {
        getData();
      } else {
        setInitialLoading(false); // Ensure we're not stuck in loading state
      }
    }, [lastFetchTime, Staticdata, initialLoading, loadingMore, currentPage])
  );

  // Add pagination handling
  const handleLoadMore = () => {
    if (!loadingMore && currentPage < totalPages) {
      setCurrentPage(prevPage => prevPage + 1);
      getData(false, true);
    }
  };
  useEffect(() => {
    if (Staticdata.length > 0 && initialLoading) {
      console.log('Warehouse Table: Safety mechanism - Data loaded but initialLoading still true. Fixing...');
      setInitialLoading(false);
    }
    
    // Fail-safe: Never show loading for more than 30 seconds
    let loadingTimeout: any = null;
    if (initialLoading) {
      loadingTimeout = setTimeout(() => {
        console.log('Warehouse Table: Loading timeout reached. Force resetting loading state.');
        setInitialLoading(false);
      }, 30000);
    }
    
    return () => {
      if (loadingTimeout) clearTimeout(loadingTimeout);
    };
  }, [Staticdata, initialLoading]);

  // Add a refresh handler for manual refresh
  const handleRefresh = () => {
    getData(true);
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

        {fileUri && fileName && (
          <View style={styles.fileContainer}>
            <Icon name="insert-drive-file" size={30} color="#000" />
            <View style={styles.fileInfo}>
              <Text style={styles.fileName}>{truncateFileName(fileName)}</Text>
              {/* <Text style={styles.fileUri}>{fileUri}</Text> */}
            </View>
            <View style={{flexDirection: 'row', gap: 4}}>
              <TouchableOpacity
                onPress={removeDocument}
                style={styles.removeButton}>
                <Icon name="delete" size={24} color="#FF6347" />
              </TouchableOpacity>
              <TouchableOpacity
                onPress={uploadDocument}
                style={styles.removeButton}>
                <Icon name="upload" size={24} color="#FF6347" />
              </TouchableOpacity>
            </View>
          </View>
        )}

        <View style={styles.userKycContainer}>
          <Text style={{...textStyles.headingH6_5, color:'#000'}}>{t('Warehouses')}</Text>

          <TouchableOpacity
            style={styles.sortContainer}
            onPress={() => navigation.navigate('Addwarehouse')}
>
            <Text style={[textStyles.headingH8, {color: 'white'}]}>
              {t('Add Warehouse')}
            </Text>
          </TouchableOpacity>
        </View>

        {Staticdata.length === 0 && initialLoading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#0C447D" />
            <Text style={styles.loadingText}>Loading warehouse data...</Text>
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
              componentIndexes={[0, 4]}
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
    </SafeAreaView>
  );
};

export default Warehouse_table;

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
    width: '45%',
    // height: 40,
    paddingTop: 10,
    paddingBottom: 8,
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
    justifyContent: 'space-between',
    alignItems: 'center',

    width: '90%',
    marginTop: 10,
    marginBottom: 16,
  },
  fileContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 20,
    padding: 10,
    backgroundColor: '#f2f2f2',
    borderRadius: 8,
    width: '100%',
    justifyContent: 'space-between',
  },
  fileInfo: {
    marginLeft: 10,
    flexShrink: 1,
  },
  fileName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  fileUri: {
    fontSize: 12,
    color: '#777',
    marginTop: 4,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    minHeight: 200,
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: '#555',
    textAlign: 'center',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    minHeight: 200,
  },
  errorText: {
    marginBottom: 15,
    fontSize: 16,
    color: '#d32f2f',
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
    fontWeight: '500',
  },
  bottomLoader: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 10,
    backgroundColor: '#f5f5f5',
    borderRadius: 5,
    marginVertical: 10,
  },
  refreshButton: {
    backgroundColor: '#0C447D',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 5,
    alignSelf: 'center',
    marginBottom: 20,
  },
  refreshButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '500',
  },
  removeButton: {
    padding: 5,
    borderRadius: 5,
    backgroundColor: '#f8f8f8',
    borderWidth: 1,
    borderColor: '#ddd',
  },
});