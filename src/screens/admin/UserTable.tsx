import React, {useCallback, useEffect, useState} from 'react';
import {
  Dimensions,
  Image,
  SafeAreaView,
  ImageBackground,
  Linking,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Platform,
  ActivityIndicator,
  Alert,
} from 'react-native';
import DocumentPicker, {
  DocumentPickerResponse,
} from 'react-native-document-picker';
import {ScrollView} from 'react-native-gesture-handler';
import Toast from 'react-native-toast-message';
import Icon from 'react-native-vector-icons/MaterialIcons';
import Next from '../../assets/Next';
import Prev from '../../assets/Prev';
import Table from '../../components/Admin_Table';
import Dropdown_btn from '../../components/Dropdown_btn';
import HomeHeader from '../../components/HomeHeader';
import HomeMenu from '../../components/HomeMenu';
import HomeNotification from '../../components/HomeNotification';
import CustomModal from '../../components/LoadingModal';
import textStyles from '../../components/textStyles';
import { FileType, UploadUserData } from '../../service/fileupload';
import { useTranslation } from 'react-i18next';
import { getallusers, updateUserStatus, verifyKYC } from '../../service/api';
import { useFocusEffect, useNavigation } from '@react-navigation/native';

const height = Dimensions.get('window').height;

const User_table = ({ route }) => {
  const { t, i18n } = useTranslation();
  const navigation = useNavigation<any>();
  
  const [fileUri, setFileUri] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);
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
  const [reload, setReload] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastFetchTime, setLastFetchTime] = useState<number | null>(null);
  const [loadingMore, setLoadingMore] = useState(false);
  const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes in milliseconds
  const [file, setFile] = useState<FileType | null>(null);
  const [selectedOptionActive, setSelectedOptionActive] = useState(true);
  //const SortcontainerHeight = variant === 'accepted' ? '650%' : '850%';

  let heading = [
    'Profilephoto',
    'Name',
    'Role',
    'Aadhaar',
    'GST',
    'PAN',
    'Verify',
    'Active',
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
          text1: t('Success!'),
          text2: t('KYC verified successfully'),
        });
        getData();
      } catch (error: any) {
        Toast.show({
          type: 'error',
          text1: t('Oops!'),
          text2:
            error.response.data.error ||
            'An error occurred while verifying KYC',
        });
      }
    } else {
      console.log(option);
      console.log(userId);
    }
  };

  const openFile = async (fileUrl) => {
    console.log(fileUrl)

    try {
      // Open the file using the default browser or app
      await Linking.openURL(fileUrl);
    } catch (error) {
      console.error('Error opening file:', error);
      Toast.show({
          type: 'error',
          text1: t('User has not uploaded this data')!,
          text2: t(error),
        });
    }
  };

  const handlePress = async (url: string) => {
    console.log(url);

    try {
      const supported = await Linking.canOpenURL(url);
      if (supported) {
        await Linking.openURL(url);
      } else {
        console.log('Could not open URL');
      }
    } catch (error) {
      console.error('An error occurred while trying to open the URL:', error);
    }
  };

  const pickDocument = async (): Promise<void> => {
    try {
      // const res: DocumentPickerResponse[] = await DocumentPicker.pick({
      //   type: [DocumentPicker.types.csv, DocumentPicker.types.pdf],
      // });
      const res: DocumentPickerResponse[] = await DocumentPicker.pick({
        type: [DocumentPicker.types.allFiles], // Allow all file types
      });

      if (res.length > 0) {
        const file = res[0];
        console.log('File selected:', file);

        setFile(file);
        setFileUri(file.uri);
        setFileName(file.name);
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
    if (!file) {
      console.log('No file selected!');
      return;
    }

    console.log('Uploading file:', file);

    try {
      const res = await UploadUserData(file, t);
      console.log('Upload response:', res);

      setFileUri(null);
      setFileName(null);
    } catch (error) {
      console.error('Upload failed:', error);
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

  // console.log(JSON.stringify(reload), JSON.stringify(loading))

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
        console.log('Using cached user data');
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
      let userData: any[] = [];
      
      try {
        console.log('Calling getallusers API...');
        const response = await getallusers();
        const endTime = Date.now();
        console.log(`User data fetched in ${endTime - startTime}ms`);
        
        // Full response logging for debugging
        console.log('FULL USER API RESPONSE:', JSON.stringify(response, null, 2));
        
        // Log API response structure
        console.log('User API Response structure:', JSON.stringify({
          isArray: Array.isArray(response),
          hasData: response && response.data ? true : false,
          hasMeta: response && response.meta ? true : false,
          responseType: typeof response,
          dataLength: Array.isArray(response) ? response.length : 
                      (response && response.data ? response.data.length : 0)
        }, null, 2));
        
        // Handle both old and new API response formats
        if (Array.isArray(response)) {
          // Old format (direct array)
          userData = response;
        } else if (response && response.data) {
          // New format with pagination
          userData = response.data;
          // Set pagination metadata if available
          if (response.meta) {
            console.log('Pagination metadata:', JSON.stringify(response.meta, null, 2));
          }
        } else {
          console.error('Unexpected response format:', response);
          setError('Unexpected API response format');
        }
        
        // Check if we have actual data
        if (!userData || userData.length === 0) {
          console.log('No user data available after format handling');
          setError('No user data available');
          setInitialLoading(false);
          setLoadingMore(false);
          return;
        }
        
        // Log a sample user for debugging
        if (userData.length > 0) {
          console.log('Sample user:', JSON.stringify({
            _id: userData[0]._id,
            firstName: userData[0].firstName,
            role: userData[0].role,
            isActive: userData[0].isActive,
            isKycDone: userData[0].isKycDone,
            hasKyc: !!userData[0].kyc
          }, null, 2));
        }

        // Filter users based on their role and KYC status
        console.log('Filtering users...');
        userData = userData.filter(item => item.role !== 'admin' && item.kyc);
        console.log(`After filtering: ${userData.length} users`);
      } catch (error) {
        console.error('Error fetching users:', error);
        setError('Failed to fetch users');
        setInitialLoading(false);
        setLoadingMore(false);
        return;
      }

        const handleActiveStatusChange = async (selectedOption: string, userId: string) => {

        const isActive = selectedOption === 'Active';
        // console.log(isActive)

        // Update the `temp` array directly
        // const updatedTemp = temp.map(item => {
        //   if (item._id === userId) {
        //     return { ...item, isActive };
        //   }
        //   return item;
        // });

        // Call the API to update user status
        try {
          await updateUserStatus(userId, selectedOption); // No need to pass token, as per your request
          await getData();
          // console.log(`User ${userId} status updated to ${selectedOption}`);
        } catch (error) {
          console.error('Error updating user status:', error);
                  setReload(false);
        setLoading(false);
        }

        // Rebuild the `tempy` array after updating the status
        // const tempy = updatedTemp.map(item => {
        //   return [
        //     <Image
        //       source={{ uri: item.profilePicture || '' }}
        //       style={{ width: 40, height: 40, borderRadius: 99, backgroundColor: '#00000033' }}
        //     />,
        //     item.firstName,
        //     item.role,
        //     <TouchableOpacity
        //       style={{ width: 40, height: 40, backgroundColor: '#D9D9D9' }}
        //       onPress={async () => await handlePress(item.kyc.aadharcard)}
        //     />,
        //     <TouchableOpacity style={{ width: 40, height: 40, backgroundColor: '#D9D9D9' }} />,
        //     <TouchableOpacity
        //       style={{ width: 40, height: 40, backgroundColor: '#D9D9D9' }}
        //       onPress={async () => await handlePress(item.kyc.pancard)}
        //     />,
        //     <Dropdown_btn
        //       onSelect={(selectedOption) => {
        //         handleSelect(selectedOption, item._id);
        //       }}
        //       options={['Verify', 'Reject']}
        //       title={item.isKycDone ? 'verified' : 'rejected'}
        //       bgcolor={item.isKycDone ? 'green' : 'rgba(255, 32, 32, 1)'}
        //     />,
        //     <Dropdown_btn
        //       onSelect={(selectedOption) => handleActiveStatusChange(selectedOption, item._id)}
        //       options={['Active', 'Inactive']}
        //       title={item.isActive ? 'Active' : 'Inactive'}
        //     />,
        //     item._id,
        //   ];
        // });

        // // Update the states to trigger a UI update
        // const max = tempy.length >= 10 ? 10 : tempy.length;
        // const condition = tempy.length >= 10;
        // setFront(condition);
        // setMax(max);
        // setMin(0);
        // setStaticData(tempy);
        // setData(tempy.slice(0, max));
        // setReload(false);

        setReload(false);
        setLoading(false);
      };

      console.log('userData', userData);

      const tempy = userData.map((item: any) => {
        console.log('item', item);
        return [
          <Image
            source={{uri: item.profilePicture || ''}}
            style={{
              width: 40,
              height: 40,
              borderRadius: 99,
              backgroundColor: '#00000033',
            }}
          />,
          item.firstName,
          item.role,
          <TouchableOpacity
            style={{width: 40, height: 40, backgroundColor: '#D9D9D9'}}
            onPress={async () => await openFile(item.kyc.aadharcard)}>
            <ImageBackground
              source={require('../../assets/images/aadhar.png')}
              style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}
            />
          </TouchableOpacity>,
          <TouchableOpacity
            style={{width: 40, height: 40, backgroundColor: '#D9D9D9'}}
            onPress={async () => await openFile(item.kyc.gst)}>
            <ImageBackground
              source={require('../../assets/images/gst.png')}
              style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}
            />
          </TouchableOpacity>,
          <TouchableOpacity
            style={{width: 40, height: 40, backgroundColor: '#D9D9D9'}}
            onPress={async () => await openFile(item.kyc.pancard)}>
            <ImageBackground
              source={require('../../assets/images/pancard.png')}
              style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}
            />
          </TouchableOpacity>,
          <Dropdown_btn
            onSelect={selectedOption => {
              handleSelect(selectedOption, item._id);
            }}
            options={[t('Verify'), t('Reject')]}
            title={item.isKycDone ? t('verified') : t('Rejected')}
            bgcolor={item.isKycDone ? 'green' : 'rgba(255, 32, 32, 1)'}
          />,
          <Dropdown_btn
            onSelect={selectedOption => {
              handleActiveStatusChange(selectedOption, item._id);

              // if (Platform.OS === 'ios') {
                setReload(false);
                setLoading(false);
              // }
            }}
            options={[t('Active'), t('Inactive')]}
            title={item.isActive ? t('Active'): t('Inactive')}
          />,
          item._id,
        ];
      });

      // Update the states for front pagination and the actual data
      const max = tempy.length >= 10 ? 10 : tempy.length;
      const condition = tempy.length >= 10;
      setFront(condition);
      setMax(max);
      setMin(0);
      setStaticData(tempy);
      setData(tempy.slice(0, max));
      setReload(false);
      setLoading(false);
      setLastFetchTime(currentTime);
    } catch (error) {
      console.error('Error fetching user data:', error);
      setError('Failed to load user data. Please try again.');
    } finally {
      console.log('getData completed. Setting loading states to false');
      setInitialLoading(false);
      setLoadingMore(false);
      setLoading(false);
      setReload(false);
      
      // Debug check after state updates
      setTimeout(() => {
        console.log('Loading states after timeout:', {
          initialLoading,
          loadingMore,
          loading,
          reload
        });
      }, 100);
    }
  };

  // Only fetch data when route.params changes (like after adding/editing a user)
  useEffect(() => {
    if (route.params) {
      // Force refresh when coming back from other screens
      getData(true);
    }
  }, [route.params]);

  // Use useFocusEffect to load data when screen comes into focus
  useFocusEffect(
    useCallback(() => {
      // Debug loading states
      console.log('Focus effect triggered. Loading states:', {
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
      console.log('Safety mechanism: Data loaded but initialLoading still true. Fixing...');
      setInitialLoading(false);
    }
    
    // Fail-safe: Never show loading for more than 30 seconds
    let loadingTimeout: any = null;
    if (initialLoading) {
      loadingTimeout = setTimeout(() => {
        console.log('Loading timeout reached. Force resetting loading state.');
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
          <TouchableOpacity style={styles.sortContainer} onPress={() => pickDocument()}>
            <Text style={[textStyles.headingH6_5, { color: 'white' }]}>{t('Upload Data')}</Text>
          </TouchableOpacity>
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
          <Text style={textStyles.headingH6_5}>{t('User KYC Details')}</Text>
        </View>
        
        {Staticdata.length === 0 && initialLoading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#0C447D" />
            <Text style={styles.loadingText}>Loading user data...</Text>
          </View>
        ) : error ? (
          <View style={styles.errorContainer}>
            <Text style={styles.errorText}>{error}</Text>
            <TouchableOpacity 
              style={styles.retryButton}
              onPress={() => getData()}>
              <Text style={styles.retryButtonText}>Try Again</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <>
            <Table
              height={height}
              heading={heading}
              data={data}
              componentIndexes={[0, 3, 4, 5, 6, 7]}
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
              bottom: 0,
              height: '110%',
              width: '100%',
              position: 'absolute',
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

export default User_table;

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
    width: '90%',
    marginTop: 10,
    marginBottom: 16,
    justifyContent: 'center',
    alignItems: 'flex-start',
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
    // width: '40%',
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
