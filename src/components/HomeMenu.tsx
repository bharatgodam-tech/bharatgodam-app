import {
    StyleSheet,
    Text,
    View,
    TouchableOpacity,
    ViewStyle,
  } from 'react-native';
  import React, {ReactNode} from 'react';
  import User from '../assets/User';
  import Cross from '../assets/Cross';
  import MyBookings from '../assets/MyBookings';
  import Loan from '../assets/Loan';
  import WishList from '../assets/WishList';
  import Invoices from '../assets/Invoices';
  import Language from '../assets/Language';
  import Logout from '../assets/Logout';
  
  interface HomeMenuProps {
    exitCallBack: () => void;
  }
  interface TextStyle {
    fontFamily: string;
    color: string;
  }
  type MenuOption = [string, ReactNode, ViewStyle, () => void, TextStyle?];
  export default function HomeMenu(props: HomeMenuProps) {
    // Functionalities yet to be added
    const handleLoginSignup = () => {};
    const handleBooking = () => {};
    const handleLoan = () => {};
    const handleWishList = () => {};
    const handleInvoices = () => {};
    const handleLanguage = () => {};
    const handleLogout = () => {};
  
    const MenuOptions: MenuOption[] = [
      ['My Bookings', <MyBookings />, styles.shift1, handleBooking],
      ['Loan', <Loan />, styles.shift1, handleLoan],
      ['Wishlist', <WishList />, styles.shift1, handleWishList],
      ['Invoices', <Invoices />, styles.shift2, handleInvoices],
      ['Language', <Language />, styles.shift2, handleLanguage],
      ['Log out', <Logout />, {}, handleLogout, styles.menuLogout],
    ];
    return (
      <View style={styles.menuContainer}>
        <View style={styles.menu}>
          <View style={styles.menuHeaderContainer}>
            <View style={styles.menuHeader}>
              <TouchableOpacity
                onPress={handleLoginSignup}
                style={styles.menuHeaderButton}>
                <User />
                <Text style={styles.menuHeaderText}>Log in/Sign up now</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={props.exitCallBack}>
                <Cross />
              </TouchableOpacity>
            </View>
          </View>
          <View style={styles.menus}>
            {MenuOptions.map(item => {
              const logout =
                item[4] == styles.menuLogout ? styles.menuLogout : {};
              return (
                <TouchableOpacity
                  style={[styles.menuOptions, item[2]]}
                  onPress={item[3]}>
                  {item[1]}
                  <Text style={[styles.menuOptionText, logout]}>{item[0]}</Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>
      </View>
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
      justifyContent: 'space-between',
      alignItems: 'center',
      width: '80%',
    },
    menuHeaderText: {
      fontFamily: 'NotoSerif-Regular',
      color: 'black',
    },
    menus: {
      width: '100%',
      height: '90%',
      alignItems: 'center',
      paddingTop: '8%',
    },
    menuOptions: {
      width: '80%',
      height: '5%',
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: '3%',
    },
    menuLogout: {
      fontFamily: 'NotoSerif-Regular',
      color: '#CC0000',
    },
    menuOptionText: {
      fontFamily: 'NotoSerif-Regular',
      color: 'black',
      paddingLeft: '5%',
    },
    shift1: {
      paddingLeft: '1%',
    },
    shift2: {
      paddingLeft: '1.5%',
    },
  });