import React, {useEffect, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {
  ActivityIndicator,
  BackHandler,
  FlatList,
  Image,
  Modal,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {NativeStackScreenProps} from 'react-native-screens/lib/typescript/native-stack/types';
import Dissmiss from '../../assets/Dissmiss';
import Location from '../../assets/Location';
import HeaderComponent from '../../components/Header';
import textStyles from '../../components/textStyles';
import {Manager} from '../../types/entities';
import {RootStackParamList} from '../../types/navigationTypes';
import { useFocusEffect } from '@react-navigation/native';
import {warehouseApi} from '../../service/api';

type DetailsScreenProps = NativeStackScreenProps<
  RootStackParamList,
  'ViewDetails'
>;

const ViewDetails: React.FC<DetailsScreenProps> = ({navigation, route}) => {
  const {warehouse} = route?.params;

  const {t} = useTranslation();

  // Debug logging
  useEffect(() => {
    console.log('ViewDetail - Warehouse data:', {
      name: warehouse?.warehouse_name || warehouse?.fullData?.warehouse_name,
      logo: warehouse?.logo || warehouse?.fullData?.logo,
      mainPhotoCount: (warehouse?.main_photo || warehouse?.fullData?.main_photo || []).length,
      otherPhotoCount: (warehouse?.other_photo || warehouse?.fullData?.other_photo || []).length,
      mainPhotos: warehouse?.main_photo || warehouse?.fullData?.main_photo,
      otherPhotos: warehouse?.other_photo || warehouse?.fullData?.other_photo,
      hasFullData: !!warehouse?.fullData,
    });
  }, [warehouse]);

  const [menu, setMenu] = useState<boolean>(false);
  const [notification, setNotification] = useState<boolean>(false);
  const [isVisible, setIsVisible] = useState<boolean | undefined>(false);
  const [isClickedCommodity, setIsClickedCommodity] = useState<
    boolean | undefined
  >(false);

  const [Manager, setManager] = useState<Manager>();

  const [warehouseData, setWarehouseData] = useState(warehouse);

  // Loading states for different sections
  const [isLogoLoading, setIsLogoLoading] = useState<boolean>(true);
  const [isBanksLoading, setIsBanksLoading] = useState<boolean>(true);
  const [isPhotosLoading, setIsPhotosLoading] = useState<boolean>(true);
  const [isCommoditiesLoading, setIsCommoditiesLoading] = useState<boolean>(true);

  const getManager = async () => {
    const warehouseId = warehouse?._id || warehouse?.fullData?._id;
    if (warehouseId) {
      try {
        const res = await warehouseApi.getWarehouseManager(warehouseId);
        setManager(res);
      } catch (error) {
        console.error(error);
      }
    }
  };

  const fetchWarehouseData = async () => {
    const id = warehouse?._id || warehouse?.fullData?._id;
    if (id) {
      try {
        const data = await warehouseApi.getWarehouseById(id);
        if (data) {
          setWarehouseData(data);
        }
      } catch (error) {
        console.error('Error fetching warehouse data:', error);
      }
    }
  };

  useEffect(() => {
    fetchWarehouseData();
    getManager();
  }, [warehouse]);

  // Simulate loading states for different sections
  useEffect(() => {
    const timer1 = setTimeout(() => setIsLogoLoading(false), 1500);
    const timer2 = setTimeout(() => setIsBanksLoading(false), 2000);
    const timer3 = setTimeout(() => setIsPhotosLoading(false), 2500);
    const timer4 = setTimeout(() => setIsCommoditiesLoading(false), 3000);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
    };
  }, []);

  const handleMenu = () => {
    setMenu(!menu);
  };
  const handleNotification = () => {
    setNotification(!notification);
  };

  useFocusEffect(
    React.useCallback(() => {
      const onBackPress = () => {
        navigation.goBack(); // Go back to the previous screen
        return true; // Indicate we've handled the back action
      };
  
      const backHandler = BackHandler.addEventListener(
        'hardwareBackPress',
        onBackPress,
      );

      // Refetch warehouse data when screen gains focus
      fetchWarehouseData();
  
      return () => backHandler.remove(); // Proper cleanup
    }, [navigation])
  );

  return (
    <SafeAreaView style={{flex: 1}}>
      <HeaderComponent title={'Warehouse details'} />
      <ScrollView scrollEnabled={!isClickedCommodity} style={{backgroundColor: '#FFFFFF'}}>
        <View style={{marginHorizontal: 16, marginBottom: 97, flex: 1}}>
          <View style={{alignItems: 'center'}}>
            <View style={{alignItems: 'center'}}>
              <View>
                <Text
                  style={[
                    textStyles.headingH6_5,
                    {color: 'black', fontWeight: '900'},
                  ]}>
                  {`${warehouseData?.warehouse_name || warehouseData?.fullData?.warehouse_name}`}
                </Text>
              </View>
              <View>
                <Text
                  style={[
                    {color: 'black', textAlign: 'center'},
                  ]}>
                  {t("Warehouse_ID")}:{warehouseData?.warehouse_id || warehouseData?.fullData?.warehouse_id}
                </Text>
              </View>
              <View style={{flexDirection: 'row', alignItems: 'center'}}>
                <View style={{padding: 5}}>
                  <Location />
                </View>
                <Text
                  style={[
                    textStyles.bodyB3,
                    {color: 'black'},
                  ]}>{`${warehouseData?.locality_area || warehouseData?.fullData?.locality_area} ${warehouseData?.city || warehouseData?.fullData?.city}`}</Text>
              </View>
            </View>
          </View>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              marginTop: 24,
            }}>
            <Text style={[textStyles.headingH7, {color: 'black',padding:3}]}>
              {t('Warehouse manager')}
            </Text>
            <Text style={[textStyles.bodyB2, {color: 'black'}]}>
              {Manager?.name || Manager?.firstName}
            </Text>
          </View>
          <View style={{gap: 24, flexDirection: 'row', marginTop: 24}}>
            <View
              style={{
                borderRadius: 8,
                gap: 8,
                paddingHorizontal: 12,
                paddingVertical: 8,
                backgroundColor: '#FFE4F2',
                alignItems: 'center',
              }}>
              <Text
                style={[textStyles.bodyTable, {color: '#1C1C1C', width: 70}]}>
                {t('Total capacity')}
              </Text>
              <Text style={[textStyles.headingH7, {color: '#1C1C1C'}]}>
                {warehouseData?.total_capacity || warehouseData?.fullData?.total_capacity} MT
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
                style={[textStyles.bodyTable, {color: '#1C1C1C', width: 65}]}>
                {t('Filled capacity')}
              </Text>
              <Text style={[textStyles.headingH7, {color: '#1C1C1C'}]}>
                {warehouseData?.filled_capacity || warehouseData?.fullData?.filled_capacity} MT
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
                style={[textStyles.bodyTable, {color: '#1C1C1C', width: 78}]}>
                {t('Remaining capacity')}
              </Text>
              <Text style={[textStyles.headingH7, {color: '#1C1C1C'}]}>
                {warehouseData?.remainingCapacity || warehouseData?.fullData?.remainingCapacity} MT
              </Text>
            </View>
          </View>
          <View style={{gap: 16, marginTop: 24}}>
            <Text style={[textStyles.headingH6_5, {color: '#1C1C1C'}]}>
              {t('warehouse Logo')}
            </Text>

            {isLogoLoading ? (
              <View style={{alignItems: 'center', padding: 20}}>
                <ActivityIndicator size="large" color="#0C447D" />
                <Text style={[textStyles.bodyB3, {color: '#707371', marginTop: 8}]}>
                  Loading logo...
                </Text>
              </View>
            ) : warehouseData?.logo || warehouseData?.fullData?.logo ? (
              <Image
                source={{uri: warehouseData.logo || warehouseData.fullData.logo}}
                style={{width: 56, height: 56, borderRadius: 4}}
                onLoad={() => console.log('Logo loaded successfully')}
                onError={(error) => console.log('Logo load error:', error.nativeEvent)}
              />
            ) : (
              <Text style={[textStyles.bodyB3, {color: '#707371'}]}>
                {t('No logo available')}
              </Text>
            )}
          </View>
          <View style={{gap: 8, marginTop: 24}}>
            <Text style={[textStyles.headingH6_5, {color: '#1C1C1C'}]}>
              {t('Banks')}
            </Text>
            {isBanksLoading ? (
              <View style={{alignItems: 'center', padding: 20}}>
                <ActivityIndicator size="large" color="#0C447D" />
                <Text style={[textStyles.bodyB3, {color: '#707371', marginTop: 8}]}>
                  Loading banks...
                </Text>
              </View>
            ) : ((warehouseData?.bank_accounts && warehouseData.bank_accounts.length > 0) || (warehouseData?.fullData?.bank_accounts && warehouseData.fullData.bank_accounts.length > 0)) ? (
              <>
                {warehouseData?.bank_accounts?.map((bankAccount: any) => {
                  return (
                    <Text style={[textStyles.bodyB3, {color: '#1C1C1C'}]}>
                      {t(bankAccount)}
                    </Text>
                  );
                }) || warehouseData?.fullData?.bank_accounts?.map((bankAccount: any) => {
                  return (
                    <Text style={[textStyles.bodyB3, {color: '#1C1C1C'}]}>
                      {t(bankAccount)}
                    </Text>
                  );
                })}
              </>
            ) : (
              <Text style={[textStyles.bodyB3, {color: '#707371'}]}>
                {t('No banks available')}
              </Text>
            )}
          </View>
          <View style={{gap: 16, marginTop: 24}}>
            <Text style={[textStyles.headingH6_5, {color: '#1C1C1C'}]}>
              {t('warehouse photos')}
            </Text>
            {isPhotosLoading ? (
              <View style={{alignItems: 'center', padding: 20}}>
                <ActivityIndicator size="large" color="#0C447D" />
                <Text style={[textStyles.bodyB3, {color: '#707371', marginTop: 8}]}>
                  Loading photos...
                </Text>
              </View>
            ) : (
              <>
                <View style={{gap: 8}}>
                  <Text style={[textStyles.headingH7, {color: '#1C1C1C'}]}>
                    {t('Main photos')}
                  </Text>
                  {warehouseData?.main_photo && warehouseData.main_photo.length > 0 ? (
                    <FlatList
                      data={warehouseData.main_photo}
                      keyExtractor={(item, index) => index.toString()}
                      numColumns={5}
                      renderItem={({item}) => (
                        <View style={{marginRight: 12}}>
                          <Image
                            source={{uri: item}}
                            style={{width: 56, height: 56, borderRadius: 4}}
                            onLoad={() => console.log('Main photo loaded:', item)}
                            onError={(error) => console.log('Main photo load error:', error.nativeEvent, 'URL:', item)}
                          />
                        </View>
                      )}
                      contentContainerStyle={{flexGrow: 1}}
                    />
                  ) : warehouseData?.fullData?.main_photo && warehouseData.fullData.main_photo.length > 0 ? (
                    <FlatList
                      data={warehouseData.fullData.main_photo}
                      keyExtractor={(item, index) => index.toString()}
                      numColumns={5}
                      renderItem={({item}) => (
                        <View style={{marginRight: 12}}>
                          <Image
                            source={{uri: item}}
                            style={{width: 56, height: 56, borderRadius: 4}}
                            onLoad={() => console.log('Main photo loaded:', item)}
                            onError={(error) => console.log('Main photo load error:', error.nativeEvent, 'URL:', item)}
                          />
                        </View>
                      )}
                      contentContainerStyle={{flexGrow: 1}}
                    />
                  ) : (
                    <Text style={[textStyles.bodyB3, {color: '#707371'}]}>
                      {t('No main photos available')}
                    </Text>
                  )}
                </View>
                <View style={{gap: 8}}>
                  <Text style={[textStyles.headingH7, {color: '#1C1C1C'}]}>
                    {t('Other photos')}
                  </Text>
                  {warehouseData?.other_photo && warehouseData.other_photo.length > 0 ? (
                    <FlatList
                      data={warehouseData.other_photo}
                      keyExtractor={(item, index) => index.toString()}
                      numColumns={5}
                      renderItem={({item}) => (
                        <View style={{marginRight: 12}}>
                          <Image
                            source={{uri: item}}
                            style={{width: 56, height: 56, borderRadius: 4}}
                            onLoad={() => console.log('Other photo loaded:', item)}
                            onError={(error) => console.log('Other photo load error:', error.nativeEvent, 'URL:', item)}
                          />
                        </View>
                      )}
                      contentContainerStyle={{justifyContent: 'space-between'}}
                    />
                  ) : warehouseData?.fullData?.other_photo && warehouseData.fullData.other_photo.length > 0 ? (
                    <FlatList
                      data={warehouseData.fullData.other_photo}
                      keyExtractor={(item, index) => index.toString()}
                      numColumns={5}
                      renderItem={({item}) => (
                        <View style={{marginRight: 12}}>
                          <Image
                            source={{uri: item}}
                            style={{width: 56, height: 56, borderRadius: 4}}
                            onLoad={() => console.log('Other photo loaded:', item)}
                            onError={(error) => console.log('Other photo load error:', error.nativeEvent, 'URL:', item)}
                          />
                        </View>
                      )}
                      contentContainerStyle={{justifyContent: 'space-between'}}
                    />
                  ) : (
                    <Text style={[textStyles.bodyB3, {color: '#707371'}]}>
                      {t('No other photos available')}
                    </Text>
                  )}
                </View>
              </>
            )}
          </View>
          <View style={{gap: 16, marginTop: 24}}>
            <Text style={[textStyles.headingH6_5, {color: '#1C1C1C'}]}>
              {t('commodity details')}
            </Text>
            {isCommoditiesLoading ? (
              <View style={{alignItems: 'center', padding: 20}}>
                <ActivityIndicator size="large" color="#0C447D" />
                <Text style={[textStyles.bodyB3, {color: '#707371', marginTop: 8}]}>
                  Loading commodities...
                </Text>
              </View>
            ) : (warehouseData?.Commodity && warehouseData.Commodity.length > 0) || (warehouseData?.fullData?.Commodity && warehouseData.fullData.Commodity.length > 0) ? (
              <>
                {warehouseData?.Commodity?.map((commodity: any) => (
                  <>
                    <View
                      style={{flexDirection: 'row', alignItems: 'flex-end', gap: 8}}>
                      <Text style={[textStyles.bodyB2, {color: '#1C1C1C'}]}>
                        {t('Commodity')} :
                      </Text>
                      <Text style={[textStyles.headingH7, {color: '#1C1C1C'}]}>
                        {commodity?.name}
                      </Text>
                    </View>
                    <View style={{ gap: 4 }}>
  {/* Table Header */}
  <View
    style={{
      borderBottomWidth: 1,
      borderColor: '#E0E1E1',
      flexDirection: 'row',
      paddingVertical: 12,
      alignItems: 'center',
    }}>
    <View
      style={{
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 8,
      }}>
      <Text
        style={[
          textStyles.headingH7,
          {
            color: '#000000',
            textAlign: 'center',
            flexWrap: 'wrap',
          },
        ]}
        numberOfLines={2}
        ellipsizeMode="tail">
        {t('Available options')}
      </Text>
    </View>
    <View
      style={{
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 8,
      }}>
      <Text
        style={[
          textStyles.headingH7,
          {
            color: '#000000',
            textAlign: 'center',
            flexWrap: 'wrap',
          },
        ]}
        numberOfLines={2}
        ellipsizeMode="tail">
        {t('Set price per day')}
      </Text>
    </View>
  </View>

  {/* Table Rows */}
  {commodity.price_perday.map((item: any) => (
    <View
      key={item._id}
      style={{
        borderBottomWidth: 1,
        borderColor: '#E0E1E1',
        flexDirection: 'row',
        paddingVertical: 12,
        alignItems: 'center',
      }}>
      <View
        style={{
          flex: 1,
          alignItems: 'center',
          justifyContent: 'center',
          paddingHorizontal: 8,
        }}>
        <Text
          style={[
            textStyles.bodyB3,
            {
              color: '#000000',
              textAlign: 'center',
              flexWrap: 'wrap',
            },
          ]}>
          {`${item.weight}KG`}
        </Text>
      </View>
      <View
        style={{
          flex: 1,
          alignItems: 'center',
          justifyContent: 'center',
          paddingHorizontal: 8,
        }}>
        <Text
          style={[
            textStyles.bodyB3,
            {
              backgroundColor: '#B6C7D8',
              borderRadius: 4,
              borderColor: '#86A2BE',
              textAlign: 'center',
              color: '#000000',
              paddingVertical: 6,
              paddingHorizontal: 12,
              overflow: 'hidden',
            },
          ]}>
          ₹{item.price}
        </Text>
      </View>
    </View>
  ))}
</View>

                  </>
                )) || warehouseData?.fullData?.Commodity?.map((commodity: any) => (
                  <>
                    <View
                      style={{flexDirection: 'row', alignItems: 'flex-end', gap: 8}}>
                      <Text style={[textStyles.bodyB2, {color: '#1C1C1C'}]}>
                        {t('Commodity')} :
                      </Text>
                      <Text style={[textStyles.headingH7, {color: '#1C1C1C'}]}>
                        {commodity?.name}
                      </Text>
                    </View>
                    <View style={{ gap: 4 }}>
  {/* Table Header */}
  <View
    style={{
      borderBottomWidth: 1,
      borderColor: '#E0E1E1',
      flexDirection: 'row',
      paddingVertical: 12,
      alignItems: 'center',
    }}>
    <View
      style={{
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 8,
      }}>
      <Text
        style={[
          textStyles.headingH7,
          {
            color: '#000000',
            textAlign: 'center',
            flexWrap: 'wrap',
          },
        ]}
        numberOfLines={2}
        ellipsizeMode="tail">
        {t('Available options')}
      </Text>
    </View>
    <View
      style={{
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 8,
      }}>
      <Text
        style={[
          textStyles.headingH7,
          {
            color: '#000000',
            textAlign: 'center',
            flexWrap: 'wrap',
          },
        ]}
        numberOfLines={2}
        ellipsizeMode="tail">
        {t('Set price per day')}
      </Text>
    </View>
  </View>

  {/* Table Rows */}
  {commodity.price_perday.map((item: any) => (
    <View
      key={item._id}
      style={{
        borderBottomWidth: 1,
        borderColor: '#E0E1E1',
        flexDirection: 'row',
        paddingVertical: 12,
        alignItems: 'center',
      }}>
      <View
        style={{
          flex: 1,
          alignItems: 'center',
          justifyContent: 'center',
          paddingHorizontal: 8,
        }}>
        <Text
          style={[
            textStyles.bodyB3,
            {
              color: '#000000',
              textAlign: 'center',
              flexWrap: 'wrap',
            },
          ]}>
          {`${item.weight}KG`}
        </Text>
      </View>
      <View
        style={{
          flex: 1,
          alignItems: 'center',
          justifyContent: 'center',
          paddingHorizontal: 8,
        }}>
        <Text
          style={[
            textStyles.bodyB3,
            {
              backgroundColor: '#B6C7D8',
              borderRadius: 4,
              borderColor: '#86A2BE',
              textAlign: 'center',
              color: '#000000',
              paddingVertical: 6,
              paddingHorizontal: 12,
              overflow: 'hidden',
            },
          ]}>
          ₹{item.price}
        </Text>
      </View>
    </View>
  ))}
</View>

                  </>
                ))}
              </>
            ) : (
              <Text style={[textStyles.bodyB3, {color: '#707371'}]}>
                {t('No commodities available')}
              </Text>
            )}
          </View>
        </View>
      </ScrollView>
      <Modal
        animationType="fade"
        transparent={true}
        visible={isVisible}
        onRequestClose={() => setIsVisible(false)}>
        <View
          style={{
            backgroundColor: '#5E5E5EB2',
            width: '100%',
            height: '100%',
          }}></View>
        <View style={styles.modalContainer}>
          <View style={styles.modalTitle}>
            <Text
              style={[
                textStyles.headingH6,
                {
                  color: '#1C1C1C',
                },
              ]}>
              Select photos
            </Text>
          </View>
          <TouchableOpacity
            onPress={() => setIsVisible(false)}
            style={styles.DissmissBotton}>
            <Dissmiss />
          </TouchableOpacity>
          <View style={styles.optionPosition}>
            <TouchableOpacity style={styles.option} onPress={() => {}}>
              <Text style={[textStyles.headingH7, {color: '#1C1C1C'}]}>
                Gallery
              </Text>
              <Text style={[textStyles.bodyB3, {color: '#707371'}]}>
                Choose an existing file
              </Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.option} onPress={() => {}}>
              <Text style={[textStyles.headingH7, {color: '#1C1C1C'}]}>
                Camera
              </Text>
              <Text style={[textStyles.bodyB3, {color: '#707371'}]}>
                Take a picture
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

export default ViewDetails;

const styles = StyleSheet.create({
  DissmissBotton: {
    // backgroundColor: 'pink',
    position: 'absolute',
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
    right: 24,
    top: 24,
  },
  modalContainer: {
    width: 312,
    height: 232,
    top: 257,
    left: 24,
    borderRadius: 8,
    backgroundColor: '#FFFFFF',
    // alignItems: 'center',
    position: 'absolute',
  },
  modalTitle: {
    position: 'absolute',
    width: 181,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
    left: 65,
    top: 24,
  },
  optionPosition: {
    top: 70,
    marginHorizontal: '10%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  option: {
    width: '100%',
    borderRadius: 8,
    height: 55,
    justifyContent: 'center',
    // backgroundColor: 'pink',
  },
  commodityScrollView: {
    backgroundColor: 'white',
    width: '100%',
    zIndex: 1,
    position: 'absolute',
    top: '105%',
    // left: '5%',
    height: 253,
    borderWidth: 0.5,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: {width: 5, height: 2},
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
});
