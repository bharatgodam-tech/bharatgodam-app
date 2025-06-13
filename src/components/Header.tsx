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
}

const HeaderComponent: React.FC<HeaderComponentProps> = ({
  title,
  onPressBack,
  component: Component,
}) => {
  const navigation = useNavigation<NavigationProp<Record<string, object>>>();

  return (
    <View style={styles.wrapper}>
      <View style={styles.topRow}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => (onPressBack ? onPressBack() : navigation.goBack())}>
          <Back />
        </TouchableOpacity>

        <View style={styles.logoContainer}>
          <MobileLogo />
        </View>
      </View>

      <View style={styles.titleContainer}>
        {Component ? (
          <Component />
        ) : (
          <CustomText translationKey={title} style={styles.title} />
        )}
      </View>
    </View>
  );
};

const { width } = Dimensions.get('window');

const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
    backgroundColor: '#fff',
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 60,
    paddingHorizontal: 10,
  },
  backButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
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
});

export default HeaderComponent;
