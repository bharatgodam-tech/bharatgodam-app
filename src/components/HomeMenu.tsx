import AsyncStorage from '@react-native-async-storage/async-storage';
import {NavigationProp, useNavigation} from '@react-navigation/native';
import React, {ReactNode, useEffect, useState} from 'react';
import {
  Dimensions,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ViewStyle,
  SafeAreaView
} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import Add from '../assets/Add';
import AddManager from '../assets/AddManager';
import BookWarehouse from '../assets/BookWarehouse';
import Comodities from '../assets/Commodities';
import Cross from '../assets/Cross';
import DashBoard from '../assets/DashBoard';
import Deposite from '../assets/Deposite';
import Documents from '../assets/Documents';
import Dropdown from '../assets/Dropdown';
import Invoices from '../assets/Invoices';
import Language from '../assets/Language';
import Loan from '../assets/Loan';
import Logout from '../assets/Logout';
import MyBookings from '../assets/MyBookings';
import TransactionHistory from '../assets/TransactionHistory';
import User from '../assets/User';
import WeightBridge from '../assets/WeightBrigde';
import WeightVerification from '../assets/WeigthVerification';
import WishList from '../assets/WishList';
import Withdrawal from '../assets/Withdrawal';
import {setRole, setToken, updateLoggedIn} from '../redux/slices/user';
import {RootState} from '../redux/store';
import {authApi} from '../service/api';
import {User as UserValue} from '../types/entities';
import {RootStackParamList} from '../types/navigationTypes';
import CustomText from './Customtext';
import { useTranslation } from 'react-i18next';

interface HomeMenuProps {
  exitCallBack: () => void;
}
interface TextStyle {
  fontFamily: string;
  color: string;
}

type voidFunction = () => void;
type MenuOption = [
  string,
  ReactNode?,
  ViewStyle?,
  TextStyle?,
  boolean?,
  string[]?,
  voidFunction[]?,
];
const {height} = Dimensions.get('window');
export default function HomeMenu(props: HomeMenuProps) {
  
  const dispatch = useDispatch();
  const variant = useSelector((state: RootState) => state.user.role);
  const name = useSelector((state: RootState) => state.user.name);
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();
  const [userData, setUserData] = useState<Partial<UserValue>>({});
  const [visibleDropdowns, setVisibleDropdowns] = useState<Record<string, boolean>>({});
  const {t} = useTranslation();

  const fetchUser = async () => {
    try {
      const response = await authApi.getUserProfile();
      if (response) {
        setUserData(response);
      }
    } catch (error) {
      console.error('Error fetching user profile:', error);
    }
  };
  useEffect(() => {
    fetchUser();
  }, []);
  const handleNavigation = async (route: any) => {
    props.exitCallBack();
    if (route === 'Log out') {
      await AsyncStorage.clear();
      dispatch(updateLoggedIn(false));
      dispatch(setToken(''));
      dispatch(setRole(''));
      navigation.navigate('LoginAs');

      return;
    }
    if (route === 'Withdrawal' && variant !== 'user') {
      navigation.navigate('WithdrawalData',{});
      return;
    }
    if (route === 'My Bookings') {
      navigation.navigate('MyBooking');
      return;
    }

    if (route === 'Invoices' && variant === 'user') {
      navigation.navigate('InvoiceFarmer', {variant: variant});
      return;
    }
    // if (route === 'Documents') {
    //   navigation.navigate('KycOwner');
    //   return;
    // }
    if (route === 'Add warehouse') {
      navigation.navigate('AddWarehouse');
      return;
    }

    if (route === 'Book warehouse') {
      navigation.navigate('Warehouse');
      return;
    }

    navigation.navigate(route, {});
  };

  const MenuOptions: MenuOption[] = [
    [t('My Bookings'), <MyBookings />, styles.shift1],
    ['Loan', <Loan />, styles.shift1],
    ['Wishlist', <WishList />, styles.shift1],
    ['Withdrawal', <Withdrawal />, styles.shift1],
    ['Invoices', <Invoices />, styles.shift2],
    ['Language', <Language />, styles.shift2],
    ['Log out', <Logout />, {}, styles.menuLogout],
  ];

  const MenuAdminOptions: MenuOption[] = [
    ['User and KYC details ', <MyBookings />, styles.shift1],
    ['Bank User details', <Loan />, styles.shift1],
    ['Warehouses', <WishList />, styles.shift1],
    ['Transition details', <Withdrawal />, styles.shift1],
    ['Commodities', <Invoices />, styles.shift2],
    ['Language', <Language />, styles.shift2],
    ['Log out', <Logout />, {}, styles.menuLogout],
  ];

  const MenuPledge: MenuOption[] = [
    // ['My Bookings', <MyBookings />, styles.shift1],
    // ['Loan', <Loan />, styles.shift1],
    // ['Wishlist', <WishList />, styles.shift1],
    // ['Withdrawal', <Withdrawal />, styles.shift1],
    // ['Invoices', <Invoices />, styles.shift2],
    ['Language', <Language />, styles.shift2],
    ['Log out', <Logout />, {}, styles.menuLogout],
  ];
  const MenuOwnerOptions: MenuOption[] = [
    ['Add warehouse', <Add />],
    ['Add Manager', <AddManager />, styles.shift2],
    ['Book warehouse', <BookWarehouse />, {}],
    ['Commodities', <Comodities />, {}],
    [
      'Weighbridge data',
      <WeightBridge />,
      {},
      {fontFamily: '', color: ''},
      true,
      ['New weighbridge data', 'Weighbridge details'],
    ],
    [
      'Deposit',
      <Deposite />,
      styles.shift2,
      {fontFamily: '', color: ''},
      true,
      ['New deposit', 'Pending transactions', 'Grading and expiry details'],
    ],
    ['Owner Dashboard', <DashBoard />, styles.shift1],
    ['Weight Verification', <WeightVerification />, styles.shift1],
    ['Transition history', <TransactionHistory />, styles.shift2],
    ['Withdrawal', <Withdrawal />, styles.shift1],
    ['Loan', <Loan />, styles.shift1],
    ['Invoices', <Invoices />, styles.shift2],
    ['Documents', <Documents />, styles.shift2],
    ['Language', <Language />, styles.shift2],
    ['Log out', <Logout />, {}, styles.menuLogout],
  ];

  const MenuManagerOptions: MenuOption[] = [
    // ['Add warehouse', <Add />, {}],
    ['Book warehouse', <BookWarehouse />, {}],
    ['Commodities', <Comodities />, {}],
    [
      'Weighbridge data',
      <WeightBridge />,
      {},
      {fontFamily: '', color: ''},
      true,
      [t('New weighbridge data'), t('Weighbridge details')]
    ],
    [
      'Deposit',
      <Deposite />,
      styles.shift2,
      {fontFamily: '', color: ''},
      true,
      [
        t('New_deposit'),
        t('Pending_transactions'),
        t('Grading_and_expiry_details'),
      ],
    ],
    ['Owner Dashboard', <DashBoard />, styles.shift1],
    //['Weight Verification',<WeightVerification/>,styles.shift1],
    ['Withdrawal', <Withdrawal />, styles.shift1],
    ['Invoices', <Invoices />, styles.shift2],
    ['Documents', <Documents />, styles.shift2],
    ['Log out', <Logout />, {}, styles.menuLogout],
  ];
  return (
    <SafeAreaView style={styles.menuContainer}>
      <View style={styles.menu}>
        {variant === 'user' && (
          <>
            <View style={styles.menuHeaderContainer}>
              <View style={styles.menuHeader}>
                <View style={styles.menuHeaderButton}>
                  <User />
                  <CustomText
                    translationKey={name}
                    style={styles.menuHeaderText}
                  />
                </View>
                <TouchableOpacity onPress={props.exitCallBack}>
                  <Cross />
                </TouchableOpacity>
              </View>
            </View>
            <View style={styles.menus}>
              {MenuOptions.map((item, index) => {
                const logout =
                  item[3] === styles.menuLogout ? styles.menuLogout : {};
                return (
                  <TouchableOpacity
                    key={index}
                    style={[styles.menuOptions, item[2]]}
                    onPress={() => handleNavigation(item[0])}>
                    {item[1]}
                    <CustomText
                      translationKey={item[0]}
                      style={[styles.menuOptionText, logout]}
                    />
                  </TouchableOpacity>
                );
              })}
            </View>
          </>
        )}

        {variant === 'Admin' && (
          <>
            <View style={styles.menuHeaderContainer}>
              <View style={styles.menuHeader}>
                <View style={styles.menuHeaderButton}>
                  <User />
                  <CustomText
                    translationKey={name}
                    style={styles.menuHeaderText}
                  />
                </View>
                <TouchableOpacity onPress={props.exitCallBack}>
                  <Cross />
                </TouchableOpacity>
              </View>
            </View>
            <View style={styles.menus}>
              {MenuAdminOptions.map((item, index) => {
                const logout =
                  item[3] === styles.menuLogout ? styles.menuLogout : {};
                return (
                  <TouchableOpacity
                    key={index}
                    style={[styles.menuOptions, item[2]]}
                    onPress={() => handleNavigation(item[0])}>
                    {/* {item[1]} */}
                    <CustomText
                      translationKey={item[0]}
                      style={[styles.menuOptionText, logout]}
                    />
                  </TouchableOpacity>
                );
              })}
            </View>
          </>
        )}

        {variant === 'Pledge' && (
          <>
            <View style={styles.menuHeaderContainer}>
              <View style={styles.menuHeader}>
                <View style={styles.menuHeaderButton}>
                  <User />
                  <CustomText
                    translationKey={name}
                    style={styles.menuHeaderText}
                  />
                </View>
                <TouchableOpacity onPress={props.exitCallBack}>
                  <Cross />
                </TouchableOpacity>
              </View>
            </View>
            <View style={styles.menus}>
              {MenuPledge.map((item, index) => {
                const logout =
                  item[3] === styles.menuLogout ? styles.menuLogout : {};
                return (
                  <TouchableOpacity
                    key={index}
                    style={[styles.menuOptions, item[2]]}
                    onPress={() => handleNavigation(item[0])}>
                    {item[1]}
                    <CustomText
                      translationKey={item[0]}
                      style={[styles.menuOptionText, logout]}
                    />
                  </TouchableOpacity>
                );
              })}
            </View>
          </>
        )}
        {variant === 'owner' && (
          <>
            <View style={styles.menuHeaderOwner}>
              <TouchableOpacity onPress={props.exitCallBack}>
                <Cross width={32} height={32} marginTop={135} marginRight={28} />
              </TouchableOpacity>
            </View>
            <View style={styles.ownerNamePhotoContainer}>
              <Image
                source={
                  userData.profilePicture
                    ? {uri: userData.profilePicture}
                    : require('../assets/images/user.png')
                }
                style={styles.ownerPhoto}
                resizeMode="cover"
              />
              <Text style={styles.ownerName}> {name}</Text>
            </View>

            <ScrollView contentContainerStyle={styles.menus}>
              {MenuOwnerOptions.map((item, index) => {
                const logout =
                  item[3] == styles.menuLogout ? styles.menuLogout : {};
                const isVisible = visibleDropdowns[`owner-${index}`] || false;

                return (
                  <View key={index}>
                    <TouchableOpacity
                      style={[styles.menuOptions, item[2]]}
                      onPress={() => {
                        if (item[4]) {
                          setVisibleDropdowns(prev => ({
                            ...prev,
                            [`owner-${index}`]: !prev[`owner-${index}`]
                          }));
                        } else {
                          handleNavigation(item[0]);
                        }
                      }}
                      >
                      {item[1]}
                      <CustomText
                        translationKey={item[0]}
                        style={[styles.menuOptionText, logout]}
                      />
                      {item[4] && <Dropdown />}
                    </TouchableOpacity>
                    {isVisible &&
                      item[4] &&
                      item[5]?.map((subItem, subIndex) => (
                        <TouchableOpacity
                          key={subIndex}
                          style={styles.dropDownOption}
                          onPress={() => handleNavigation(subItem)}>
                          <CustomText
                            translationKey={subItem}
                            style={[styles.menuOptionText, {flexGrow: 0}]}
                          />
                        </TouchableOpacity>
                      ))}
                  </View>
                );
              })}
            </ScrollView>
          </>
        )}

        {variant === 'manager' && (
          <>
            <View style={styles.menuHeaderOwner}>
              <TouchableOpacity onPress={props.exitCallBack}>
                <Cross width={32} height={32} />
              </TouchableOpacity>
            </View>

            <View style={styles.ownerNamePhotoContainer}>
              <View style={styles.ownerPhotoContainer}></View>
              <Text style={styles.ownerName}>{name}</Text>
            </View>
            <ScrollView contentContainerStyle={styles.menus}>
              {MenuManagerOptions.map((item, index) => {
                const logout =
                  item[3] == styles.menuLogout ? styles.menuLogout : {};
                const isVisible = visibleDropdowns[`manager-${index}`] || false;

                return (
                  <View key={index}>
                    <TouchableOpacity
                      style={[styles.menuOptions, item[2]]}
                      onPress={() => {
                        if (item[4]) {
                          setVisibleDropdowns(prev => ({
                            ...prev,
                            [`manager-${index}`]: !prev[`manager-${index}`]
                          }));
                        } else {
                          handleNavigation(item[0]);
                        }
                      }}>
                      {item[1]}
                      <CustomText
                        translationKey={item[0]}
                        style={[styles.menuOptionText, logout]}
                      />

                      {item[4] && <Dropdown />}
                    </TouchableOpacity>
                    {isVisible &&
                      item[4] &&
                      item[5]?.map((subItem, subIndex) => (
                        <TouchableOpacity
                          key={subIndex}
                          style={styles.dropDownOption}
                          onPress={() => handleNavigation(subItem)}>
                          <CustomText
                            translationKey={subItem}
                            style={[styles.menuOptionText, {flexGrow: 0}]}
                          />
                        </TouchableOpacity>
                      ))}
                  </View>
                );
              })}
            </ScrollView>
          </>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  menuContainer: {
    backgroundColor: 'rgba(0,0,0,0.4)',
    flex: 1,
  },
  menu: {
    backgroundColor: 'white',
    height: '100%',
    width: '75%',
  },
  menuHeaderContainer: {
    width: '100%',
    height: '10%',
    borderBottomWidth: 1,
    borderBottomColor: 'grey',
    justifyContent: 'center',
    alignItems: 'center',
  },
  menuHeader: {
    width: '90%',
    height: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  menuHeaderButton: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '80%',
  },
  menuHeaderText: {
    flex: 1,
    fontFamily: 'NotoSerif-Regular',
    color: 'black',
    textAlign: 'center',
    alignSelf: 'center',
  },
  menus: {
    alignItems: 'center',
    paddingTop: '8%',
  },
  menuOptions: {
    width: '80%',
    height: height * 0.05,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: '3%',
    marginRight: 17,
  },
  menuLogout: {
    fontFamily: 'NotoSerif-Regular',
    color: '#CC0000',
  },
  menuOptionText: {
    fontFamily: 'NotoSerif-Regular',
    color: 'black',
    paddingLeft: '5%',
    paddingRight: '10%',
    flexGrow: 1,
  },
  shift1: {
    paddingLeft: '1%',
  },
  shift2: {
    paddingLeft: '1.5%',
  },
  menuHeaderOwner: {
    width: '100%',
    height: '5%',
    justifyContent: 'center',
    alignItems: 'flex-end',
    paddingTop: '5%',
  },
  ownerNamePhotoContainer: {
    width: '80%',
    height: '13%',
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'center',
  },
  ownerPhoto: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#ddd',
  },
  ownerPhotoContainer: {
    width: 48,
    aspectRatio: 1,
    borderRadius: 100,
    backgroundColor: 'black',
    marginRight: '5%',
  },
  ownerName: {
    color: 'black',
    fontFamily: 'Poppins-SemiBold',
  },
  dropDownOption: {
    width: '78%',
    height: height * 0.05,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: '3%',
    borderLeftWidth: 1,
    borderColor: 'grey',
    marginLeft: '10%',
  },
});
