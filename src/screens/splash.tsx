import React from 'react';
import { Image, StyleSheet, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

const SplashScreen: React.FC = () => {
  return (
    <LinearGradient
      colors={['#BAFFD0', '#B0D7FF']}
      style={styles.gradient}>
      <Image source={require('../assets/Bg_logo.png')} style={styles.logo} />
      <Image source={require('../assets/splash.png')} style={styles.backgroundImage} />
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    width: 200,
    height: 100,
    resizeMode: 'contain',
    position: 'absolute',
    zIndex: 2,
  },
  backgroundImage: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    opacity: 0.3, 
    zIndex: 1,
  },
});

export default SplashScreen;
