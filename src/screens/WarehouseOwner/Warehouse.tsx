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
  
  // Add cache state to reduce API calls
  const [lastFetchTime, setLastFetchTime] = useState<number>(0);
  const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes cache

  const getData = async (isRefresh = false, forceRefresh = false) => {
    setLoadingMore(true);
    
    // We still use the refreshing state for pull-to-refresh
    if (isRefresh) {
      setLoading(true);
    }
    
    setError(null);
    
    // Check if we can use cached data (unless force refresh is requested)
    const now = Date.now();
    if (!forceRefresh && booking && booking.length > 0 && (now - lastFetchTime < CACHE_DURATION)) {
      console.log('Using cached warehouse data');
      setLoading(false);
      setLoadingMore(false);
      return;
    }
    
    try {
      console.log('Fetching warehouse data... (start time:', new Date().toISOString(), ')');
      const startTime = performance.now();
      
      let temp = null;
      if (role === 'manager') {
        temp = await warehouseApi.getAllWarehousesForManager();
      } else {
        temp = await warehouseApi.getAllWarehousesForOwner();
      }
      
      const fetchTime = performance.now() - startTime;
      console.log(`Warehouse data received in ${fetchTime.toFixed(2)}ms:`, temp ? temp.length : 0, 'items');
      
      // Only update if we got valid data
      if (temp && Array.isArray(temp)) {
        setBooking(temp);
        setLastFetchTime(now);
      } else {
        console.error('Invalid data format received:', temp);
        setError('Received invalid data format from server');
      }
      
      // Get user profile separately - only if we don't have it yet or on force refresh
      if (!kycStatus || forceRefresh) {
        try {
          const user = await authApi.getUserProfile();
          setKycStatus(user.isKycDone);
        } catch (profileError) {
          console.error('Failed to fetch user profile:', profileError);
          // Don't block main data if profile fails
        }
      }
    } catch (error) {
      console.error('Failed to fetch warehouse data:', error);
      setError('Failed to load warehouses. Server response is slow. Please try again.');
      // Keep previous data if available
      Toast.show({
        type: 'error',
        text1: 'Failed to load warehouses',
        text2: 'Server response is slow. Please try again later.',
        visibilityTime: 4000
      });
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

  const deleteWarehouse = async (id: any) => {
    try {
      setLoading(true);
      const response = await warehouseApi.deleteWarehouse(id);
      if (response?.status === 200 && response?.data?.message) {
        Toast.show({
          type: 'success',
          text1: 'Warehouse deleted successfully',
        });
        // Refresh data after deletion (force refresh to get accurate data)
        getData(true, true);
      } else {
        Toast.show({
          type: 'error',
          text1: `${response?.data?.message}` || 'Unknown error',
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
                loading || loadingMore ? (
                  <View style={{padding: 20, alignItems: 'center'}}>
                    <ActivityIndicator color="#0C447D" size="large" />
                  </View>
                ) : error ? (
                  <View style={{padding: 20, alignItems: 'center'}}>
                    <Text style={{color: 'red', marginBottom: 16, textAlign: 'center'}}>{error}</Text>
                    <View style={{flexDirection: 'row', justifyContent: 'space-around', width: '80%'}}>
                      <TouchableOpacity 
                        style={{
                          backgroundColor: '#E0E0E0',
                          padding: 12,
                          borderRadius: 8,
                          width: '45%',
                          alignItems: 'center'
                        }}
                        onPress={() => {
                          // Try with cached version if available
                          if (booking && booking.length > 0) {
                            setError(null);
                          } else {
                            getData(true, false);
                          }
                        }}>
                        <Text style={{color: '#0C447D'}}>Use Cached</Text>
                      </TouchableOpacity>
                      <TouchableOpacity 
                        style={{
                          backgroundColor: '#0C447D',
                          padding: 12,
                          borderRadius: 8,
                          width: '45%',
                          alignItems: 'center'
                        }}
                        onPress={() => getData(true, true)}>
                        <Text style={{color: 'white'}}>Force Refresh</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                ) : null
              }
              onRefresh={() => getData(true, false)}
              refreshing={loading}
              renderItem={({item}) => (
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
                          {`${t('confirmDelete')} ${
                            selectedToDelete?.warehouse_name
                          }`}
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
                        {item.warehouse_name}
                      </Text>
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
                          {`${item.locality_area}, ${item.city}, ${item.State}`}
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
                        {item.total_capacity}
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
                        {item.filled_capacity}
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
                        {item.remainingCapacity}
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
                        onPress={() =>{
                          navigation.navigate('ViewDetails', {
                            warehouse: item as warehouse,
                          })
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
                          navigation.navigate('WarehouseDetailOwner', {
                            warehouse: item as warehouse,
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
                        navigation.navigate('WOBookWarehouse', {
                          warehouse: item as Partial<warehouse>,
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
              )}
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
    bottom: screenHeight * 0.032,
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
