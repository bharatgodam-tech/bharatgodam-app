import React, {useState} from 'react';
import { useTranslation } from 'react-i18next';
import {StyleSheet, Text, TextInput, View} from 'react-native';

interface PhoneInputProps {
  onPhoneNumberChange?: (phoneNumber: string) => void;
}

const PhoneInput: React.FC<PhoneInputProps> = ({onPhoneNumberChange}) => {
  const {t} = useTranslation(); 
  const [phoneNumber, setPhoneNumber] = useState('');

  const handleTextChange = (input: string) => {
    setPhoneNumber(input);
    if (onPhoneNumberChange) {
      onPhoneNumberChange(input); // Notify parent component of the text change
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.phoneContainer}>
        <Text style={styles.countryCode}>+91</Text>
        <View style={styles.separator} />
        <TextInput
          style={styles.input}
          placeholder={t("Mobile number")}
          placeholderTextColor="gray"
          keyboardType="phone-pad"
          onChangeText={handleTextChange}
          value={phoneNumber}
          maxLength={10}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    // paddingHorizontal: 10,
    // marginVertical: 15
  },
  phoneContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 7,
    borderWidth: 1,
    borderColor: 'gray',
  },
  countryCode: {
    fontSize: 16,
    color: 'black',
    marginHorizontal: 8,
  },
  separator: {
    width: 1,
    height: '100%',
    backgroundColor: 'gray',
    marginHorizontal: 8,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: 'black',
    paddingVertical: 8,
  },
});

export default PhoneInput;
