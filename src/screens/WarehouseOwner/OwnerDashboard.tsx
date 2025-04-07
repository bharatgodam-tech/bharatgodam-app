import {NavigationProp, useNavigation} from '@react-navigation/native';
import React, {useEffect, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {
  ActivityIndicator,
  Dimensions,
  Modal,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import Dropdown from '../../assets/Dropdown';
import Menu from '../../assets/Menu';
import Next from '../../assets/Next';
import SvgComponent from '../../assets/Notification';
import HomeMenu from '../../components/HomeMenu';
import HomeNotification from '../../components/HomeNotification';
import DashboardCommodities from '../../components/OwnerDahboard/DashboardCommodities';
import DepositAndWithdrawal from '../../components/OwnerDahboard/DepositAndWithdrawal';
import DetectedErrors from '../../components/OwnerDahboard/DetectedErrors';
import ExpiredQuantity from '../../components/OwnerDahboard/ExpiredQuantity';
import FutureBookings from '../../components/OwnerDahboard/FutureBookings';
import VideoStreamModal from '../../components/OwnerDahboard/LiveStreamModal';
import PostHarvestLoan from '../../components/OwnerDahboard/PostHarvestLoan';
import {CapacityChart} from '../../components/OwnerDahboard/ProgressChart';
import TotalFarmerFPOTraders from '../../components/OwnerDahboard/TotalFarmerFPOTraders';
import WarehousesList from '../../components/OwnerDahboard/WarehousesList';
import textStyles from '../../components/textStyles';
import {Booking, getliveWarehouse, warehouseApi} from '../../service/api';
import {FarmerBooking} from '../../types/entities';


const height = Dimensions.get('window').height;

const OwnerDashboard = () => {
  const navigation = useNavigation<NavigationProp<Record<string, object>>>();
  const [warehouseNumber, setWarehouseNumber] = useState('');
  const [menu, setMenu] = useState<boolean>(false);
  const [notification, setNotification] = useState<boolean>(false);
  const [warehouses, setWarehouses] = useState([]);
  const [bookings, setBookings] = useState<FarmerBooking[] | []>([]);
  const [Expiredbookings, setExpiredBookings] = useState<FarmerBooking[] | []>(
    [],
  );
  const [Futurebookings, setFutureBookings] = useState<FarmerBooking[] | []>(
    [],
  );
  const [range, setRange] = useState('Last 3 months');
  const [toggleRange, setToggleRange] = useState(false);

  const rangeOptions = [
    'Today',
    'This week',
    'This month',
    'Last 3 months',
    'Last 6 months',
    'Last 1 year',
  ];

  const [modalVisible, setModalVisible] = useState(false);
  const [selectedStreamUrl, setSelectedStreamUrl] = useState(null);
  const [loading, setLoading] = useState(false);
  const {t} = useTranslation();
  const fetchStreamUrl = async () => {
    try {
      setLoading(true);
      const data = await getliveWarehouse();      
      const data = await getliveWarehouse();
      console.log('data==', data);

      setSelectedStreamUrl(data.video_url);
      setModalVisible(true);
    } catch (error) {
      console.error('Failed to fetch stream URL:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleMenu = () => {
    setMenu(!menu);
  };

  const handleNotification = () => {
    setNotification(!notification);
  };

  const handleToggleRange = () => {
    setToggleRange(!toggleRange);
  };

  const handleRange = (newRange: string) => {
    setRange(newRange);
    setToggleRange(!toggleRange);
  };

  const renderDropdownOptions = (option: string) => {
    return (
      <TouchableOpacity
        style={styles.dropDownOptions}
        onPress={() => handleRange(option)}>
        <Text style={styles.dropDownText}>{option}</Text>
      </TouchableOpacity>
    );
  };


  useEffect(() => {
    const getData = async () => {
      try {
        setLoading(true); // Start loading
  
        const res = await warehouseApi.getAllWarehousesForOwner();
        const allBookings = await Booking.get_all_bookings_farmer();
  
        if (!res || !allBookings) {
          console.error("Data is missing.");
          return;
        }  
        let filteredBookings = allBookings;
        let filteredWarehouses = res;
        switch (range) {
          case "Today":
            filteredBookings = allBookings.filter(booking =>
              moment(booking.createdAt).isSame(moment(), "day")
            );
            filteredWarehouses = res.filter(warehouse =>
              moment(warehouse.createdAt).isSame(moment(), "day")
            );
            break;
          case "This week":
            filteredBookings = allBookings.filter(booking =>
              moment(booking.createdAt).isSame(moment(), "week")
            );
            filteredWarehouses = res.filter(warehouse =>
              moment(warehouse.createdAt).isSame(moment(), "week")
            );
            break;
          case "This month":
            filteredBookings = allBookings.filter(booking =>
              moment(booking.createdAt).isSame(moment(), "month")
            );
            filteredWarehouses = res.filter(warehouse =>
              moment(warehouse.createdAt).isSame(moment(), "month")
            );
            break;
          case "Last 3 months":
            filteredBookings = allBookings.filter(booking =>
              moment(booking.createdAt).isAfter(moment().subtract(3, "months"))
            );
            filteredWarehouses = res.filter(warehouse =>
              moment(warehouse.createdAt).isAfter(moment().subtract(3, "months"))
            );
            break;
          case "Last 6 months":
            filteredBookings = allBookings.filter(booking =>
              moment(booking.createdAt).isAfter(moment().subtract(6, "months"))
            );
            filteredWarehouses = res.filter(warehouse =>
              moment(warehouse.createdAt).isAfter(moment().subtract(6, "months"))
            );
            break;
          case "Last 1 year":
            filteredBookings = allBookings.filter(booking =>
              moment(booking.createdAt).isAfter(moment().subtract(1, "year"))
            );
            filteredWarehouses = res.filter(warehouse =>
              moment(warehouse.createdAt).isAfter(moment().subtract(1, "year"))
            );
            break;
          default:
            filteredBookings = allBookings;
            filteredWarehouses = res;
        }
        setWarehouses(filteredWarehouses);
        setBookings(filteredBookings);
        setExpiredBookings(
          filteredBookings.filter(booking => booking.status === "Expired")
        );
        setFutureBookings(
          filteredBookings.filter(booking => booking.status !== "Expired")
        );
  
        const re1 = await Booking.get_all_bookings_farmer();
        console.log('21==', res);
        console.log('12==', re1);
        setWarehouses(res);

        const temp = await Booking.get_all_bookings_farmer();
        console.log('31==', temp);

        const expired = temp.filter(booking => booking.status === 'Expired');
        setBookings(temp);
        setExpiredBookings(expired);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false); 
      }
    };
  
    getData();
  }, [range]);
  
  
        console.log('error', error);
      }
    };
    getdata();
  }, []);

  const totalBankAccounts = warehouses.reduce(
    (total, warehouse) => total + warehouse.bank_accounts.length,
    0,
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <TouchableOpacity onPress={handleMenu}>
          <Menu />
        </TouchableOpacity>
        <TouchableOpacity onPress={handleNotification}>
          <SvgComponent />
        </TouchableOpacity>
      </View>

      <View style={styles.dropDownContainer}>
        <Text style={[textStyles.headingH6, {color: '#1C1C1C'}]}>
          {t('asfdsf')}
        </Text>
        <TouchableOpacity
          onPress={handleToggleRange}
          style={styles.dropDownButton}>
          <Text style={styles.dropDownText}>{range}</Text>
          <Dropdown />
        </TouchableOpacity>
        {toggleRange && (
          <View style={styles.dropDownOptionsContainer}>
            {rangeOptions.map(option => renderDropdownOptions(option))}
          </View>
        )}
      </View>
      <ScrollView contentContainerStyle={styles.container}>
        <View
          style={{
            flexDirection: 'row',
            width: '100%',
            justifyContent: 'space-between',
          }}>
          <Text
            style={[
              textStyles.bodyBoldB3,
              {
                color: '#1C1C1C',
                // marginVertical: 4,
              },
            ]}>
            {t('overallPerformance')}
          </Text>
          <TouchableOpacity>
            <Text style={textStyles.buttonTextUnderline}>{t('download')}</Text>
          </TouchableOpacity>
        </View>

        <View
          style={{
            flexDirection: 'row',
            width: '100%',
            justifyContent: 'space-between',
          }}>
          <View style={styles.searchContainer}>
            <TextInput
              style={styles.search}
              placeholder={t('enterWarehouseNumber')}
              placeholderTextColor={'#707371'}
              value={warehouseNumber}
              onChangeText={text => setWarehouseNumber(text)}
            />
          </View>
          <TouchableOpacity
            style={styles.navButton}
            onPress={() => {
              if (warehouseNumber === '') {
                return;
              }
              // Toast.show({
              //   type: 'info',
              //   text1: 'working on it',
              // });
              navigation.navigate('WarehouseDetailsDashboard', {});
            }}>
            <Next color={'#C1C4C2'} />
          </TouchableOpacity>
        </View>
        {bookings && bookings.length > 0 && warehouses && (
          <>
            <WarehousesList
              warehouses={warehouses}
              onviewLive={fetchStreamUrl}
            />
            <CapacityChart warehouses={warehouses} />
            <DetectedErrors />
            <DashboardCommodities
              bookings={bookings.filter(item => item.isAccepted)}
            />
            <PostHarvestLoan
              length={warehouses.length}
              pledgeLength={totalBankAccounts}
            />
            <TotalFarmerFPOTraders />
            <ExpiredQuantity
              bookings={bookings.filter(
                item => item.isAccepted && item.status === 'Expired',
              )}
            />
            <FutureBookings
              bookings={bookings.filter(
                item => !item.isAccepted && item.status !== 'Expired',
              )}
            />
            <DepositAndWithdrawal
              bookings={bookings.filter(
                item =>
                  item.isAccepted &&
                  !item.isBookingDeposited &&
                  item.status !== 'Expired',
              )}
            />
          </>
        )}
      </ScrollView>

      <Modal visible={menu} transparent={true}>
        <HomeMenu exitCallBack={handleMenu} />
      </Modal>
      <Modal visible={notification} transparent={true}>
        <HomeNotification exitCallBack={handleNotification} />
      </Modal>
      {/* <NavBar current='Dashboard' /> */}
      {selectedStreamUrl && (
        <VideoStreamModal
          visible={modalVisible}
          streamUrl={selectedStreamUrl}
          onClose={() => {
            setModalVisible(false);
            setSelectedStreamUrl(null);
          }}
        />
      )}
    </SafeAreaView>
  );
};

export default OwnerDashboard;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F5F7FA',
  },
  container: {
    width: '100%',
    paddingHorizontal: '4%',
    gap: 18,
    zIndex: -4,
  },
  dropDownContainer: {
    height: height * 0.04,
    width: '100%',
    marginTop: 14,
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    flexDirection: 'row',
    paddingHorizontal: '4%',
  },
  dropDownButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dropDownText: {
    fontFamily: 'NotoSerif-Regular',
    color: 'black',
    fontSize: 14,
    marginRight: 8,
  },
  dropDownOptionsContainer: {
    backgroundColor: 'white',
    width: '50%',
    zIndex: 20000,
    position: 'absolute',
    top: '110%',
    height: '760%',
    //left: 0,
    right: 0,
    marginRight: 10,
    paddingVertical: '5%',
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
  dropDownOptions: {
    height: '16.66%',
    width: '80%',
    justifyContent: 'center',
  },
  navButton: {
    width: 24,
    aspectRatio: 1,
    borderRadius: 100,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#0C447D',
  },
  searchContainer: {
    width: '80%',
    height: '100%',
    borderWidth: 1,
    borderColor: '#707371',
    borderRadius: 8,
    alignItems: 'center',
    // justifyContent: 'center',
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
  },
  search: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#707371',
    paddingHorizontal: 18,
    fontFamily: 'NotoSerif-Regular',
  },
  header: {
    // backgroundColor: 'yellow',
    width: '100%',
    marginVertical: '4%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: '2%',
    alignItems: 'center',
    paddingHorizontal: '5%',
  },
});
