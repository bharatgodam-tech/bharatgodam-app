import {NavigationProp, useNavigation} from '@react-navigation/native';
import React, {useCallback, useMemo} from 'react';
import {StyleSheet, TouchableOpacity, View} from 'react-native';
import {useSelector} from 'react-redux';
import DashBoard from '../assets/DashBoard';
import Home from '../assets/Home';
import MyBookings from '../assets/MyBookings';
import Profile from '../assets/Profile';
import Warehouse from '../assets/Warehouse';
import {RootState} from '../redux/store';
import CustomText from './Customtext';

interface NavBarProps {
  current: string;
}

export default function NavBar(props: NavBarProps) {
  const variant = useSelector((state: RootState) => state.user.role);
  const navigation = useNavigation<NavigationProp<Record<string, object>>>();

  // Create a mapping of display names to actual routes
  const routeMapping = useMemo(() => ({
    'Home': 'Dashboard',
    'Dashboard': 'Dashboard',
    'Warehouse': variant === 'user' ? 'SearchWarehouse' : 'Warehouse',
    'MyBooking': 'MyBooking',
    'Bookings': 'Bookings',
    'Profile': 'Profile',
  }), [variant]);

  // Memoize navigation elements with actual route names
  const navElements = useMemo(() => [
    variant === 'user' 
      ? [Home, 'Home', 'Dashboard'] 
      : [DashBoard, 'Dashboard', 'Dashboard'],
    [Warehouse, 'Warehouse', variant === 'user' ? 'SearchWarehouse' : 'Warehouse'],
    variant === 'user' 
      ? [MyBookings, 'MyBooking', 'MyBooking'] 
      : [MyBookings, 'Bookings', 'Bookings'],
    [Profile, 'Profile', 'Profile'],
  ], [variant]);

  const handleDirectNavigation = useCallback((actualRoute: string, displayRoute: string) => {
    // Only navigate if we're not already on this route
    if (props.current !== displayRoute) {
      console.log('Direct navigation to:', actualRoute);
      navigation.navigate(actualRoute as never, {} as never);
    }
  }, [navigation, props.current]);

  const renderNavBar = useCallback((navElement: any, index: number) => {
    const [Icon, displayRoute, actualRoute] = navElement;
    const isCurrentRoute = props.current === displayRoute;
    
    return (
      <TouchableOpacity
        key={`nav-${index}-${displayRoute}`}
        style={styles.navbarElement}
        disabled={isCurrentRoute}
        activeOpacity={0.6}
        onPress={() => handleDirectNavigation(actualRoute, displayRoute)}>
        <Icon selected={isCurrentRoute} filled={isCurrentRoute} />
        <CustomText
          translationKey={displayRoute}
          style={isCurrentRoute ? styles.navTextCurrent : styles.navText}
        />
      </TouchableOpacity>
    );
  }, [props.current, handleDirectNavigation]);

  return (
    <View style={styles.navbarContainer}>
      {navElements.map((item, index) => renderNavBar(item, index))}
    </View>
  );
}

const styles = StyleSheet.create({
  navbarContainer: {
    width: '100%',
    height: '10%',
    backgroundColor: 'white',
    borderTopWidth: 1,
    borderTopColor: '#ECECEC',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: -2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
  },
  navbarElement: {
    flex: 1,
    height: '65%',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 4,
  },
  navTextCurrent: {
    color: '#0C447D',
    fontFamily: 'NotoSerif-Regular',
    fontSize: 12,
    fontWeight: '600',
  },
  navText: {
    color: '#545554',
    fontFamily: 'NotoSerif-Regular',
    fontSize: 12,
    fontWeight: '400',
  },
});