import React, { useEffect, useState } from 'react';
import {
  Dimensions,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { NativeStackScreenProps } from 'react-native-screens/lib/typescript/native-stack/types';
import Back from '../../assets/Back';
import Next from '../../assets/Next';
import Prev from '../../assets/Prev';
import Searching from '../../assets/Searching';
import Sort from '../../assets/Sort';
import CustomText from '../../components/Customtext';
import CustomModal from '../../components/LoadingModal';
import Table from '../../components/Table';
import { Booking, GradeAndDeposit } from '../../service/api';
import { RootStackParamList } from '../../types/navigationTypes';
import { convertDate } from '../../utils/date';
import { useTranslation } from 'react-i18next';
import HeaderComponent from '../../components/Header';

type GradingDetailsProps = NativeStackScreenProps<
  RootStackParamList,
  'Grading and expiry details'
>;

const height = Dimensions.get('window').height;

// Utility to parse DD MMM YYYY format
const parseCustomDate = (dateStr: string): number => {
  if (dateStr === 'Exchange') {
    return 0; // Treat 'Exchange' as a special case (earliest or latest based on sorting)
  }
  const months: { [key: string]: number } = {
    Jan: 0,
    Feb: 1,
    Mar: 2,
    Apr: 3,
    May: 4,
    Jun: 5,
    Jul: 6,
    Aug: 7,
    Sep: 8,
    Oct: 9,
    Nov: 10,
    Dec: 11,
  };
  const [day, month, year] = dateStr.split(' ');
  return new Date(
    parseInt(year, 10),
    months[month],
    parseInt(day, 10)
  ).getTime();
};

const GradingDetails: React.FC<GradingDetailsProps> = ({ navigation }) => {
  const { t } = useTranslation();
  const [search, setSearch] = useState('');
  const [toggleSort, setToggleSort] = useState(false);
  const [sortConfig, setSortConfig] = useState<{
    key: string | null;
    direction: 'asc' | 'desc' | null;
  }>({ key: null, direction: null });
  const [back, setBack] = useState(false);
  const [front, setFront] = useState(true);
  const [min, setMin] = useState(0);
  const [max, setMax] = useState(10);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [Staticdata, setStaticData] = useState<string[][]>([]);
  const [data, setData] = useState<string[][]>([]);

  const rangeOptions = [
    t('deposit_id'),
    t('Commodity'),
    t('Deposit date'),
    t('Slot number'),
    t('Revalidation date'),
    t('Expiry date'),
    t('Foreign matters in %'),
    t('Other food grains in %'),
    t('Other Wheat in %'),
    t('Damaged grains in %'),
    t('Immature and shrivelled grains in %'),
    t('Weevilled grains in %'),
    t('Grade'),
  ];

  const heading = [
    t('deposit_id'),
    t('Commodity'),
    t('Deposit date'),
    t('Slot number'),
    t('Revalidation date'),
    t('Expiry date'),
    t('Foreign\nmatters in %'),
    t('Other food\ngrains in %'),
    t('Other\nWheat in %'),
    t('Damaged\ngrains in %'),
    t('Immature and\nshrivelled grains in %'),
    t('Weevilled\ngrains in %'),
    t('Grade'),
  ];

  // Mapping of sort options to data indices (using static keys for robustness)
  const sortKeyToIndex: { [key: string]: number } = {
    [t('deposit_id')]: 0,
    [t('Commodity')]: 1,
    [t('Deposit date')]: 2,
    [t('Slot number')]: 3,
    [t('Revalidation date')]: 4,
    [t('Expiry date')]: 5,
    [t('Foreign matters in %')]: 6,
    [t('Other food grains in %')]: 7,
    [t('Other Wheat in %')]: 8,
    [t('Damaged grains in %')]: 9,
    [t('Immature and shrivelled grains in %')]: 10,
    [t('Weevilled grains in %')]: 11,
    [t('Grade')]: 12,
  };

  // Handle search logic
  const handleSearch = (searchText: string) => {
    if (!searchText.trim()) {
      setData(Staticdata.slice(0, Math.min(Staticdata.length, 10)));
      setMin(0);
      setMax(Math.min(Staticdata.length, 10));
      setFront(Staticdata.length > 10);
      setBack(false);
      return;
    }

    const filteredData = Staticdata.filter(row =>
      row.some(cell =>
        cell && typeof cell === 'string' && cell.toLowerCase().includes(searchText.toLowerCase()),
      ),
    );

    setMin(0);
    setMax(Math.min(filteredData.length, 10));
    setFront(filteredData.length > 10);
    setBack(false);
    setData(filteredData.slice(0, Math.min(filteredData.length, 10)));
  };

  // Handle sort logic
  const handleSort = (option: string) => {
    const index = sortKeyToIndex[option];
    let direction: 'asc' | 'desc' = 'asc';

    if (sortConfig.key === option) {
      direction = sortConfig.direction === 'asc' ? 'desc' : 'asc';
    }

    setSortConfig({ key: option, direction });

    const sortedData = [...Staticdata].sort((a, b) => {
      let valueA = a[index];
      let valueB = b[index];

      // Handle date fields
      if (
        [t('Deposit date'), t('Revalidation date'), t('Expiry date')].includes(
          option,
        )
      ) {
        const dateA = parseCustomDate(valueA);
        const dateB = parseCustomDate(valueB);
        // Handle 'Exchange' case: treat it as earliest (asc) or latest (desc)
        if (valueA === 'Exchange' && valueB === 'Exchange') return 0;
        if (valueA === 'Exchange') return direction === 'asc' ? -1 : 1;
        if (valueB === 'Exchange') return direction === 'asc' ? 1 : -1;
        return direction === 'asc' ? dateA - dateB : dateB - dateA;
      }

      // Handle numeric fields
      if (
        [
          t('Foreign matters in %'),
          t('Other food grains in %'),
          t('Other Wheat in %'),
          t('Damaged grains in %'),
          t('Immature and shrivelled grains in %'),
          t('Weevilled grains in %'),
        ].includes(option)
      ) {
        const numA = parseFloat(valueA) || 0;
        const numB = parseFloat(valueB) || 0;
        return direction === 'asc' ? numA - numB : numB - numA;
      }

      // Handle string fields
      return direction === 'asc'
        ? valueA.localeCompare(valueB)
        : valueB.localeCompare(valueA);
    });

    setStaticData(sortedData);
    setData(sortedData.slice(min, max));
    setToggleSort(false);
  };

  const handleToggleSort = () => {
    setToggleSort(!toggleSort);
  };

  const renderDropdownOptions = (option: string) => {
    return (
      <TouchableOpacity
        style={styles.dropDownOptions}
        onPress={() => handleSort(option)}
        key={option}
      >
        <Text style={styles.dropDownText}>{option}</Text>
      </TouchableOpacity>
    );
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

  const fetchBooking = async (BookingId: string) => {
    let booking;
    try {
      booking = await Booking.get_bookings_by_booking_id(BookingId);
    } catch (WarehouseError: any) {
      console.error(`Error `, WarehouseError?.response?.data.error);
    }
    return booking;
  };

  useEffect(() => {
    const getData = async () => {
      setLoading(true);
      try {
        let temp = await GradeAndDeposit.get_grading();
        temp = temp.filter(
          item =>
            item && item.bookingId && item.depositDate && item.expiraryDate,
        );
        const bookingPromises = temp.map(async item => {
          const booking = await fetchBooking(item.bookingId);
          return {
            item,
            booking: booking,
          };
        });
        const results = await Promise.all(bookingPromises);

        const tempy = results.map(({ item, booking }) => {
          return [
            item.depositId || 'NA',
            booking?.Commodity[0]?.name || '',
            convertDate(item.depositDate.replaceAll('-', '').slice(0, 8)),
            item.slotNumber,
            item.revalidationDate
              ? convertDate(
                  item.revalidationDate.replaceAll('-', '').slice(0, 8),
                )
              : 'Exchange',
            convertDate(item.expiraryDate.replaceAll('-', '').slice(0, 8)),
            item.foreignMatter,
            item.otherFoodGrain,
            item.other,
            item.damagedGrain,
            item.immatureGrain,
            item.weevilledGrain,
            item.grade,
            '',
          ];
        });

        const max = tempy.length >= 10 ? 10 : tempy.length;
        const condition = tempy.length >= 10;

        setFront(condition);
        setMax(max);
        setData(tempy.slice(min, max));
        setStaticData(tempy);
      } catch (error) {
        console.error('Error fetching grading data:', error);
        setError(true);
      } finally {
        setLoading(false);
      }
    };
    getData();
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={{ alignItems: 'center' }}
      >
        <HeaderComponent title={`${t('Grading & expiry date\ndetails')}`} />
        <View style={[styles.filterContainer, { zIndex: 8 }]}>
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
          {toggleSort && (
            <View style={[styles.dropDownOptionsContainer, { zIndex: 10 }]}>
              <ScrollView
  showsVerticalScrollIndicator={true}
  keyboardShouldPersistTaps="handled"
  nestedScrollEnabled={true}
>
  {rangeOptions.map(option => renderDropdownOptions(option))}
</ScrollView>
            </View>
          )}
        </View>
        <CustomModal isVisible={loading} setIsVisible={setLoading} />
        <Table
          height={height}
          heading={heading}
          data={data}
          expiry={5}
          grading={12}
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
            onPress={handlePrev}
          >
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
            onPress={handleNext}
          >
            <Next color={!front && '#C1C4C2'} />
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default GradingDetails;

// Styles remain unchanged
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  header: {
    height: height * 0.1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '3%',
    marginBottom: 24,
  },
  heading: {
    color: 'black',
    fontFamily: 'Poppins-SemiBold',
    fontSize: 20,
    flexGrow: 1,
    textAlign: 'center',
  },
  sortText: {
    color: '#707371',
    fontFamily: 'NotoSerif-Regular',
    fontSize: 14,
    marginRight: 5,
  },
  dropDownOptions: { height: '10%', width: '80%', justifyContent: 'center' },
  dropDownText: {
    fontFamily: 'NotoSerif-Regular',
    color: 'black',
    fontSize: 14,
    marginRight: 8,
  },
  dropDownOptionsContainer: {
    padding: 11,
        backgroundColor: 'white',
    width: '72%',
    maxHeight: height * 1, // Limit height to 30% of screen height
    position: 'absolute',
    top: '110%',
    right: 0,
    marginRight: 10,
    borderColor: '#989E9A',
    borderWidth: 1,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 5, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    zIndex: 10,
  },
  filterContainer: {
    height: height * 0.06,
    width: '90%',
    marginVertical: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  searchContainer: {
    width: '60%',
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
    width: '35%',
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