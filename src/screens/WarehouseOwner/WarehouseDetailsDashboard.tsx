import React, {useState, useEffect} from 'react';
import {
  Dimensions,
  Modal,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Dropdown from '../../assets/Dropdown';
import HeaderComponent from '../../components/Header';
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
import textStyles from '../../components/textStyles';
import {getliveWarehouse, Booking} from '../../service/api';
import {useTranslation} from 'react-i18next';
import { RouteProp, useRoute } from '@react-navigation/native';
import { FarmerBooking } from '../../types/entities';
import RNFS from 'react-native-fs';
import Share from 'react-native-share';
import Toast from 'react-native-toast-message';

type WarehouseDetailsRouteProp = RouteProp<{
  params: {
    warehouse: any;
  };
}, 'params'>;

const height = Dimensions.get('window').height;

const WarehouseDetailsDashboard = () => {
  const {t} = useTranslation();
  const route = useRoute<WarehouseDetailsRouteProp>();
  const warehouse = route.params?.warehouse;
  
  const [bookings, setBookings] = useState<FarmerBooking[]>([]);
  const [loading, setLoading] = useState(true);
  const [menu, setMenu] = useState<boolean>(false);
  const [notification, setNotification] = useState<boolean>(false);
  const [range, setRange] = useState(t('Last 3 months'));
  const [toggleRange, setToggleRange] = useState(false);
  const rangeOptions = [
    t('today'),
    t('This week'),
    t('This month'),
    t('Last 3 months'),
    t('Last 6 months'),
    t('last_year'),
  ];
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedStreamUrl, setSelectedStreamUrl] = useState(null);

  // Fetch bookings for this specific warehouse
  useEffect(() => {
    const fetchWarehouseBookings = async () => {
      if (!warehouse?._id) return;
      
      try {
        setLoading(true);
        const bookingResponse = await Booking.get_all_bookings_farmer();
        
        // Filter bookings for this specific warehouse
        let warehouseBookings: FarmerBooking[] = [];
        if (bookingResponse && bookingResponse.data && Array.isArray(bookingResponse.data)) {
          warehouseBookings = bookingResponse.data.filter((booking: any) => 
            booking.bookingId?.warehouse === warehouse._id
          );
        } else if (Array.isArray(bookingResponse)) {
          warehouseBookings = bookingResponse.filter((booking: any) => 
            booking.bookingId?.warehouse === warehouse._id
          );
        }
        
        setBookings(warehouseBookings);
      } catch (error) {
        console.error('Error fetching warehouse bookings:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchWarehouseBookings();
  }, [warehouse]);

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

  const fetchStreamUrl = async () => {
    try {
      setLoading(true);
      const data = await getliveWarehouse();
      console.log(data);

      setSelectedStreamUrl(data.video_url);
      setModalVisible(true);
    } catch (error) {
      console.error('Failed to fetch stream URL:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadWarehouseDetails = async () => {
    try {
      // Prepare warehouse details data for CSV
      const warehouseData = [
        [t('Warehouse_details'), ''],
        [t('Warehouse_name'), warehouse?.warehouse_name || 'N/A'],
        [t('Warehouse_ID'), warehouse?.warehouse_number || 'N/A'],
        [t('Location'), warehouse?.location || 'N/A'],
        [t('Total_Capacity'), warehouse?.total_capacity?.toString() || 'N/A'],
        [t('Available_Capacity'), warehouse?.available_capacity?.toString() || 'N/A'],
        [t('Banks'), warehouse?.bank_accounts?.length?.toString() || '0'],
        ['', ''],
        [t('Bookings'), ''],
        [t('Total_bookings'), bookings.length.toString()],
        [t('Accepted'), bookings.filter(b => b.isAccepted).length.toString()],
        [t('Pending'), bookings.filter(b => !b.isAccepted).length.toString()],
        [t('Expired'), bookings.filter(b => b.status === 'Expired').length.toString()],
        ['', ''],
        [t('Date'), range],
        [t('Generated_On'), new Date().toLocaleString()],
      ];

      // Create CSV content
      const csvContent = warehouseData.map(row => 
        row.map(cell => `"${String(cell).replace(/"/g, '""')}"`).join(',')
      ).join('\n');

      // Create file path
      const fileName = `warehouse_${warehouse?.warehouse_number || 'details'}_${new Date().toISOString().split('T')[0]}.csv`;
      const filePath = `${RNFS.DocumentDirectoryPath}/${fileName}`;

      // Write file
      await RNFS.writeFile(filePath, csvContent, 'utf8');

      // Share the file
      await Share.open({
        title: t('Warehouse_details'),
        message: t('Download_warehouse_details_csv'),
        url: `file://${filePath}`,
        type: 'text/csv',
        filename: fileName,
      });

      Toast.show({
        type: 'success',
        text1: t('Download_Successful'),
        text2: t('Warehouse_details_downloaded')
      });

    } catch (error) {
      console.error('Error downloading warehouse details:', error);
      Toast.show({
        type: 'error',
        text1: t('Download_Failed'),
        text2: t('Failed_download_warehouse_details')
      });
    }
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

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: '#F5F7FA' }]}>
      <View style={{backgroundColor: '#F5F7FA33'}}>

      <HeaderComponent 
      title={`${warehouse?.warehouse_name || 'Warehouse'}`} 
      />
      </View>
      <TouchableOpacity
      onPress={fetchStreamUrl}
      style={{
        backgroundColor: '#0C447D',
        alignSelf: 'center',
        paddingHorizontal: 20,
        borderRadius: 5,
        padding: 10,
        marginTop: 10,
        marginBottom: 10,
      }}>
      <Text style={{color: '#FFF', fontSize: 16, textAlign: 'center'}}>
        {t('View_Live')}
      </Text>
      </TouchableOpacity>
      <ScrollView
      style={{backgroundColor: '#F5F7FA'}}
      persistentScrollbar={true}>
      <View style={styles.dropDownContainer}>
        <TouchableOpacity
        onPress={handleToggleRange}
        style={styles.dropDownButton}>
        <Text style={styles.dropDownText}>{range}</Text>
        <Dropdown />
        </TouchableOpacity>
        <TouchableOpacity onPress={handleDownloadWarehouseDetails}>
        <Text style={textStyles.buttonTextUnderline}>{t("download")}</Text>
        </TouchableOpacity>
        {toggleRange && (
        <View style={styles.dropDownOptionsContainer}>
          {rangeOptions.map(option => renderDropdownOptions(option))}
        </View>
        )}
      </View>
      <View style={styles.container}>
        <CapacityChart warehouses={[warehouse]} />
        <DetectedErrors />
        {bookings.some(item => item.isAccepted) && <DashboardCommodities bookings={bookings.filter(item => item.isAccepted)} />}
        <PostHarvestLoan 
        length={1} 
        pledgeLength={warehouse?.bank_accounts?.length || 0} 
        />
        <TotalFarmerFPOTraders />
        {bookings.some(item => item.isAccepted && item.status === 'Expired') && <ExpiredQuantity bookings={bookings.filter(item => item.isAccepted && item.status === 'Expired')} />}
        {bookings.some(item => !item.isAccepted && item.status !== 'Expired') && <FutureBookings bookings={bookings.filter(item => !item.isAccepted && item.status !== 'Expired')} />}
        <DepositAndWithdrawal bookings={bookings} />
      </View>
      </ScrollView>
      <Modal visible={menu} transparent={true}>
      <HomeMenu exitCallBack={handleMenu} />
      </Modal>
      <Modal visible={notification} transparent={true}>
      <HomeNotification exitCallBack={handleNotification} />
      </Modal>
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

export default WarehouseDetailsDashboard;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#ffffff',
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
    marginVertical: 14,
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
    left: 0,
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
    width: '100%',
    marginVertical: '4%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: '2%',
    alignItems: 'center',
    paddingHorizontal: '5%',
  },
});
