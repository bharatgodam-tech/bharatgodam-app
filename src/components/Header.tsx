import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet, Image} from 'react-native';
import {NavigationProp, useNavigation} from '@react-navigation/native';
import CustomText from './Customtext';
import Back from '../assets/Back';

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
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => {
          if (onPressBack) {
            onPressBack();
          } else {
            navigation.goBack();
          }
        }}>
        <Back />
      </TouchableOpacity>

      <Image
        source={require('../assets/bharatGodam.png')}
        style={styles.centerImage}
      />

      <CustomText translationKey={title} style={styles.title} />

      {Component && <Component />}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderBottomColor: 'lightgray',
    borderBottomWidth: 1,
  },
  backButton: {
    height: 40,
    width: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backIcon: {
    width: 24,
    height: 24,
    tintColor: '#000',
  },
  centerImage: {
    width: 100,
    height: 100,
    resizeMode: 'contain',
    position: 'absolute',
    left: '30%',
  },
  title: {
    fontSize: 20,
    color: '#1C1C1C',
    fontWeight: 'bold',
    lineHeight: 24,
    letterSpacing: -1,
    padding:3
  },
});

export default HeaderComponent;
