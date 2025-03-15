import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Modal,
  TextInput,
  Dimensions,
  Image,
} from 'react-native';
import React, { useEffect, useState, useCallback } from 'react';
import Table from '../../components/Admin_Table';
import HomeHeader from '../../components/HomeHeader';
import HomeMenu from '../../components/HomeMenu';
import HomeNotification from '../../components/HomeNotification';
import Sort from '../../assets/Sort';
import Searching from '../../assets/Searching';
import { ScrollView } from 'react-native-gesture-handler';
import NavBar from '../../components/NavBar';
import Next from '../../assets/Next';
import Prev from '../../assets/Prev';
import { convertDate } from '../../utils/date';
import { Booking, authApi, getallCommodity, getallusers } from '../../service/api';
import { NativeStackScreenProps } from 'react-native-screens/lib/typescript/native-stack/types';
import { RootStackParamList } from '../../types/navigationTypes';
import { ActivityIndicator } from 'react-native-paper';
import CustomModal from '../../components/LoadingModal';
import textStyles from '../../components/textStyles';
import InvoiceDropdown from '../../components/InvoiceDropdown';
import Plus from '../../assets/Plus';
import { useNavigation } from '@react-navigation/native';



const height = Dimensions.get('window').height;

const Commodity_table = ({ route }) => {
  //const { variant } = route.params;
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
  const navigation = useNavigation();
  //const SortcontainerHeight = variant === 'accepted' ? '650%' : '850%';

  let heading = [
    'Commodity',
    'Bags',
    "",
    'Active',
  ];
  // if (variant === 'accepted') {
  //   heading.pop();
  //   heading = ['Booking ID', ...heading];
  // }

  const [Staticdata, setStaticData] = useState<(string | boolean)[][]>([]);
  const [data, setData] = useState<(string | boolean)[][]>([]);
  const handleMenu = () => {
    setMenu(!menu);
  };
  const handleNotification = () => {
    setNotification(!notification);
  };
  // handle search logic here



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
  // const renderDropdownOptions = (option: string) => {
  //   return (
  //     <TouchableOpacity
  //       style={styles.dropDownOptions}
  //       onPress={() => handleSort(option)}>
  //       <Text style={styles.dropDownText}>{option}</Text>
  //     </TouchableOpacity>
  //   );
  // };
  const getData = async () => {
    try {
      setLoading(true);
      const commodities = await getallCommodity();
      const tempy = [];
  
      const handleAddBag = async (commodityName) => {
        console.error('asdas')
        // Find the commodity based on the name
        const updatedCommodities = commodities.map(item => {
          if (item.name === commodityName) {
            // Adding a new bag to the existing commodity bags
            return {
              ...item,
              bags: [...item.bags, `New Bag ${item.bags.length + 1}`] // Update bags with new entry
            };
          }
          return item;
        });
  
        // Set the updated commodities and rebuild the display data
        setStaticData(updatedCommodities); // Update your static data here
        const updatedTempData = updatedCommodities.map(item => {
          return [
            item.name, // Commodity name
            <View
              style={{
                flexDirection: 'row',
                gap: 5,
                marginLeft: 100,
              }}
            >
              {(item.bags || []).map((bag, index) => (
                <View
                  key={index}
                  style={{
                    height: 25,
                    width: 47,
                    borderWidth: 1,
                    borderColor: 'rgba(193, 196, 194, 1)',
                    alignContent: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Text
                    style={{
                      fontSize: 14,
                      color: 'rgba(28, 28, 28, 1)',
                      textAlign: 'center',
                      fontFamily: 'NotoSerif-Regular',
                    }}
                  >
                    {bag}
                  </Text>
                </View>
              ))}
              <TouchableOpacity
                onPress={() => {
                  handleAddBag(item.name); // Pass commodity name to the handler
                }}
                style={{
                  flexDirection: 'row',
                  width: 47,
                  height: 25,
                  borderWidth: 1,
                  borderColor: 'rgba(193, 196, 194, 1)',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Plus color={'black'} />
              </TouchableOpacity>
            </View>,
            '',
            <View
              style={{
                height: 25,
                width: 40,
                backgroundColor: 'rgba(193, 196, 194, 1)',
              }}
            >
              <Text
                style={{
                  fontWeight: '600',
                  fontSize: 14,
                  color: 'white',
                  textAlign: 'center',
                }}
              >
                Yes
              </Text>
            </View>,
            item.name, // Adding the name again for the 5th column
          ];
        });
  
        setData(updatedTempData.slice(0, max)); // Update your display data after modification
      };
  
      const max = commodities.length >= 10 ? 10 : commodities.length;
      const condition = commodities.length >= 10;
      setFront(condition);
      setMax(max);
      setMin(0);
      
      const tempyData = commodities.map(item => {
        return [
          item.name, // Commodity name
          <View
            style={{
              flexDirection: 'row',
              gap: 5,
              marginLeft: 100,
            }}
          >
            {(item.bags || []).map((bag) => (
              <View
                key={bag}
                style={{
                  height: 25,
                  width: 47,
                  borderWidth: 1,
                  borderColor: 'rgba(193, 196, 194, 1)',
                  alignContent: 'center',
                  justifyContent: 'center',
                }}
              >
                <Text
                  style={{
                    fontSize: 14,
                    color: 'rgba(28, 28, 28, 1)',
                    textAlign: 'center',
                    fontFamily: 'NotoSerif-Regular',
                  }}
                >
                  {bag}
                </Text>
              </View>
            ))}
            <TouchableOpacity
              onPress={() => {
                handleAddBag(item.name); // Pass commodity name to the handler
              }}
              style={{
                flexDirection: 'row',
                width: 47,
                height: 25,
                borderWidth: 1,
                borderColor: 'rgba(193, 196, 194, 1)',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Plus color={'black'} />
            </TouchableOpacity>
          </View>,
          '',
          <View
            style={{
              height: 25,
              width: 40,
              backgroundColor: 'rgba(193, 196, 194, 1)',
            }}
          >
            <Text
              style={{
                fontWeight: '600',
                fontSize: 14,
                color: 'white',
                textAlign: 'center',
              }}
            >
              Yes
            </Text>
          </View>,
          item.name, // Adding the name again for the 5th column
        ];
      });
  
      setStaticData(tempyData); // Update the static data with the initial data
      setData(tempyData.slice(0, max)); // Set the initial data for display
      setReload(false);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };
  
  useEffect(() => {
    getData();
  }, [route.params]);
  

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={{ alignItems: 'center' }}>
        <HomeHeader
          menuCallBack={handleMenu}
          notificationCallBack={handleNotification}
        />
        <View style={styles.rowContainer}>
          <Text style={styles.heading}>Admin Panel</Text>
          <TouchableOpacity style={styles.sortContainer} onPress={() => navigation.navigate('Add Commodity')}>
            <Text style={[textStyles.headingH8, { color: 'white' }]}>Add Commodity</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.userKycContainer}>
          <Text style={textStyles.headingH6_5}>Commodities</Text>
        </View>
        <CustomModal isVisible={loading} setIsVisible={setLoading} />
        <Table
          height={height}
          heading={heading}
          data={data}

        //componentIndexes={[0,3]}
        //action={true}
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
          <HomeMenu exitCallBack={handleMenu} />
        </Modal>
        <Modal visible={notification} transparent={true}>
          <HomeNotification
            exitCallBack={handleNotification}
          //Notification={[]}
          />
        </Modal>
      </ScrollView>
    </View>
  );
};

export default Commodity_table;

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
  dropDownOptions: { height: '10%', width: '80%', justifyContent: 'center' },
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
    shadowOffset: { width: 5, height: 2 },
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
    //width: '40%',
    height: '100%',
    //borderWidth: 1,
    borderColor: '#707371',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },

  sortContainer: {
    width: '40%',
    height: 40,
    borderWidth: 1,
    borderColor: '#707371',
    backgroundColor: '#0C447D',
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
  rowContainer: {
    flexDirection: 'row',
    width: '90%',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 10,
    marginBottom: 14
  },
  userKycContainer: {
    width: '90%',
    marginTop: 10,
    marginBottom: 16,
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
});