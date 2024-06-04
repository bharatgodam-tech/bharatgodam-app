import {StyleSheet, Text, View, TouchableOpacity} from 'react-native';
import React from 'react';
import Profile from '../assets/Profile';
import Warehouse from '../assets/Warehouse';
import Home from '../assets/Home';
import MyBookings from '../assets/MyBookings';
import DashBoard from '../assets/DashBoard';
import {NavigationProp} from '@react-navigation/native';

interface NavBarProps {
  variant: string;
  current: string;
  navigation: NavigationProp<Record<string, object>>;
  height?: number;
}

export default function NavBar(props: NavBarProps) {
  const handleNavigation = (route: string) => {
    props.navigation.navigate(
      route,
      route === 'Dashboard' ? {variant: 'owner'} : {},
    );
  };
  const returnNavigationFunction = (route: string) => {
    if (props.current !== route) {
      return handleNavigation(route);
    }
  };
  const navElements = [
    props.variant === 'user' ? [Home, 'Home'] : [DashBoard, 'Dashboard'],
    [Warehouse, 'Warehouse'],
    props.variant === 'user'
      ? [MyBookings, 'MyBooking']
      : [MyBookings, 'Bookings'],
    [Profile, 'Profile'],
  ];
  const renderNavBar = (navElement: any) => {
    const Icon = navElement[0];
    const condition = props.current == navElement[1];
    const condition2 = navElement[1] === "Warehouse" && props.variant === "user"
    return (
      <TouchableOpacity
        style={styles.navbarElement}
        disabled={condition}
        onPress={() => returnNavigationFunction(condition2 ? "Home" :navElement[1])}>
        <Icon selected={condition} filled={condition} />
        <Text style={condition ? styles.navTextCurrent : styles.navText}>
          {navElement[1]}
        </Text>
      </TouchableOpacity>
    );
  };
  return (
    <View
      style={[
        styles.navbarContainer,
        {height: props.height ? props.height : '10%'},
      ]}>
      {navElements.map(item => renderNavBar(item))}
    </View>
  );
}

const styles = StyleSheet.create({
  navbarContainer: {
    width: '100%',
    backgroundColor: 'white',
    borderTopWidth: 1,
    borderTopColor: '#ECECEC',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  navbarElement: {
    flex: 1,
    height: '65%',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  navTextCurrent: {
    color: '#0C447D',
    fontFamily: 'NotoSerif-Regular',
  },
  navText: {
    color: '#545554',
    fontFamily: 'NotoSerif-Regular',
  },
});
