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
import React, { useEffect, useState } from 'react';
import HomeMenu from '../../components/HomeMenu';
import HomeNotification from '../../components/HomeNotification';
import textStyles from '../../components/textStyles';
import Dropdown from '../../assets/Dropdown';
import Next from '../../assets/Next';
import { CapacityChart } from '../../components/OwnerDahboard/ProgressChart';
import WarehousesList from '../../components/OwnerDahboard/WarehousesList';
import DashboardCommodities from '../../components/OwnerDahboard/DashboardCommodities';
import PostHarvestLoan from '../../components/OwnerDahboard/PostHarvestLoan';
import ExpiredQuantity from '../../components/OwnerDahboard/ExpiredQuantity';
import FutureBookings from '../../components/OwnerDahboard/FutureBookings';
import DepositAndWithdrawal from '../../components/OwnerDahboard/DepositAndWithdrawal';
import DetectedErrors from '../../components/OwnerDahboard/DetectedErrors';
import Menu from '../../assets/Menu';
import SvgComponent from '../../assets/Notification';
import TotalFarmerFPOTraders from '../../components/OwnerDahboard/TotalFarmerFPOTraders';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import { Booking, getliveWarehouse, warehouseApi } from '../../service/api';
import { FarmerBooking } from '../../types/entities';
import NavBar from '../../components/NavBar';
import VideoStreamModal from '../../components/OwnerDahboard/LiveStreamModal';
import { useTranslation } from 'react-i18next';
import Toast from 'react-native-toast-message';
import moment from 'moment';
import MobileLogo from '../../assets/MobileLogo';
import RNFS from 'react-native-fs';
import Share from 'react-native-share';


const height = Dimensions.get('window').height;

const OwnerDashboard = () => {
  const {t} = useTranslation();
  const navigation = useNavigation<NavigationProp<Record<string, object>>>();
  const [warehouseNumber, setWarehouseNumber] = useState('');
  const [menu, setMenu] = useState<boolean>(false);
  const [notification, setNotification] = useState<boolean>(false);
  const [warehouses, setWarehouses] = useState<any[]>([]);
  const [bookings, setBookings] = useState<FarmerBooking[] | []>([]);
  const [Expiredbookings, setExpiredBookings] = useState<FarmerBooking[] | []>([]);
  const [Futurebookings, setFutureBookings] = useState<FarmerBooking[] | []>([]);
  const [range, setRange] = useState('Last 3 months');
  const [toggleRange, setToggleRange] = useState(false);

  // Update range when language changes
  useEffect(() => {
    setRange(t('Last 3 months'));
  }, [t]);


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
  const [loading, setLoading] = useState(false);
  const fetchStreamUrl = async () => {
    try {
      setLoading(true);
      const data = await getliveWarehouse();      
      setSelectedStreamUrl(data.video_url);
      setModalVisible(true);
    } catch (error) {
      console.error('Failed to fetch stream URL:', error);
    } finally {
      setLoading(false);
    }
  };


  const handleDownloadDashboard = async () => {
    try {
      // Prepare dashboard data for CSV
      const dashboardData = [
        ['Metric', 'Value'],
        ['Total Warehouses', warehouses.length.toString()],
        ['Total Bookings', bookings.length.toString()],
        ['Expired Bookings', Expiredbookings.length.toString()],
        ['Future Bookings', Futurebookings.length.toString()],
        ['Total Bank Accounts', totalBankAccounts.toString()],
        ['Date Range', range],
        ['Generated On', new Date().toLocaleString()],
      ];

      // Create CSV content
      const csvContent = dashboardData.map(row => 
        row.map(cell => `"${String(cell).replace(/"/g, '""')}"`).join(',')
      ).join('\n');

      // Create file path
      const fileName = `dashboard_${new Date().toISOString().split('T')[0]}.csv`;
      const filePath = `${RNFS.DocumentDirectoryPath}/${fileName}`;

      // Write file
      await RNFS.writeFile(filePath, csvContent, 'utf8');

      // Share the file
      await Share.open({
        title: 'Dashboard Data',
        message: 'Download dashboard performance data as CSV',
        url: `file://${filePath}`,
        type: 'text/csv',
        filename: fileName,
      });

      Toast.show({
        type: 'success',
        text1: 'Download Successful',
        text2: 'Dashboard data has been downloaded'
      });

    } catch (error) {
      console.error('Error downloading dashboard:', error);
      Toast.show({
        type: 'error',
        text1: 'Download Failed',
        text2: 'Failed to download dashboard data'
      });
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
  
        // Fetch warehouse data
        const warehouseResponse = await warehouseApi.getAllWarehouses();
        console.log('Warehouse response:', warehouseResponse);
        
        // Extract warehouse data, handling different possible response formats
        let warehouseData: any[] = [];
        if (warehouseResponse && Array.isArray(warehouseResponse)) {
          warehouseData = warehouseResponse;
        } else {
          console.error("Unexpected warehouse response format:", warehouseResponse);
        }
        
        // Fetch booking data
        const bookingResponse = await Booking.get_all_bookings_farmer();
        
        // Extract booking data, handling different possible response formats
        let allBookings: any[] = [];
        if (bookingResponse && bookingResponse.data && Array.isArray(bookingResponse.data)) {
          allBookings = bookingResponse.data;
        } else if (Array.isArray(bookingResponse)) {
          allBookings = bookingResponse;
        } else {
          console.error("Unexpected booking response format:", bookingResponse);
        }
  
        console.log(`Found ${warehouseData.length} warehouses and ${allBookings.length} bookings`);
        
        // Apply date filters
        let filteredBookings = [...allBookings];
        let filteredWarehouses = [...warehouseData];
        
        switch (range) {
          case "Today":
            filteredBookings = allBookings.filter(booking =>
              moment(booking.createdAt).isSame(moment(), "day")
            );
            filteredWarehouses = warehouseData.filter(warehouse =>
              moment(warehouse.createdAt).isSame(moment(), "day")
            );
            break;
          case "This week":
            filteredBookings = allBookings.filter(booking =>
              moment(booking.createdAt).isSame(moment(), "week")
            );
            filteredWarehouses = warehouseData.filter(warehouse =>
              moment(warehouse.createdAt).isSame(moment(), "week")
            );
            break;
          case "This month":
            filteredBookings = allBookings.filter(booking =>
              moment(booking.createdAt).isSame(moment(), "month")
            );
            filteredWarehouses = warehouseData.filter(warehouse =>
              moment(warehouse.createdAt).isSame(moment(), "month")
            );
            break;
          case "Last 3 months":
            filteredBookings = allBookings.filter(booking =>
              moment(booking.createdAt).isAfter(moment().subtract(3, "months"))
            );
            filteredWarehouses = warehouseData.filter(warehouse =>
              moment(warehouse.createdAt).isAfter(moment().subtract(3, "months"))
            );
            break;
          case "Last 6 months":
            filteredBookings = allBookings.filter(booking =>
              moment(booking.createdAt).isAfter(moment().subtract(6, "months"))
            );
            filteredWarehouses = warehouseData.filter(warehouse =>
              moment(warehouse.createdAt).isAfter(moment().subtract(6, "months"))
            );
            break;
          case "Last 1 year":
            filteredBookings = allBookings.filter(booking =>
              moment(booking.createdAt).isAfter(moment().subtract(1, "year"))
            );
            filteredWarehouses = warehouseData.filter(warehouse =>
              moment(warehouse.createdAt).isAfter(moment().subtract(1, "year"))
            );
            break;
          default:
            // Keep all data for "All time" or other options
            break;
        }
        
        console.log(`After filtering: ${filteredWarehouses.length} warehouses and ${filteredBookings.length} bookings`);
        
        // Update state with filtered data
        setWarehouses(filteredWarehouses);
        setBookings(filteredBookings);
        setExpiredBookings(
          filteredBookings.filter(booking => booking.status === "Expired")
        );
        setFutureBookings(
          filteredBookings.filter(booking => booking.status !== "Expired")
        );
  
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false); 
      }
    };
  
    getData();
  }, [range]);
  
  

  const totalBankAccounts = Array.isArray(warehouses) ? warehouses.reduce(
    (total, warehouse: any) => {
      // Handle potentially undefined or null warehouse
      if (!warehouse) return total;
      
      // Handle potentially undefined bank_accounts property
      const accounts = warehouse.bank_accounts;
      if (!accounts) return total;
      
      // Handle case where bank_accounts might not be an array
      return total + (Array.isArray(accounts) ? accounts.length : 0);
    },
    0
  ) : 0;
  

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <TouchableOpacity onPress={handleMenu}>
          <Menu />
        </TouchableOpacity>
        <MobileLogo />
        <TouchableOpacity onPress={handleNotification}>
          <SvgComponent />
        </TouchableOpacity>
      </View>
      
        <View style={[styles.dropDownContainer, {zIndex: 8}]}>
          <Text style={[textStyles.headingH6, { color: '#1C1C1C' }]}>
            {t("dashboard")}
          </Text>
          <TouchableOpacity
            onPress={handleToggleRange}
            style={styles.dropDownButton}>
            <Text style={styles.dropDownText}>{range}</Text>
            <Dropdown />
          </TouchableOpacity>
          {toggleRange && (
            <View style={[styles.dropDownOptionsContainer, , {zIndex: 10}]}>
              {rangeOptions.map(option => renderDropdownOptions(option))}
            </View>
          )}
        </View>
        <ScrollView contentContainerStyle={styles.container}>
          <View style={{
            flexDirection: 'row',
            width: '100%',
            justifyContent: 'space-between',
          }}>
            <Text
              style={[
                textStyles.bodyBoldB3,
                {
                  color: '#1C1C1C',
                  fontSize:13.5
                  // marginVertical: 4,
                },
              ]}>
               {t("overallPerformance")}
            </Text>
            <TouchableOpacity onPress={handleDownloadDashboard}>
              <Text style={textStyles.buttonTextUnderline}>
              {t("download")}
              </Text>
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
                placeholder={t("enterWarehouseNumber")}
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
                // Find the warehouse by number
                const selectedWarehouse = warehouses.find(warehouse => 
                  warehouse.warehouse_number === warehouseNumber || 
                  warehouse.warehouse_name?.toLowerCase().includes(warehouseNumber.toLowerCase()) ||
                  warehouse._id === warehouseNumber
                );
                
                if (selectedWarehouse) {
                  navigation.navigate('WarehouseDetailsDashboard', {
                    warehouse: selectedWarehouse
                  });
                } else {
                  // Show error message if warehouse not found
                  Toast.show({
                    type: 'error',
                    text1: 'Warehouse not found',
                    text2: 'Please enter a valid warehouse number or name'
                  });
                }
              }}>
              <Next color={'#C1C4C2'} />
            </TouchableOpacity>
          </View>
          {loading ? (
          <ActivityIndicator color='#000' size='large' />
        ) : (warehouses.length > 0 || bookings.length > 0) ? (
          <>
            {warehouses.length > 0 && <WarehousesList warehouses={warehouses} onviewLive={fetchStreamUrl} />}
            {warehouses.length > 0 && <CapacityChart warehouses={warehouses} />}
            <DetectedErrors />
            {bookings.some(item => item.isAccepted) && <DashboardCommodities bookings={bookings.filter(item => item.isAccepted)} />}
            <PostHarvestLoan length={warehouses.length} pledgeLength={totalBankAccounts} />
            <TotalFarmerFPOTraders />
            {bookings.some(item => item.isAccepted && item.status === 'Expired') && <ExpiredQuantity bookings={bookings.filter(item => item.isAccepted && item.status === 'Expired')} />}
            {bookings.some(item => !item.isAccepted && item.status !== 'Expired') && <FutureBookings bookings={bookings.filter(item => !item.isAccepted && item.status !== 'Expired')} />}
          </>
        ) : (
          <Text>No Data Available</Text>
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
    shadowOffset: { width: 5, height: 2 },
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
    // width: 24,
    aspectRatio: 1,
    borderRadius: 100,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#0C447D',
  },
  searchContainer: {
    width: '80%',
    // height: '100%',
    paddingVertical: 10,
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