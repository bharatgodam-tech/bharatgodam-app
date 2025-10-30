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
      console.log('invoice==', invoice);
      setDownloadingInvoice(invoiceId);
      const htmlContent = generateHTMLContent(invoice, user);
      const options = {
        html: htmlContent,
        fileName: `invoice_${invoice.invoice_no || invoice._id}`,
        directory: 'Download',
      };

      const file = await RNHTMLtoPDF.convert(options);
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
      getData(variant);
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
    navigation.navigate('Invoices', {
      variant: variant === 'accepted' ? 'requests' : 'accepted',
    });
  };
  const getData = async (variant: string) => {
    try {
      setLoading(true);
      const invoices = await InvoiceApi.get_all_invoice_and_bill();
      const users = await Promise.all(
        invoices.map(item =>
          authApi.getUser(item.User).catch(() => ({firstName: 'Unknown User'})),
        ),
      );

      let temp1 = await Booking.get_all_bookings();
      temp1 = temp1.filter(item => item.isBookingDeposited);
      let dataSource = [];
      let pendingInvoices = invoices.filter(
        invoice => invoice.status === 'Pending',
      );
      console.log('[invoices]', JSON.stringify(pendingInvoices));
      if (variant === 'accepted') {
        for (const [index, item] of invoices.entries()) {
          const user = users[index] as User;
          // Use warehouseName from API response if available, otherwise fetch from warehouse API
          const warehouseName = item.warehouseName;
          let warehouse = null;
          if (!warehouseName && item.bookingId?.warehouse?._id) {
            warehouse = await warehouseApi.getWarehouseById(item.bookingId.warehouse._id);
          }
          const action = 'View';
          const data = [
            item.bookingId.bookingId || item.bookingId.bookingId,
            item.invoice_no,
            user.firstName,
            item.bookingId.Commodity[0].name,
            warehouseName || warehouse?.warehouse_name || '',
            convertDate(item.bookingId.updatedAt),
            '₹ ' + Number(item.bookingId.total_price).toFixed(2),
            '₹ ' + Number(item?.pending_payment || 0).toFixed(2),
            <TouchableOpacity
              onPress={() => {
                if (item.invoice_type === 'bill') {
                  navigation.navigate('printBill', {Bill: item});
                } else {
                  navigation.navigate('printInvoice', {invoice: item});
                }
              }}>
              <Text style={textStyles.buttonTextUnderline}>{t("View")}</Text>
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
        for (const booking of pendingInvoices) {
          const action = 'Action';
          // Use warehouseName from API response if available, otherwise fetch from warehouse API
          const warehouseName = booking.warehouseName;
          let warehouse = null;
          if (!warehouseName && booking.bookingId?.warehouse?._id) {
            warehouse = await warehouseApi.getWarehouseById(booking.bookingId.warehouse._id);
          }
          console.log('[booking.bookingId]', JSON.stringify(booking.bookingId));
          const username = (booking.bookingId?.user?.firstName + booking.bookingId?.user?.lastName) || 'Unknown User';
          const data = [
            booking.bookingId?.bookingId || booking._id,
            booking?.invoice_no || '',
            username,
            booking.bookingId?.Commodity[0].name,
            warehouseName || warehouse?.warehouse_name || '',
            convertDate(booking.bookingId.toDate),
            '₹ ' + Number(booking?.bookingId?.total_price).toFixed(2),
            '₹ ' + Number(booking?.pending_payment || 0).toFixed(2),
            <InvoiceDropdown
              onSelect={selectedOption => {
                handleInvoiceOptionSelect(selectedOption, booking);
              }}
            />,
            '',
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
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      getData(variant);
    }, [route.params, variant]),
  );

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
