import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Modal,
  TextInput,
  Dimensions,
} from 'react-native';
import React, {useState} from 'react';
import Table from '../../components/Table';
import HomeHeader from '../../components/HomeHeader';
import HomeMenu from '../../components/HomeMenu';
import HomeNotification from '../../components/HomeNotification';
import {useNavigation, NavigationProp} from '@react-navigation/native';
import Sort from '../../assets/Sort';
import Searching from '../../assets/Searching';
import {ScrollView} from 'react-native-gesture-handler';
import NavBar from '../../components/NavBar';
import Next from '../../assets/Next';
import Prev from '../../assets/Prev';

const height = Dimensions.get('window').height;

export default function Bookings({route}) {
  const {variant = 'accepted'} = route.params;
  const navigation = useNavigation<NavigationProp<Record<string, object>>>();
  const [menu, setMenu] = useState<boolean>(false);
  const [notification, setNotification] = useState<boolean>(false);
  const [search, setSearch] = useState('');
  const [toggleSort, setToggleSort] = useState(false);
  const [back, setBack] = useState(false);
  const [front, setFront] = useState(true);
  const [min, setMin] = useState(0);
  const [max, setMax] = useState(10);
  const rangeOptions = [
    'Start date',
    'End date',
    'commodity type',
    'Customer name : A to Z',
    'Customer name : Z to A',
    'Total weight : Low to high',
    'Total weight : High to low',
    'Accepted',
    'Rejected',
  ];
  let heading = [
    'Warehouse',
    'Customer name',
    'Commodity',
    'Start date',
    'End date',
    'Total weight',
    'Total amount',
    'Action',
  ];
  if (variant === 'accepted') {
    heading.pop();
    heading = ['Booking ID', ...heading];
  }
  let Staticdata = [
    [
      'BHAT',
      'Neel Patel Farmer',
      'Rice',
      '28 Mar 2024',
      '18 July 2024',
      '5 MT',
      '₹ 36550',
      'Action',
    ],
    [
      'BHAT',
      'Neel Patel Farmer',
      'Rice',
      '28 Mar 2024',
      '18 July 2024',
      '5 MT',
      '₹ 36550',
      'Action',
    ],
    [
      'BHAT',
      'Neel Patel Farmer',
      'Rice',
      '28 Mar 2024',
      '18 July 2024',
      '5 MT',
      '₹ 36550',
      'Action',
    ],
    [
      'BHAT',
      'Neel Patel Farmer',
      'Rice',
      '28 Mar 2024',
      '18 July 2024',
      '5 MT',
      '₹ 36550',
      'Accepted',
    ],
    [
      'BHAT',
      'Neel Patel Farmer',
      'Rice',
      '28 Mar 2024',
      '18 July 2024',
      '5 MT',
      '₹ 36550',
      'Rejected',
    ],
    [
      'BHAT',
      'Neel Patel Farmer',
      'Rice',
      '28 Mar 2024',
      '18 July 2024',
      '5 MT',
      '₹ 36550',
      'Action',
    ],
    [
      'BHAT',
      'Neel Patel Farmer',
      'Rice',
      '28 Mar 2024',
      '18 July 2024',
      '5 MT',
      '₹ 36550',
      'Action',
    ],
    [
      'BHAT',
      'Neel Patel Farmer',
      'Rice',
      '28 Mar 2024',
      '18 July 2024',
      '5 MT',
      '₹ 36550',
      'Action',
    ],
    [
      'BHAT',
      'Neel Patel Farmer',
      'Rice',
      '28 Mar 2024',
      '18 July 2024',
      '5 MT',
      '₹ 36550',
      'Accepted',
    ],
    [
      'BHAT',
      'Neel Patel Farmer',
      'Rice',
      '28 Mar 2024',
      '18 July 2024',
      '5 MT',
      '₹ 36550',
      'Rejected',
    ],
    [
      'HAT',
      'Neel Patel Farmer',
      'Rice',
      '28 Mar 2024',
      '18 July 2024',
      '5 MT',
      '₹ 36550',
      'Action',
    ],
    [
      'HAT',
      'Neel Patel Farmer',
      'Rice',
      '28 Mar 2024',
      '18 July 2024',
      '5 MT',
      '₹ 36550',
      'Action',
    ],
    [
      'HAT',
      'Neel Patel Farmer',
      'Rice',
      '28 Mar 2024',
      '18 July 2024',
      '5 MT',
      '₹ 36550',
      'Action',
    ],
    [
      'HAT',
      'Neel Patel Farmer',
      'Rice',
      '28 Mar 2024',
      '18 July 2024',
      '5 MT',
      '₹ 36550',
      'Accepted',
    ],
    [
      'HAT',
      'Neel Patel Farmer',
      'Rice',
      '28 Mar 2024',
      '18 July 2024',
      '5 MT',
      '₹ 36550',
      'Rejected',
    ],
    [
      'HAT',
      'Neel Patel Farmer',
      'Rice',
      '28 Mar 2024',
      '18 July 2024',
      '5 MT',
      '₹ 36550',
      'Action',
    ],
    [
      'HAT',
      'Neel Patel Farmer',
      'Rice',
      '28 Mar 2024',
      '18 July 2024',
      '5 MT',
      '₹ 36550',
      'Action',
    ],
    [
      'HAT',
      'Neel Patel Farmer',
      'Rice',
      '28 Mar 2024',
      '18 July 2024',
      '5 MT',
      '₹ 36550',
      'Action',
    ],
    [
      'HAT',
      'Neel Patel Farmer',
      'Rice',
      '28 Mar 2024',
      '18 July 2024',
      '5 MT',
      '₹ 36550',
      'Accepted',
    ],
    [
      'HAT',
      'Neel Patel Farmer',
      'Rice',
      '28 Mar 2024',
      '18 July 2024',
      '5 MT',
      '₹ 36550',
      'Rejected',
    ],
  ];
  const [data, setData] = useState(Staticdata.slice(min, max));
  const handleMenu = () => {
    setMenu(!menu);
  };
  const handleNotification = () => {
    setNotification(!notification);
  };
  // handle search logic here
  const handleSearch = () => {};
  // handle sort logic here
  const handleSort = (option: string) => {};
  const handleToggleSort = () => {
    setToggleSort(!toggleSort);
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
      setBack(false);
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
  const handleNavigation = () => {
    navigation.navigate('Bookings', {
      variant: variant === 'accepted' ? 'requests' : 'accepted',
    });
  };
  const renderDropdownOptions = (option: string) => {
    return (
      <TouchableOpacity
        style={styles.dropDownOptions}
        onPress={() => handleSort(option)}>
        <Text style={styles.dropDownText}>{option}</Text>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
    <ScrollView
      style={styles.container}
      contentContainerStyle={{alignItems: 'center'}}>
      <HomeHeader
        menuCallBack={handleMenu}
        notificationCallBack={handleNotification}
      />
      <Text style={styles.heading}>My bookings</Text>
      <View style={styles.navigationButtonContainer}>
        <TouchableOpacity
          style={
            variant === 'accepted' ? styles.idleButton : styles.focusButton
          }
          disabled={variant === 'accepted' ? false : true}
          onPress={handleNavigation}>
          <Text
            style={
              variant === 'accepted' ? styles.buttonTextIdle : styles.buttonText
            }>
            Booking requests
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
              variant !== 'accepted' ? styles.buttonTextIdle : styles.buttonText
            }>
            Accepted bookings
          </Text>
        </TouchableOpacity>
      </View>
      <View style={styles.filterContainer}>
        <View style={styles.searchContainer}>
          <Searching />
          <TextInput
            style={styles.search}
            placeholder="Search"
            placeholderTextColor={'#707371'}
            onChangeText={text => setSearch(text)}
            onSubmitEditing={handleSearch}
          />
        </View>

        <TouchableOpacity style={styles.sortby} onPress={handleToggleSort}>
          <Text style={styles.sortText}>Sort by</Text>
          <Sort />
        </TouchableOpacity>
        {toggleSort && (
          <View style={styles.dropDownOptionsContainer}>
            {rangeOptions.map(option => renderDropdownOptions(option))}
          </View>
        )}
      </View>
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
          Showing {min + 1} to {max} of {Staticdata.length}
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
        <HomeMenu
          variant="owner"
          exitCallBack={handleMenu}
          navigation={navigation}
        />
      </Modal>
      <Modal visible={notification} transparent={true}>
        <HomeNotification exitCallBack={handleNotification} Notification={[]} />
      </Modal>
    </ScrollView>
    <NavBar
    variant="owner"
    current="Bookings"
    navigation={navigation}
    height={height * 0.1}
  />
  </View>
  );
}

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
});
