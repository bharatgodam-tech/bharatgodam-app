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
      <View style={styles.sideContainer}>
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
      </View>

      <View style={styles.centerContainer}>
        <Image
          source={require('../assets/bharatGodam.png')}
          style={styles.centerImage}
        />
      </View>

      <View style={styles.sideContainerRight}>
        {Component ? <Component /> : (
          <CustomText translationKey={title} style={styles.title} />
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 60,
    width: '100%',
    paddingHorizontal: 4,
    // backgroundColor: '#fff',
  },
  sideContainer: {
    width: '25%',
    alignItems: 'flex-start',
    justifyContent: 'center',
  },
  backButton: {
    height: 40,
    width: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  centerContainer: {
    width: '50%',
    alignItems: 'center',
    // justifyContent: 'center',
  },
  centerImage: {
    width: 100,
    height: 100,
    resizeMode: 'contain',
    
  },
  sideContainerRight: {
    width: '25%',
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  title: {
    fontSize: 16,
    color: '#1C1C1C',
    fontWeight: 'bold',
    textAlign: 'right',
  },
});

export default HeaderComponent;
