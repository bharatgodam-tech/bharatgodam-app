import React from 'react';
import { View, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import CustomText from './Customtext';
import Back from '../assets/Back';
import MobileLogo from '../assets/MobileLogo';

interface HeaderComponentProps {
  component?: React.FC;
  title: string;
  onPressBack?: () => void;
  backgroundColor?: string;
}

const { width } = Dimensions.get('window');
const isTablet = width >= 800; 

const HeaderComponent: React.FC<HeaderComponentProps> = ({
  title,
  onPressBack,
  component: Component,
  backgroundColor,
}) => {
  const navigation = useNavigation<NavigationProp<Record<string, object>>>();

  return (
    <View style={[styles.wrapper, isTablet && styles.wrapperTablet, backgroundColor ? { backgroundColor } : null]}>
      <View style={[styles.topRow, isTablet && styles.topRowTablet]}>
        <TouchableOpacity
          style={[styles.backButton, isTablet && styles.backButtonTablet]}
          onPress={() => (onPressBack ? onPressBack() : navigation.goBack())}
        >
          <Back
            width={isTablet ? 36 : 20}
            height={isTablet ? 36 : 20}
          />
        </TouchableOpacity>

        <View style={styles.logoContainer}>
          <MobileLogo
            width={isTablet ? 180 : 80}
            height={isTablet ? 60 : 30}
          />
        </View>
      </View>

      <View style={styles.titleContainer}>
        {Component ? (
          <Component />
        ) : (
          <CustomText
            translationKey={title}
            style={[styles.title, isTablet && styles.titleTablet]}
          />
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
    backgroundColor: '#fff',
  },
  wrapperTablet: {
    paddingBottom: 8,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 60,
    paddingHorizontal: 10,
  },
  topRowTablet: {
    height: 90,
    paddingHorizontal: 20,
  },
  backButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backButtonTablet: {
    width: 60,
    height: 60,
  },
  logoContainer: {
    flex: 1,
    alignItems: 'center',
    marginRight: 40,
  },
  titleContainer: {
    paddingVertical: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 20,
    color: '#1C1C1C',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  titleTablet: {
    fontSize: 28,
  },
});

export default HeaderComponent;
