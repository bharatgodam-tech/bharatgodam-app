import React, {useEffect, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {
  BackHandler,
  FlatList,
  Image,
  Modal,
  RefreshControl,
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
import {warehouseApi} from '../../service/api';
import {Manager, Warehouse} from '../../types/entities';
import {RootStackParamList} from '../../types/navigationTypes';
import { useFocusEffect } from '@react-navigation/native';
import { BASE_URL } from '@env';

type DetailsScreenProps = NativeStackScreenProps<
  RootStackParamList,
  'ViewDetails'
>;

const ViewDetails: React.FC<DetailsScreenProps> = ({navigation, route}) => {
  const {warehouse: warehouseParam} = route?.params;

  const {t} = useTranslation();

  const [menu, setMenu] = useState<boolean>(false);
  const [notification, setNotification] = useState<boolean>(false);
  const [isVisible, setIsVisible] = useState<boolean | undefined>(false);
  const [isClickedCommodity, setIsClickedCommodity] = useState<
    boolean | undefined
  >(false);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [warehouse, setWarehouse] = useState<Warehouse | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  const [Manager, setManager] = useState<Manager>();

  const getWarehouseDetails = async (id: string) => {
    try {
      setLoading(true);
      const res = await warehouseApi.getWarehouseById(id);
      setWarehouse((res as any)?.fullData);
    } catch (error) {
      console.error('Error fetching warehouse details:', error);
    } finally {
      setLoading(false);
    }
  };

  const getManager = async (id: string) => {
    try {
      const res = await warehouseApi.getWarehouseManager(id);
      setManager(res);
    } catch (error) {
      console.error(error);
    }
  };

  const onRefresh = async () => {
    if (warehouseParam?._id) {
      setRefreshing(true);
      await Promise.all([
        getWarehouseDetails(warehouseParam._id),
        getManager(warehouseParam._id)
      ]);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    if (warehouseParam?._id) {
      getWarehouseDetails(warehouseParam._id);
      getManager(warehouseParam._id);
    }
  }, [warehouseParam]);

  const handleMenu = () => {
    setMenu(!menu);
  };
  const handleNotification = () => {
    setNotification(!notification);
  };

  useFocusEffect(
    React.useCallback(() => {
      if (warehouseParam?._id) {
        getWarehouseDetails(warehouseParam._id);
        getManager(warehouseParam._id);
      }

      const onBackPress = () => {
        navigation.goBack();
        return true;
      };
  
      const backHandler = BackHandler.addEventListener(
        'hardwareBackPress',
        onBackPress,
      );
  
      return () => backHandler.remove();
    }, [navigation, warehouseParam])
  );

  return (
    <SafeAreaView style={{flex: 1}}>
      <HeaderComponent title={t('Warehouse details')} />
      <ScrollView 
        scrollEnabled={!isClickedCommodity}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        <View style={{marginHorizontal: 16, marginBottom: 97, flex: 1}}>
          <View style={{alignItems: 'center'}}>
            <View style={{alignItems: 'center'}}>
              <View>
                <Text
                  style={[
                    textStyles.headingH6_5,
                    {color: 'black', fontWeight: '900'},
                  ]}>
                  {`${warehouse?.warehouse_name}`}
                </Text>
              </View>
              <View>
                <Text
                  style={[
                    {color: 'black', textAlign: 'center'},
                  ]}>
                  {t("Warehouse_ID")}:{warehouse?.warehouse_id}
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
                  ]}>{`${warehouse?.locality_area} ${warehouse?.city}`}</Text>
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
                {warehouse?.total_capacity} MT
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
                {warehouse?.filled_capacity} MT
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
                {warehouse?.remainingCapacity} MT
              </Text>
            </View>
          </View>
          <View style={{gap: 16, marginTop: 24}}>
            <Text style={[textStyles.headingH6_5, {color: '#1C1C1C'}]}>
              {t('warehouse Logo')}
            </Text>

            <Image
              source={{uri: warehouse?.logo?.startsWith('http') ? warehouse.logo : `${BASE_URL}${warehouse?.logo}`}}
              style={{width: 56, height: 56, borderRadius: 4}}
            />
          </View>
          <View style={{gap: 8, marginTop: 24}}>
            <Text style={[textStyles.headingH6_5, {color: '#1C1C1C'}]}>
              {t('Banks')}
            </Text>
            {warehouse?.bank_accounts?.map((bankAccount: any) => {
              return (
                <Text style={[textStyles.bodyB3, {color: '#1C1C1C'}]}>
                  {t(bankAccount)}
                </Text>
              );
            })}
          </View>
          <View style={{gap: 16, marginTop: 24}}>
            <Text style={[textStyles.headingH6_5, {color: '#1C1C1C'}]}>
              {t('warehouse photos')}
            </Text>
            <View style={{gap: 8}}>
              <Text style={[textStyles.headingH7, {color: '#1C1C1C'}]}>
                {t('Main photos')}
              </Text>
              <FlatList
                data={warehouse?.main_photo}
                keyExtractor={(item, index) => index.toString()}
                numColumns={5}
                renderItem={({item}) => (
                  <View style={{marginRight: 12}}>
                    <Image
                      source={{uri: item?.startsWith('http') ? item : `${BASE_URL}${item}`}}
                      style={{width: 56, height: 56, borderRadius: 4}}
                    />
                  </View>
                )}
                contentContainerStyle={{flexGrow: 1}}
              />
            </View>
            <View style={{gap: 8}}>
              <Text style={[textStyles.headingH7, {color: '#1C1C1C'}]}>
                {t('Other photos')}
              </Text>
              <FlatList
                data={warehouse?.other_photo}
                keyExtractor={(item, index) => index.toString()}
                numColumns={5}
                renderItem={({item}) => (
                  <View style={{marginRight: 12}}>
                    <Image
                      source={{uri: item?.startsWith('http') ? item : `${BASE_URL}${item}`}}
                      style={{width: 56, height: 56, borderRadius: 4}}
                    />
                  </View>
                )}
                contentContainerStyle={{justifyContent: 'space-between'}}
              />
            </View>
          </View>
          <View style={{gap: 16, marginTop: 24}}>
            <Text style={[textStyles.headingH6_5, {color: '#1C1C1C'}]}>
              {t('Commodity details')}
            </Text>
            {warehouse?.Commodity?.map(commodity => (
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
  {commodity.price_perday.map(item => (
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
                {t('Gallery')}
              </Text>
              <Text style={[textStyles.bodyB3, {color: '#707371'}]}>
                {t('Choose an existing file')}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.option} onPress={() => {}}>
              <Text style={[textStyles.headingH7, {color: '#1C1C1C'}]}>
                {t('Camera')}
              </Text>
              <Text style={[textStyles.bodyB3, {color: '#707371'}]}>
                {t('Take a picture')}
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
