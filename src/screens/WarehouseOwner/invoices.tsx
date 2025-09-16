import React, {useCallback, useEffect, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {
  Dimensions,
  Modal,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  Alert,
  SafeAreaView,
} from 'react-native';
import {ScrollView} from 'react-native-gesture-handler';
import RNHTMLtoPDF from 'react-native-html-to-pdf';
import {ActivityIndicator} from 'react-native-paper';
import {NativeStackScreenProps} from 'react-native-screens/lib/typescript/native-stack/types';
import Share from 'react-native-share';
import Download from '../../assets/Download';
import Next from '../../assets/Next';
import Prev from '../../assets/Prev';
import Searching from '../../assets/Searching';
import Tick_green from '../../assets/Tick_green';
import Table from '../../components/Admin_Table';
import HeaderComponent from '../../components/Header';
import HomeMenu from '../../components/HomeMenu';
import HomeNotification from '../../components/HomeNotification';
import InvoiceDropdown from '../../components/InvoiceDropdown';
import CustomModal from '../../components/LoadingModal';
import textStyles from '../../components/textStyles';
import {Booking, InvoiceApi, authApi, warehouseApi} from '../../service/api';
import {Invoice, User} from '../../types/entities';
import {RootStackParamList} from '../../types/navigationTypes';
import {convertDate} from '../../utils/date';
import {useFocusEffect} from '@react-navigation/native';
import {downloadPDF} from '../../utils/utils';

type BookingsProps = NativeStackScreenProps<RootStackParamList, 'Invoices'>;

const height = Dimensions.get('window').height;

const InvoiceScreen: React.FC<BookingsProps> = ({route, navigation}) => {
  const {variant} = route.params;
  const [menu, setMenu] = useState<boolean>(false);
  const [notification, setNotification] = useState<boolean>(false);
  const [search, setSearch] = useState('');
  const [toggleSort, setToggleSort] = useState(false);
  const [back, setBack] = useState(false);
  const [front, setFront] = useState(true);
  const [min, setMin] = useState(0);
  const [max, setMax] = useState(10);
  const [reload, setReload] = useState(true);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [totalPages, setTotalPages] = useState<number>(1);
  const {t, i18n} = useTranslation();
  const [downloadingInvoice, setDownloadingInvoice] = useState('');
  const [completedInvoice, setCompletedInvoice] = useState<string[]>([]);

  const generateHTMLContent = (invoice: Invoice, user: User) => `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Invoice</title>
</head>
<body>
  <h1>Invoice #${invoice._id}</h1>
  <p>Customer: ${user.firstName || user.name!}</p>
  <p>Created Date: ${invoice.createdAt}</p>
  <p>From Date: ${invoice.fromDate}</p>
  <p>Updated Date: ${invoice.updatedAt}</p>
  <p>fumigation cost: ${invoice?.fumigation_cost || 0}</p>
</body>
</html>
`;

  const handleDownloadPDF = async (
    invoiceId: string,
    invoice: Invoice,
    user: User,
  ) => {
    try {
      // console.log('invoice==', invoice);
      setDownloadingInvoice(invoiceId);
      const htmlContent = generateHTMLContent(invoice.bookingId, user);
      const options = {
        html: htmlContent,
        fileName: `invoice_${invoice.invoice_no || invoice._id}`,
        directory: 'Download',
      };

      const file = await RNHTMLtoPDF.convert(options);
      console.log('[file]', JSON.stringify(file));

      await downloadPDF(file, `invoice_${invoice.invoice_no || invoice._id}`);
      setCompletedInvoice(prev => [...prev, invoiceId]);
      // await Share.open({
      //   url: `file://${file.filePath}`,
      //   type: 'application/pdf',
      // });
    } catch (error) {
      console.error('Error generating PDF:', error);
    } finally {
      setDownloadingInvoice('');
      // getData(variant);
    }
  };

  const renderIcon = (invoiceId: string) => {
    if (downloadingInvoice === invoiceId) {
      return <ActivityIndicator size="small" color="#000" />;
    } else if (completedInvoice.includes(invoiceId)) {
      return <Tick_green />;
    } else {
      return <Download />;
    }
  };
  let heading = [
    t('Booking ID'),
    t('invoice_no'),
    t('Customer name'),
    t('Commodity'),
    t('Warehouse'),
    t('withdrawal_date'),
    t('total_amount'),
    t('pending_amount'),
    t('action'),
  ];

  if (variant === 'accepted') {
    heading = [...heading, ''];
  }

  const handleInvoiceOptionSelect = async (
    selectedOption: string,
    item: any,
  ) => {
    switch (selectedOption) {
      case 'Generate Bill':
        navigation.navigate('generateInvoice', {
          bookingId: item.bookingId?._id,
          type: 'bill',
        });
        break;

      case 'Generate Invoice':
        navigation.navigate('generateInvoice', {
          bookingId: item.bookingId?._id,
        });
        break;

      case 'Download Invoice':
        try {
          const user = item.user || (await authApi.getUser(item.User));
          handleDownloadPDF(item.bookingId?._id, item, user);
        } catch (error) {
          console.error('Error fetching user data:', error);
          Alert.alert(
            'Error',
            'Unable to download the invoice. Please try again.',
          );
        }
        break;

      default:
    }
  };

  const [Staticdata, setStaticData] = useState<(string | boolean)[][]>([]);
  const [data, setData] = useState<(string | boolean)[][]>([]);
  const handleMenu = () => {
    setMenu(!menu);
  };
  const handleNotification = () => {
    setNotification(!notification);
  };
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

  // Modify handleNext to use pagination
  const handleNext = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    } else if (max + 10 > Staticdata.length) {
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
  if (min <= 0) {
    setBack(false);
    return;
  }

  const newMin = Math.max(min - 10, 0);
  const newMax = newMin + 10;

  setMin(newMin);
  setMax(newMax);
  setData(Staticdata.slice(newMin, newMax));

  setBack(newMin > 0);
  setFront(true);
};

  // const handlePrev = () => {
  //   if (max % 10 > 1) {
  //     setMax(max - (max % 10));
  //     setMin(min - 10);
  //     setData(Staticdata.slice(min - 10, max - (max % 10)));
  //     setBack(true);
  //     setFront(true);
  //     return;
  //   }
  //   if (min - 10 === 0) {
  //     setMax(max - 10);
  //     setMin(min - 10);
  //     setData(Staticdata.slice(min - 10, max - 10));
  //     setBack(false);
  //     setFront(true);
  //     return;
  //   }

  //   setMax(max - 10);
  //   setMin(min - 10);
  //   setData(Staticdata.slice(min - 10, max - 10));
  // };
  const handleNavigation = () => {
    // Reset pagination when switching tabs
    setCurrentPage(1);
    navigation.navigate('Invoices', {
      variant: variant === 'accepted' ? 'requests' : 'accepted',
    });
  };
  const getData = async (variant: string) => {
    try {
      setLoading(true);
      console.log('getData called with variant:', variant, 'currentPage:', currentPage);
      
      // When changing between tabs, make sure we start from page 1
      if (variant !== 'accepted' && currentPage > 1) {
        setCurrentPage(1);
        console.log('Resetting to page 1 for non-accepted variant');
        return; // useFocusEffect will trigger this function again with page 1
      }
      
      // Add specific params for different tabs
      const params = variant === 'accepted' ? { status: 'Accepted' } : { status: 'Pending' };
      console.log('Fetching invoices with params:', JSON.stringify(params), 'page:', currentPage);
      
      try {
        // Fetch invoices with pagination and status filter
        const invoiceResponse = await InvoiceApi.get_all_invoice_and_bill(params, currentPage, 10);
        console.log('FULL INVOICE API RESPONSE:', JSON.stringify(invoiceResponse, null, 2));
        console.log('Invoice API Response metadata:', JSON.stringify({
          totalItems: invoiceResponse.meta?.totalItems,
          totalPages: invoiceResponse.meta?.totalPages,
          currentPage: invoiceResponse.meta?.currentPage,
          dataLength: invoiceResponse.data?.length
        }, null, 2));
        
        // Print the first invoice object to understand its structure
        if (invoiceResponse.data && invoiceResponse.data.length > 0) {
          console.log('First invoice structure:', JSON.stringify(invoiceResponse.data[0], null, 2));
        } else {
          console.log('No invoice data returned from API');
          // Set empty data arrays but keep loading state false
          setStaticData([]);
          setData([]);
          setLoading(false);
          setReload(false);
          return;
        }
        
        // We're already filtering by status with API parameters, 
        // so we don't need to filter again
        const invoices = invoiceResponse.data || [];
        console.log('Invoices data length:', invoices.length);
      
        // Update pagination metadata
        setTotalPages(invoiceResponse.meta?.totalPages || 1);
        
        // Process user data
        let dataSource = [];
        
        try {
          // const users = await Promise.all(
          //   invoices.map(item =>
          //     authApi.getUser(item.User).catch(() => ({firstName: 'Unknown User'})),
          //   ),
          // );
          
          // Process bookings data
          console.log('Processing invoice data1...');
          
          if (variant === 'accepted') {
            for (const [index, item] of invoices.entries()) {
              console.log('[typeof item.bookingId?.warehouse]', typeof item.bookingId?.warehouse);
              try {
                // const user = users[index];
                const user = item.bookingId.user;
                let warehouse;
                try {
                  // Check if warehouse is an object with _id or a string ID directly
                  let warehouseId: string = '';
                  if (typeof item.bookingId?.warehouse === 'object' && item.bookingId?.warehouse?._id) {
                    warehouseId = item.bookingId.warehouse._id as string;
                    warehouse = item.bookingId.warehouse
                  } else if (typeof item.bookingId?.warehouse === 'string') {
                    console.log('Fetching warehouse with ID:', warehouseId);
                    warehouseId = item.bookingId.warehouse;
                    warehouse = await warehouseApi.getWarehouseById(warehouseId);
                  }
                  
                } catch (e) {
                  console.error('Error fetching warehouse:', e);
                  warehouse = { warehouse_name: 'Unknown' };
                }
                
                const action = 'View';
                // Extract price information safely
                let totalPrice = 0;
                let pendingPayment = 0;
                
                if (item.bookingId) {
                  // @ts-ignore - Handle API response format
                  totalPrice = Number(item.bookingId.total_price || 0);
                  
                  // @ts-ignore - Handle API response format which might have different field names
                  pendingPayment = Number(
                    item.pending_payment || 
                    item.bookingId.pending_payment || 
                    item.bookingId.pending_price || 
                    0
                  );
                }
                
                const data = [
                  item.bookingId?.bookingId || item.bookingId?._id || 'Unknown ID',
                  item.invoice_no || 'No Invoice #',
                  user?.firstName || 'Unknown User',
                  item.bookingId?.Commodity?.[0]?.name || 'Unknown Commodity',
                  warehouse?.warehouse_name || 'Unknown Warehouse',
                  convertDate(item.bookingId?.updatedAt || new Date().toString()),
                  '₹ ' + totalPrice.toFixed(2),
                  '₹ ' + pendingPayment.toFixed(2),
                  <TouchableOpacity
                    onPress={() => {
                      // @ts-ignore - The API response includes invoice_type that TypeScript doesn't know about
                      if (item.invoice_type === 'bill') {
                        navigation.navigate('printBill', {Bill: item});
                      } else {
                        // @ts-ignore - Type mismatch but the app expects a string ID
                        navigation.navigate('printInvoice', {invoice: item._id});
                      }
                    }}>
                    <Text style={textStyles.buttonTextUnderline}>{t("View")}</Text>
                  </TouchableOpacity>,
                  <TouchableOpacity
                    onPress={() => {
                      // @ts-ignore - Handle user type mismatch
                      handleDownloadPDF(item._id, item, user);
                    }}>
                    {renderIcon(item._id)}
                  </TouchableOpacity>,
                  item._id,
                ];
                dataSource.push(data);
              } catch (e) {
                console.error('Error processing invoice item:', e);
              }
            }
          } else {
            // For the requests tab
            for (const booking of invoices) {
              try {
                let warehouse;
                try {
                  // Check if warehouse is an object with _id or a string ID directly
                  let warehouseId: string = '';
                  if (typeof booking.bookingId?.warehouse === 'object' && booking.bookingId?.warehouse?._id) {
                    warehouseId = booking.bookingId.warehouse._id as string;
                    warehouse = booking.bookingId?.warehouse
                  } else if (typeof booking.bookingId?.warehouse === 'string') {
                    console.log('Fetching warehouse with ID (request tab):', warehouseId);
                    warehouseId = booking.bookingId.warehouse;
                    warehouse = await warehouseApi.getWarehouseById(warehouseId);
                  }
                    
                  // warehouse = await warehouseApi.getWarehouseById(warehouseId);
                } catch (e) {
                  console.error('Error fetching warehouse for request:', e);
                  warehouse = { warehouse_name: 'Unknown' };
                }
                
                // Extract username safely
                let username = 'Unknown User';
                if (booking.bookingId?.user) {
                  const user = booking.bookingId.user;
                  if (typeof user === 'object') {
                    // @ts-ignore - The API returns user as an object with firstName
                    username = user.firstName || 'Unknown';
                  }
                }
                
                // Extract price information safely
                let totalPrice = 0;
                let pendingPrice = 0;
                
                if (booking.bookingId) {
                  // @ts-ignore - Handle API response format
                  totalPrice = Number(booking.bookingId.total_price || 0);
                  
                  // @ts-ignore - Handle API response format which might have different field names
                  pendingPrice = Number(
                    booking.bookingId.pending_price || 
                    booking.bookingId.pending_payment || 
                    booking.pending_payment || 
                    0
                  );
                }
                const data = [
                  booking.bookingId?.bookingId || booking._id || 'Unknown ID',
                  booking?.invoice_no || '',
                  username,
                  booking.bookingId?.Commodity?.[0]?.name || 'Unknown Commodity',
                  warehouse?.warehouse_name || 'Unknown Warehouse',
                  convertDate(booking.bookingId?.toDate || new Date().toString()),
                  '₹ ' + totalPrice.toFixed(2),
                  '₹ ' + pendingPrice.toFixed(2),
                  <InvoiceDropdown
                    onSelect={selectedOption => {
                      handleInvoiceOptionSelect(selectedOption, booking);
                    }}
                  />,
                  '',
                ];
                dataSource.push(data);
              } catch (e) {
                console.error('Error processing booking item:', e);
              }
            }
          }
        } catch (e) {
          console.error('Error processing users or bookings:', e);
        }
        
        console.log('Data source created with length:', dataSource.length);
        
        const max = dataSource.length >= 10 ? 10 : dataSource.length;
        const condition = dataSource.length >= 10 || currentPage < totalPages;
        console.log('Setting max to:', max);
        console.log('Current page/total pages:', currentPage, '/', totalPages);
        
        // Update UI pagination indicators
        setFront(condition);
        setMax(max);
        setMin(0);
        
        // When we get a new page of data
        if (currentPage > 1) {
          console.log('Appending data for page > 1');
          // Append to existing data for infinite scrolling effect
          setStaticData(prev => {
            console.log('Previous data length:', prev.length, 'Adding:', dataSource.length);
            return [...prev, ...dataSource];
          });
          setData(prev => [...prev, ...dataSource]);
        } else {
          console.log('Setting new data for page 1');
          // First page - replace data
          setStaticData(dataSource);
          setData(dataSource.slice(0, max));
        }
      } catch (error) {
        console.error('Error processing invoice response:', error);
        // Handle empty state
        setStaticData([]);
        setData([]);
      }
      
      setReload(false);
    } catch (error) {
      console.error('Error fetching data:', error);
      setStaticData([]);
      setData([]);
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      // Reset to page 1 when screen is focused or variant changes
      console.log('useFocusEffect triggered - currentPage:', currentPage, 'variant:', variant);
      if (route.params?.variant !== variant) {
        console.log('Variant changed, resetting to page 1');
        setCurrentPage(1);
      }
      getData(variant);
    }, [route.params, variant, currentPage]),
  );
  
  // Handle load more function
  const handleLoadMore = () => {
    if (!loading && currentPage < totalPages) {
      setCurrentPage(prevPage => prevPage + 1);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <HeaderComponent title="Bills & Invoices" />
      <ScrollView
        style={styles.container}
        contentContainerStyle={{alignItems: 'center'}}>
        <View style={styles.filterContainer}>
          <View style={styles.searchContainer}>
            <Searching />
            <TextInput
              style={styles.search}
              placeholder={t('Search')}
              placeholderTextColor={'#707371'}
              onChangeText={text => setSearch(text)}
              onSubmitEditing={handleSearch}
            />
          </View>
        </View>

        <View style={styles.navigationButtonContainer}>
          <TouchableOpacity
            style={
              variant === 'accepted'
                ? styles.idleButton
                : [styles.focusButton, {backgroundColor: '#FFC997'}]
            }
            disabled={variant === 'accepted' ? false : true}
            onPress={handleNavigation}>
            <Text
              style={
                variant === 'accepted'
                  ? styles.buttonTextIdle
                  : [styles.buttonText]
              }>
              {t('pending')}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={
              variant !== 'accepted'
                ? styles.idleButton
                : [styles.focusButton, {backgroundColor: '#00A241'}]
            }
            disabled={variant !== 'accepted' ? false : true}
            onPress={handleNavigation}>
            <Text
              style={
                variant !== 'accepted'
                  ? styles.buttonTextIdle
                  : [styles.buttonText]
              }>
              {t('paid')}
            </Text>
          </TouchableOpacity>
        </View>

        {/* <Table
            height={height}
            heading={heading}
            data={data}
            commodity={variant === 'accepted' ? 3 : 2}
            weight={variant === 'accepted' ? 6 : 5}
            action={variant === 'accepted' ? false : true}
          /> */}
        <CustomModal isVisible={loading} setIsVisible={setLoading} />
        <Table
          height={height}
          heading={heading}
          data={data}
          commodity={3}
          weight={variant === 'accepted' ? 8 : 9}
        />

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
            {t('showing')} {min + 1} {t('to')} {max} {t('of')}{' '}
            {Staticdata.length}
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
        <Modal visible={menu} transparent={true}>
          <HomeMenu exitCallBack={handleMenu} />
        </Modal>
        <Modal visible={notification} transparent={true}>
          <HomeNotification exitCallBack={handleNotification} />
        </Modal>
      </ScrollView>
    </SafeAreaView>
  );
};

export default InvoiceScreen;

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
    marginVertical: 4,
    marginBottom: 10,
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
    width: '40%',
    height: '100%',
    borderWidth: 1,
    borderColor: '#707371',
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
});