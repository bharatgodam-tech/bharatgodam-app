import React, {useEffect, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {
  Dimensions,
  Modal,
  StyleSheet,
  Text,
  TextInput,
  SafeAreaView,
  TouchableOpacity,
  View,
} from 'react-native';
import {ScrollView} from 'react-native-gesture-handler';
import RNPrint from 'react-native-print';
import {NativeStackScreenProps} from 'react-native-screens/lib/typescript/native-stack/types';
import Next from '../../assets/Next';
import Prev from '../../assets/Prev';
import Searching from '../../assets/Searching';
import Sort from '../../assets/Sort';
import CustomText from '../../components/Customtext';
import HomeHeader from '../../components/HomeHeader';
import HomeMenu from '../../components/HomeMenu';
import HomeNotification from '../../components/HomeNotification';
import CustomModal from '../../components/LoadingModal';
import NavBar from '../../components/NavBar';
import Table from '../../components/Table';
import textStyles from '../../components/textStyles';
import {Booking} from '../../service/api';
import {RootStackParamList} from '../../types/navigationTypes';
import {FarmerBooking} from '../../types/entities';
import {convertDate} from '../../utils/date';
type BookingsProps = NativeStackScreenProps<RootStackParamList, 'Bookings'>;

const height = Dimensions.get('window').height;

const Bookings: React.FC<BookingsProps> = ({route, navigation}) => {
  const {variant} = route.params;
  const {t} = useTranslation();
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
  const SortcontainerHeight = variant === 'accepted' ? '650%' : '850%';
  const rangeOptions = [
    t('Start Date'),
    t('End Date'),
    t('commodity_type'),
    t('Customer_nameA_Z'),
    t('Customer_nameZ_A'),
    t('Totalweight_Lowhigh'),
    t('Totalweight_Highlow'),
    ...(variant !== 'accepted' ? [t('Accepted'), t('Rejected')] : []),
  ];
  let heading = [
    t('Warehouse'),
    t('customer_name'),
    t('commodity'),
    t('Start Date'),
    t('End Date'),
    t('Total weight'),
    t('Total amount'),
    t('action'),
  ];
  if (variant === 'accepted') {
    heading.pop();
    heading = ['Booking ID', ...heading];
  }

  const [Staticdata, setStaticData] = useState<(string | boolean)[][]>([]);
  const [allBookingsData, setAllBookingsData] = useState<
    (string | boolean)[][]
  >([]);
  const [data, setData] = useState<(string | boolean)[][]>([]);
  const [filteredData, setFilteredData] = useState(Staticdata);

  const updatePageData = (start, end, dataSource) => {
    setMin(start);
    setMax(end);
    setData(dataSource.slice(start, end));

    setBack(start > 0);
    setFront(end < dataSource.length);
  };

  const handleMenu = () => {
    setMenu(!menu);
  };
  const handleNotification = () => {
    setNotification(!notification);
  };
  // handle search logic here
  const handleSearch = () => {
    if (!search || search.trim() === '') {
      setFilteredData(Staticdata);
      updatePageData(0, 10, Staticdata);
      return;
    }

    const filtered = Staticdata.filter(item =>
      item.some(val =>
        String(val).toLowerCase().includes(search.toLowerCase()),
      ),
    );

    setFilteredData(filtered);
    updatePageData(0, 10, filtered);
  };

  // handle sort logic here
const handleSort = (option: string) => {
  let sortedData = [...allBookingsData];

  const customerNameIndex = variant === 'accepted' ? 2 : 1;
  const totalWeightIndex = variant === 'accepted' ? 6 : 5;
  const commodityTypeIndex = variant === 'accepted' ? 3 : 2;
  const startDateIndex = variant === 'accepted' ? 4 : 3;
  const endDateIndex = variant === 'accepted' ? 5 : 4;
  const statusIndex = variant === 'accepted' ? 6 : 7;

  if (option === 'Accepted' || option === 'Rejected') {
    sortedData = allBookingsData.filter(
      item => item[statusIndex] === option
    );

    if (sortedData.length === 0) {
      console.warn(`No ${option} bookings found.`);
    }

    setStaticData(sortedData);
    setData(sortedData.slice(min, max));
    setToggleSort(false);
    return;
  }

  const parseCustomDate = (dateStr) => {
  try {
    const parts = dateStr.split(/\s+/);
    const [day, month, year] = parts;
    
    const monthMap = {
      'jan': 0, 'feb': 1, 'mar': 2, 'apr': 3, 'may': 4, 'jun': 5,
      'jul': 6, 'aug': 7, 'sep': 8, 'oct': 9, 'nov': 10, 'dec': 11
    };
    
    const monthIndex = monthMap[month.toLowerCase()];
    if (monthIndex === undefined) {
      console.warn(`Invalid month in date: ${dateStr}`);
      return new Date(0);
    }

    const dayNum = parseInt(day, 10);
    const yearNum = parseInt(year, 10);
    if (isNaN(dayNum) || isNaN(yearNum)) {
      console.warn(`Invalid day or year in date: ${dateStr}`);
      return new Date(0);
    }

    const date = new Date(yearNum, monthIndex, dayNum);
    

    if (isNaN(date.getTime())) {
      console.warn(`Invalid date: ${dateStr}`);
      return new Date(0);
    }
    
    return date;
  } catch (error) {
    console.error(`Error parsing date ${dateStr}:`, error);
    return new Date(0);
  }
};

  switch (option) {

   case t('Start Date'):
      sortedData.sort((a, b) => {
        const dateA = parseCustomDate(String(a[startDateIndex]));
        const dateB = parseCustomDate(String(b[startDateIndex]));
        return dateA.getTime() - dateB.getTime();
      });
      break;

  case t('End Date'):
      sortedData.sort((a, b) => {
        const dateA = parseCustomDate(String(a[endDateIndex]));
        const dateB = parseCustomDate(String(b[endDateIndex]));
        return dateA.getTime() - dateB.getTime();
      });
      break;

    case t('Customer_nameA_Z'):
      sortedData.sort((a, b) =>
        String(a[customerNameIndex]).localeCompare(
          String(b[customerNameIndex])
        )
      );
      break;

    case t('Customer_nameZ_A'):
      sortedData.sort((a, b) =>
        String(b[customerNameIndex]).localeCompare(
          String(a[customerNameIndex])
        )
      );
      break;

    case t('commodity_type'):
      sortedData.sort((a, b) =>
        String(a[commodityTypeIndex]).localeCompare(
          String(b[commodityTypeIndex])
        )
      );
      break;

    case 'Total weight : Low to high':
      sortedData.sort(
        (a, b) =>
          parseFloat(String(a[totalWeightIndex]).replace(' MT', '')) -
          parseFloat(String(b[totalWeightIndex]).replace(' MT', ''))
      );
      break;

    case 'Total weight : High to low':
      sortedData.sort(
        (a, b) =>
          parseFloat(String(b[totalWeightIndex]).replace(' MT', '')) -
          parseFloat(String(a[totalWeightIndex]).replace(' MT', ''))
      );
      break;

    default:
      sortedData = [...allBookingsData];
  }

  setStaticData(sortedData);
  setData(sortedData.slice(min, max));
  setToggleSort(false);
};


  const handleToggleSort = () => {
    setToggleSort(!toggleSort);
  };
  const handleNext = () => {
    const source = Staticdata;
    if (max >= source.length) {
      // If we've reached the end of the current data, try to load the next page
      if (currentPage < totalPages) {
        const nextPage = currentPage + 1;
        getData(variant, nextPage);
        return;
      }
      return; // No more data to load
    }

    // If we have more data locally, just update the view
    const newMin = max;
    const newMax = Math.min(max + 10, source.length);
    updatePageData(newMin, newMax, source);
  };

  const handlePrev = () => {
    const source = Staticdata;
    if (min === 0) {
      // If we're at the beginning of the current data, try to load the previous page
      if (currentPage > 1) {
        const prevPage = currentPage - 1;
        getData(variant, prevPage);
        return;
      }
      return; // Already at the first page
    }

    // If we can go back in the local data, just update the view
    const newMax = min;
    const newMin = Math.max(0, min - 10);
    updatePageData(newMin, newMax, source);
  };
  const handleNavigation = () => {
    navigation.navigate('Bookings', {
      variant: variant === 'accepted' ? 'requests' : 'accepted',
    });
  };

const renderDropdownOptions = (option: string) => {
    return (
      <TouchableOpacity
        style={styles.dropDownOption}
        onPress={() => handleSort(option)}>
        <Text style={styles.dropDownText}>{option}</Text>
      </TouchableOpacity>
    );
  };
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  
  const getData = async (variant: string, page: number = 1) => {
    try {
      setLoading(true);
      const response: { data: FarmerBooking[], meta: any } = await Booking.get_all_bookings(page);
      // Add debug logging
      console.log("API Response:", JSON.stringify(response));
      
      // Check if response has the expected structure
      if (!response || !response.data) {
        console.error('Unexpected API response format:', response);
        setLoading(false);
        return;
      }
      
      let temp = response.data;
      temp = temp.filter(booking => !booking.isBookingWithdrawn);
      if (variant === 'accepted') {
        temp = temp.filter(item => item.isAccepted);
      }
      const tempy = [];
      temp.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

      for (const item of temp) {
        const fromDate = convertDate(String(item.fromDate));
        const toDate = convertDate(String(item.toDate));
        const action = item.isRejected
          ? t('Rejected')
          : item.isAccepted
          ? t('Accepted')
          : t('Action');

      let price = item.total_price ? Number(item.total_price).toFixed(2) : "0.00";
        // Get the user's name from the response structure
        const userName = item.user && typeof item.user === 'object' ? item.user.firstName : 'Unknown';
        
        const data = [
          item?.bookingId || item?._id,
          item.warehouse?.warehouse_name,
          userName,
          item.Commodity[0].name,
          fromDate,
          toDate,
          item.totalWeight + ' MT',
          '₹ ' + price,
          action,
          item._id,
        ];

        tempy.push(variant === 'accepted' ? data.slice(0, 9) : data.slice(1));
      }
      const max = tempy.length >= 10 ? 10 : tempy.length;
      const condition = tempy.length >= 10;
      setFront(condition);
      setMax(max);
      setMin(0);
      setStaticData(tempy);
      setAllBookingsData(tempy);
      setData(tempy.slice(0, max));
      setReload(false);
      
      // Store pagination metadata
      if (response.meta) {
        setCurrentPage(response.meta.currentPage || 1);
        setTotalPages(response.meta.totalPages || 1);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  
  useEffect(() => {
    getData(variant, 1); // Start with the first page
  }, [route.params]);

  const generateHTML = (headings: string[], data: string[][]): string => {
    const tableHead = `<tr>${headings
      .map(head => `<th>${head}</th>`)
      .join('')}</tr>`;
    const tableRows = data
      .map(
        row =>
          `<tr>${row
            .slice(0, -1)
            .map(
              cell =>
                `<td style="border: 1px solid #ddd; padding: 8px;">${cell}</td>`,
            )
            .join('')}</tr>`,
      )
      .join('');

    return `
          <html>
            <head>
              <style>
                table {
                  width: 100%;
                  border-collapse: collapse;
                  margin: 20px 0;
                  font-size: 18px;
                  text-align: left;
                }
                th, td {
                  border: 1px solid #ddd;
                  padding: 8px;
                }
                th {
                  background-color: #f4f4f4;
                }
              </style>
            </head>
            <body>
              <h1>Booking Data</h1>
              <table>
                ${tableHead}
                ${tableRows}
              </table>
            </body>
          </html>
        `;
  };

  const printTable = async (
    headings: string[],
    data: string[][],
  ): Promise<void> => {
    try {
      const htmlContent = generateHTML(headings, data);

      // Print the HTML content
      await RNPrint.print({
        html: htmlContent,
      });
    } catch (error) {
      console.error('Error printing table:', error);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={{alignItems: 'center', paddingBottom: 100}} // Add padding to ensure dropdown is visible
        scrollEnabled={true}
        showsVerticalScrollIndicator={true}>
        <HomeHeader
          menuCallBack={handleMenu}
          notificationCallBack={handleNotification}
        />
        <View style={{flexDirection: 'row', alignItems: 'center'}}>
          <View style={{flex: 1}} />
          <CustomText translationKey={t('MyBooking')} style={styles.heading} />
          <View style={{flex: 1, alignItems: 'flex-end'}}>
            <TouchableOpacity
              onPress={() => printTable(heading, Staticdata as string[][])}>
              <CustomText
                translationKey={t('download')}
                style={[textStyles.buttonTextUnderline, {marginRight: 24}]}
              />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.navigationButtonContainer}>
          <TouchableOpacity
            style={
              variant === 'accepted' ? styles.idleButton : styles.focusButton
            }
            disabled={variant === 'accepted' ? false : true}
            onPress={handleNavigation}>
            <Text
              style={
                variant === 'accepted'
                  ? styles.buttonTextIdle
                  : styles.buttonText
              }>
              {t('booking Requests')}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={
              variant !== 'accepted' ? styles.idleButton : styles.focusButton
            }
            disabled={variant !== 'accepted' ? false : true}
            onPress={handleNavigation}>
            <Text
              style={
                variant !== 'accepted'
                  ? styles.buttonTextIdle
                  : styles.buttonText
              }>
              {t('Accepted bookings')}
            </Text>
          </TouchableOpacity>
        </View>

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

          <TouchableOpacity style={styles.sortby} onPress={handleToggleSort}>
            <Text style={styles.sortText}>{t('SortBy')}</Text>
            <Sort />
          </TouchableOpacity>
        </View>

        {toggleSort && (
          <View style={styles.dropDownOptionsContainer}>
            <ScrollView nestedScrollEnabled={true}>
              {rangeOptions.map(option => renderDropdownOptions(option))}
            </ScrollView>
          </View>
        )}

        <CustomModal isVisible={loading} setIsVisible={setLoading} />
        <Table
          height={height}
          heading={heading}
          data={data}
          commodity={variant === 'accepted' ? 3 : 2}
          weight={variant === 'accepted' ? 6 : 5}
          action={variant === 'accepted' ? false : true}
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
            {t('Showing')} {min + 1} {t('to')} {max} {t('of')}{' '}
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
      </ScrollView>
      <Modal visible={menu} transparent={true}>
        <HomeMenu exitCallBack={handleMenu} />
      </Modal>
      <Modal visible={notification} transparent={true}>
        <HomeNotification exitCallBack={handleNotification} />
      </Modal>
      <NavBar current="Bookings" />
    </SafeAreaView>
  );
};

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
    marginTop: 4,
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
  filterContainer: {
    height: height * 0.06,
    width: '90%',
    marginVertical: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    zIndex: 10, // Ensure filter container is above other elements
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
    height: '100%',
    borderWidth: 1,
    borderRadius: 8,
    borderColor: '#707371',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    paddingRight: 6,
  },
  sortText: {
    color: '#707371',
    fontFamily: 'NotoSerif-Regular',
    fontSize: 14,
    marginRight: 5,
    paddingHorizontal: 10,
  },
  dropDownOptionsContainer: {
    top: Dimensions.get('screen').height*0.3,
    right: '3%',
    position: 'absolute',
    backgroundColor: 'white',
    width: '72%',
    maxHeight: height * 0.3,
    borderColor: '#989E9A',
    borderWidth: 1,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: {width: 5, height: 2},
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    zIndex: 20,
    alignSelf: 'flex-end',
    marginRight: 10,
    marginTop: 2,
  },
  dropDownOption: {
    height: 40,
    width: '100%',
    justifyContent: 'center',
    paddingHorizontal: 10,
  },
  dropDownText: {
    fontFamily: 'NotoSerif-Regular',
    color: 'black',
    fontSize: 14,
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

export default Bookings;