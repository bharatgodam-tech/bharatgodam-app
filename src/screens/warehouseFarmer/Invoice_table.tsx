import React, {useEffect, useState} from 'react';
import {
  Alert,
  Dimensions,
  Modal,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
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
import CustomModal from '../../components/LoadingModal';
import textStyles from '../../components/textStyles';
import {InvoiceApi, authApi, warehouseApi} from '../../service/api';
import {Invoice, User} from '../../types/entities';
import {RootStackParamList} from '../../types/navigationTypes';
import {convertDate} from '../../utils/date';
import { useTranslation } from 'react-i18next';

type BookingsProps = NativeStackScreenProps<
  RootStackParamList,
  'InvoiceFarmer'
>;

const height = Dimensions.get('window').height;

const FarmerInvoiceScreen: React.FC<BookingsProps> = ({route, navigation}) => {
  const {variant} = route.params;
  const [menu, setMenu] = useState<boolean>(false);
  const [notification, setNotification] = useState<boolean>(false);
  const [search, setSearch] = useState('');
  const [toggleSort, setToggleSort] = useState(false);
  const [back, setBack] = useState(false);
  const [front, setFront] = useState(true);
  const [min, setMin] = useState(0);
  const [invoicesType, setInvoicesType] = useState(true)
  const [max, setMax] = useState(10);
  const [reload, setReload] = useState(true);
  const [loading, setLoading] = useState(true);
  const [downloadingInvoice, setDownloadingInvoice] = useState('');
  const [completedInvoice, setCompletedInvoice] = useState<string[]>([]);
  const { t, i18n } = useTranslation();

  const generateHTMLContent = (invoice: Invoice, user: User) => `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Invoice</title>
</head>
<body>
  <h1>Invoice #$${invoice.bookingId}</h1>
  <p>Customer: ${user.firstName || user.name!}</p>
  <p>Date: ${invoice.createdAt}</p>
</body>
</html>
`;

  const handleDownloadPDF = async (
    invoiceId: string,
    invoice: Invoice,
    user: any, // Change the type to any to avoid type errors
  ) => {
    console.log('jh: Download PDF');
    try {
      setDownloadingInvoice(invoiceId);
      const htmlContent = generateHTMLContent(invoice, user);
      const options = {
        html: htmlContent,
        fileName: `invoice_${invoice.invoice_no}`,
        directory: 'Download',
      };

      const file = await RNHTMLtoPDF.convert(options);
      completedInvoice.push(invoiceId);
      await Share.open({
        url: `file://${file.filePath}`,
        type: 'application/pdf',
      });
    } catch (error) {
      console.error('Error generating PDF:', error);
    } finally {
      setDownloadingInvoice('');
      getData(variant || 'accepted');
    }
  };

  const renderIcon = (invoiceId: string) => {
    console.log('render');

    console.log(invoiceId, downloadingInvoice);

    if (downloadingInvoice === invoiceId) {
      return <ActivityIndicator size="small" color="#000" />;
    } else if (completedInvoice.includes(invoiceId)) {
      return <Tick_green />;
    } else {
      return <Download />;
    }
  };

  let heading = [
    t('booking_id'),
    t('invoice_no'),
    t('customer_name'),
    t('Commodity'),
    t('warehouse'),
    t('withdrawal_date'),
    t('total_amount'),
    t('pending_amount'),
    t('action'),
  ];

  if (variant === 'accepted') {
    heading = [...heading, ''];
  }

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
  const handleNavigation = (typees: string) => {
    setInvoicesType(typees == 'Pending')
    console.log(typees == 'Pending')
    // console.log('============= variant', variant)

    // navigation.navigate('InvoiceFarmer', {
    //   variant: variant === 'accepted' ? 'requests' : 'accepted',
    // });
  };

  const getData = async (variant: string) => {
    // Make sure variant is not undefined
    const safeVariant = variant || 'accepted';
    try {
      setLoading(true);
      console.log('[InvoiceTable] Starting getData with variant:', variant);
      console.log('[InvoiceTable] Current invoicesType value:', invoicesType);

      let temp;
      try {
        if (invoicesType) {
          console.log('[InvoiceTable] Fetching bills (pending)...');
          temp = await InvoiceApi.get_all_bills_farmer(); // Pending
          console.log('[InvoiceTable] Bills API response length:', temp?.length);
        } else {
          console.log('[InvoiceTable] Fetching invoices (paid)...');
          temp = await InvoiceApi.get_all_invoice_farmer(); // Paid
          console.log('[InvoiceTable] Invoices API response length:', temp?.length);
        }
        
        // Debug output for the first item
        if (temp && temp.length > 0) {
          console.log('[InvoiceTable] First item structure:', Object.keys(temp[0]));
          console.log('[InvoiceTable] First item bookingId structure:', temp[0].bookingId ? Object.keys(temp[0].bookingId) : 'No bookingId');
        } else {
          console.log('[InvoiceTable] No items returned from API');
        }
      } catch (error: any) {
        console.error('[InvoiceTable] Error fetching data:', error);
        if (error.response) {
          console.error('[InvoiceTable] API Error:', error.response.status, error.response.data);
        }
        setLoading(false);
        return; // Exit the function if the API call fails
      }

      // Validate the response
      if (!Array.isArray(temp)) {
        console.error('[InvoiceTable] Unexpected API response format:', temp);
        temp = []; // Fallback to an empty array
      }
      
      console.log('[InvoiceTable] Processing', temp.length, 'items for table data');
      let dataSource = [];

      if (variant === 'accepted') {
        for (const item of temp) {
          let user;
          try {
            user = await authApi.getUser(item.User);
            if (user.role === 'manager') {
              user.firstName = user.name || '';
            }
          } catch (userError: any) {
            console.error(
              `Error fetching user: ${item.User}`,
              userError.response.data.error,
            );
            user = {firstName: 'Unknown User'}; // Default value for missing user
          }
          const warehouse = await warehouseApi.getWarehouseById(
            item.bookingId.warehouse,
          );
          const data = [
            item.bookingId.bookingId,
            item.invoice_no,
            user.firstName,
            item.bookingId.Commodity[0].name,
            warehouse?.warehouse_name || '',
            convertDate(item.bookingId.toDate),
            '₹ ' + item.bookingId.total_price,
            '₹ ' + "0",
            <TouchableOpacity onPress={() => navigation.navigate('printInvoice', { invoice: item._id })}>
              <Text style={textStyles.buttonTextUnderline}>
                {t('View')}
              </Text>
            </TouchableOpacity>,
            <TouchableOpacity
              onPress={() => handleDownloadPDF(item._id, item, user)}>
              {renderIcon(item._id)}
            </TouchableOpacity>,
            item._id,
          ];

          dataSource.push(data);
        }
      } else {
        for (const item of temp) {
          let user;
          try {
            user = await authApi.getUser(item.User._id);
            if (user.role === 'manager') {
              user.firstName = user.name || '';
            }
          } catch (userError: any) {
            console.error(
              `Error fetching user: ${item.User}`,
              userError.response.data.error,
            );
            user = {firstName: 'Unknown User'}; // Default value for missing user
          }
          const warehouse = await warehouseApi.getWarehouseById(
            item.bookingId.warehouse,
          );
          const data = [
            item.bookingId.bookingId,
            item.invoice_no,
            // '',
            user.firstName,
            item.bookingId.Commodity[0].name,
            warehouse?.warehouse_name || '',
            convertDate(item.bookingId.toDate),
            '₹ ' + item.bookingId.total_price,
            invoicesType ? '₹ ' + item.bookingId?.pending_price || 0 : '-',
            <TouchableOpacity onPress={() => navigation.navigate('printBill', { "Bill": item })}>
              <Text style={textStyles.buttonTextUnderline}>
                {t('View')}
              </Text>
            </TouchableOpacity>,
            <TouchableOpacity
              onPress={() => navigation.navigate('printBill', {Bill: item})}>
              <Download />
            </TouchableOpacity>,
            item._id,
          ];
          dataSource.push(data);
        }
      }

      const max = dataSource.length >= 10 ? 10 : dataSource.length;
      const condition = dataSource.length >= 10;
      setFront(condition);
      setMax(max);
      setMin(0);
      setStaticData(dataSource);
      setData(dataSource.slice(0, max));
      setReload(false);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getData(variant || 'accepted'); // Default to 'accepted' if variant is undefined
  }, [route.params, invoicesType]);

  // Debug function to test API calls directly
  const debugAPICall = async () => {
    try {
      console.log('[DEBUG] Testing API calls directly');
      Alert.alert('Debug', 'Testing API calls directly. Check console for logs.');
      
      console.log('[DEBUG] Testing get_all_bills_farmer...');
      const bills = await InvoiceApi.get_all_bills_farmer();
      console.log('[DEBUG] Bills response:', bills?.length || 0);
      Alert.alert('Bills API', `Received ${bills?.length || 0} items`);
      
      console.log('[DEBUG] Testing get_all_invoice_farmer...');
      const invoices = await InvoiceApi.get_all_invoice_farmer();
      console.log('[DEBUG] Invoices response:', invoices?.length || 0);
      Alert.alert('Invoices API', `Received ${invoices?.length || 0} items`);
      
    } catch (error: any) {
      console.error('[DEBUG] Error during debug:', error);
      Alert.alert('Debug Error', `Error: ${error?.message || 'Unknown error'}`);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <HeaderComponent title={t("Invoices_Bills")} />
      <ScrollView
        style={styles.container}
        contentContainerStyle={{alignItems: 'center'}}>
        <View style={styles.filterContainer}>
          <View style={styles.searchContainer}>
            <Searching />
            <TextInput
              style={styles.search}
              placeholder={t("Search")}
              placeholderTextColor={'#707371'}
              onChangeText={text => setSearch(text)}
              onSubmitEditing={handleSearch}
            />
          </View>
        </View>

        <View style={styles.navigationButtonContainer}>
          <TouchableOpacity
            style={
              invoicesType ? 
              [styles.focusButton, { backgroundColor: '#FFC997' }]
              :
              styles.idleButton 
            }
            // disabled={variant === 'accepted' ? false : true}
            onPress={() => handleNavigation('Pending')}>
            <Text
              style={
                !invoicesType
                  ? [styles.buttonTextIdle]
                  : [styles.buttonText, {color: 'black'}]
              }
              >
              {t('Pending')}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            // style={
            //   variant !== 'accepted' ? styles.idleButton : [styles.focusButton, { backgroundColor: '#00A241' }]
            // }
            style={
              !invoicesType ? 
              [styles.focusButton, { backgroundColor: '#00A241' }]
              :
              styles.idleButton 
            }
            // disabled={variant !== 'accepted' ? false : true}
            onPress={() => handleNavigation('paid')}>
            <Text
              style={
                invoicesType
                  ? styles.buttonTextIdle
                  : [styles.buttonText]
              }>
              {t('paid')}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Debug button for testing APIs */}
        <TouchableOpacity
          style={styles.debugButton}
          onPress={debugAPICall}>
          <Text style={styles.debugButtonText}>
            Debug APIs
          </Text>
        </TouchableOpacity>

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

export default FarmerInvoiceScreen;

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
    width: '10%',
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
  debugButton: {
    backgroundColor: '#FF5722',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
    marginVertical: 10,
    alignSelf: 'center',
  },
  debugButtonText: {
    color: 'white',
    fontFamily: 'Poppins-SemiBold',
    fontSize: 14,
  },
});
