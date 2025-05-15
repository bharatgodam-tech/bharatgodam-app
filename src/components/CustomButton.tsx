import React from 'react';
import {useTranslation} from 'react-i18next';
import {
  Dimensions,
  StyleSheet,
  Text,
  TextStyle,
  TouchableOpacity,
} from 'react-native';
import ButtonLoader from './ButtonLoader';

const {width, height} = Dimensions.get('window');

interface CustomButtonProps {
  text?: string;
  onPress?: () => void;
  bgcolor?: string;
  borderColor?: string;
  txtcolor?: string;
  marginT?: number;
  marginB?: number;
  role?: string;
  component?: React.FC;
  disabled?: boolean;
  loading?: boolean;
}

const CustomButton: React.FC<CustomButtonProps> = ({
  text,
  onPress,
  bgcolor,
  txtcolor,
  marginT,
  marginB,
  borderColor,
  role,
  component: Component,
  disabled,
  loading = false
}) => {
  const {t} = useTranslation();
  return (
    <TouchableOpacity
      style={[
        styles.container,
        {
          backgroundColor: bgcolor,
          marginTop: marginT,
          marginBottom: marginB,
          borderColor: borderColor,
        },
        (disabled || loading) && styles.disabledContainer,
      ]}
      onPress={disabled || loading ? undefined : onPress}
      disabled={disabled || loading}>
      {Component && <Component />}
      {loading && <ButtonLoader loading={disabled || loading} />}
      <Text
        style={[
          styles.text,
          {color: txtcolor},
          (disabled || loading) && styles.disabledText,
        ]}>
        {t(text || '')}
        {(() => {
          if (role === 'phone') {
            return t(' with mobile number');
          }
          if (role === 'iButton') {
            return '';
          } else {
            return t(' with email');
          }
        })()}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    width: width * 0.91,
    height: height * 0.06,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    borderWidth: 1,
  },
  disabledContainer: {
    backgroundColor: '#989E9A',
    borderColor: '#989E9A',
  },
  text: {
    fontFamily: 'Poppins',
    fontSize: 18,
    fontWeight: 'bold',
    lineHeight: 19.2,
    textAlign: 'center',
    color: '#626262',
    padding:5
  } as TextStyle,
  disabledText: {
    color: 'black',
  },
});

export default CustomButton;
