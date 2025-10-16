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
import { FarmerBooking, Warehouse } from '../../types/entities';
import NavBar from '../../components/NavBar';
import VideoStreamModal from '../../components/OwnerDahboard/LiveStreamModal';
import { useTranslation } from 'react-i18next';
import RNHTMLtoPDF from 'react-native-html-to-pdf';
import RNFS from 'react-native-fs';
import Share from 'react-native-share';
import Toast from 'react-native-toast-message';
import moment from 'moment';
import MobileLogo from '../../assets/MobileLogo';


const height = Dimensions.get('window').height;

const OwnerDashboard = () => {
  const {t} = useTranslation();
  const navigation = useNavigation<NavigationProp<Record<string, object>>>();
  const [warehouseNumber, setWarehouseNumber] = useState('');
  const [menu, setMenu] = useState<boolean>(false);
  const [notification, setNotification] = useState<boolean>(false);
  const [warehouses, setWarehouses] = useState<Warehouse[]>([]);
  const [bookings, setBookings] = useState<FarmerBooking[] | []>([]);
  const [Expiredbookings, setExpiredBookings] = useState<FarmerBooking[] | []>([]);
  const [Futurebookings, setFutureBookings] = useState<FarmerBooking[] | []>([]);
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
  
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false); 
      }
    };
  
    getData();
  }, [range]);
  
  

  const totalBankAccounts = warehouses.reduce(
    (total, warehouse: any) => total + (warehouse.bank_accounts?.length || 0),
    0
  );

  const generatePDF = async () => {
    try {
      const htmlContent = `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <title>Warehouse Owner Dashboard Report</title>
          <style>
            body { font-family: Arial, sans-serif; margin: 20px; }
            .header { text-align: center; margin-bottom: 30px; }
            .section { margin-bottom: 20px; }
            .section-title { font-size: 18px; font-weight: bold; margin-bottom: 10px; color: #0C447D; }
            table { width: 100%; border-collapse: collapse; margin-bottom: 20px; }
            th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
            th { background-color: #f2f2f2; font-weight: bold; }
            .summary { background-color: #f9f9f9; padding: 15px; border-radius: 5px; }
            .metric { display: inline-block; margin-right: 20px; margin-bottom: 10px; }
            .metric-label { font-weight: bold; color: #666; }
            .metric-value { font-size: 18px; color: #0C447D; }
          </style>
        </head>
        <body>
          <div class="header">
            <h1>Warehouse Owner Dashboard Report</h1>
            <p>Generated on: ${moment().format('MMMM Do YYYY, h:mm:ss a')}</p>
            <p>Time Range: ${range}</p>
          </div>

          <div class="summary">
            <div class="section-title">Overall Performance Summary</div>
            <div class="metric">
              <span class="metric-label">Total Warehouses:</span>
              <span class="metric-value">${warehouses.length}</span>
            </div>
            <div class="metric">
              <span class="metric-label">Total Bookings:</span>
              <span class="metric-value">${bookings.length}</span>
            </div>
            <div class="metric">
              <span class="metric-label">Accepted Bookings:</span>
              <span class="metric-value">${bookings.filter(b => b.isAccepted).length}</span>
            </div>
            <div class="metric">
              <span class="metric-label">Expired Bookings:</span>
              <span class="metric-value">${Expiredbookings.length}</span>
            </div>
            <div class="metric">
              <span class="metric-label">Future Bookings:</span>
              <span class="metric-value">${Futurebookings.length}</span>
            </div>
            <div class="metric">
              <span class="metric-label">Total Bank Accounts:</span>
              <span class="metric-value">${totalBankAccounts}</span>
            </div>
          </div>

          ${warehouses.length > 0 ? `
          <div class="section">
            <div class="section-title">Warehouses</div>
            <table>
              <thead>
                <tr>
                  <th>Warehouse Name</th>
                  <th>Location</th>
                  <th>Total Capacity</th>
                  <th>Available Capacity</th>
                  <th>Bank Accounts</th>
                </tr>
              </thead>
              <tbody>
                ${warehouses.map(warehouse => `
                  <tr>
                    <td>${warehouse.warehouse_name || 'N/A'}</td>
                    <td>${warehouse.city || 'N/A'}, ${warehouse.State || 'N/A'}</td>
                    <td>${warehouse.total_capacity || 0} MT</td>
                    <td>${warehouse.remainingCapacity || 0} MT</td>
                    <td>${warehouse.bank_accounts?.length || 0}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
          ` : ''}

          ${bookings.filter(b => b.isAccepted).length > 0 ? `
          <div class="section">
            <div class="section-title">Accepted Bookings & Commodities</div>
            <table>
              <thead>
                <tr>
                  <th>Booking ID</th>
                  <th>Commodity</th>
                  <th>Weight</th>
                  <th>Status</th>
                  <th>Start Date</th>
                  <th>End Date</th>
                </tr>
              </thead>
              <tbody>
                ${bookings.filter(b => b.isAccepted).map(booking => `
                  <tr>
                    <td>${booking.bookingId || 'N/A'}</td>
                    <td>${booking.Commodity?.[0]?.name || 'N/A'}</td>
                    <td>${booking.totalWeight || 0} MT</td>
                    <td>${booking.status || 'N/A'}</td>
                    <td>${booking.fromDate ? moment(booking.fromDate).format('MMM DD, YYYY') : 'N/A'}</td>
                    <td>${booking.toDate ? moment(booking.toDate).format('MMM DD, YYYY') : 'N/A'}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
          ` : ''}

          ${Expiredbookings.length > 0 ? `
          <div class="section">
            <div class="section-title">Expired Bookings</div>
            <table>
              <thead>
                <tr>
                  <th>Booking ID</th>
                  <th>Commodity</th>
                  <th>Weight</th>
                  <th>Expired Date</th>
                </tr>
              </thead>
              <tbody>
                ${Expiredbookings.map(booking => `
                  <tr>
                    <td>${booking.bookingId || 'N/A'}</td>
                    <td>${booking.Commodity?.[0]?.name || 'N/A'}</td>
                    <td>${booking.totalWeight || 0} MT</td>
                    <td>${booking.toDate ? moment(booking.toDate).format('MMM DD, YYYY') : 'N/A'}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
          ` : ''}

          ${Futurebookings.length > 0 ? `
          <div class="section">
            <div class="section-title">Future Bookings</div>
            <table>
              <thead>
                <tr>
                  <th>Booking ID</th>
                  <th>Commodity</th>
                  <th>Weight</th>
                  <th>Start Date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                ${Futurebookings.map(booking => `
                  <tr>
                    <td>${booking.bookingId || 'N/A'}</td>
                    <td>${booking.Commodity?.[0]?.name || 'N/A'}</td>
                    <td>${booking.totalWeight || 0} MT</td>
                    <td>${booking.fromDate ? moment(booking.fromDate).format('MMM DD, YYYY') : 'N/A'}</td>
                    <td>${booking.status || 'N/A'}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
          ` : ''}
        </body>
        </html>
      `;

      const options = {
        html: htmlContent,
        fileName: `dashboard-report-${moment().format('YYYY-MM-DD-HH-mm')}`,
        directory: 'Documents',
      };

      const file = await RNHTMLtoPDF.convert(options);
      
      if (file.filePath) {
        // Share the PDF file
        await Share.open({
          url: `file://${file.filePath}`,
          type: 'application/pdf',
          title: 'Dashboard Report',
          message: 'Download your dashboard report',
        });
        
        Toast.show({
          type: 'success',
          text1: 'Success',
          text2: 'PDF generated and ready for download!',
        });
      }
    } catch (error) {
      console.error('Error generating PDF:', error);
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: 'Failed to generate PDF report',
      });
    }
  };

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
                  fontSize:15
                  // marginVertical: 4,
                },
              ]}>
               {t("overallPerformance")}
            </Text>
            <TouchableOpacity onPress={generatePDF}>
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
                navigation.navigate('WarehouseDetailsDashboard',{})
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
          <Text>{t("No Data Available")}</Text>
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
    marginTop: 20,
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
    marginVertical: 8,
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