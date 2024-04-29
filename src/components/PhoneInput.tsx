import React, { useState } from 'react';
import { View, TextInput, StyleSheet, Text } from 'react-native';

interface PhoneInputProps {
  onPhoneNumberChange?: (phoneNumber: string) => void;
}

const PhoneInput: React.FC<PhoneInputProps> = ({ onPhoneNumberChange }) => {
  const [phoneNumber, setPhoneNumber] = useState('');

  const handlePhoneNumberChange = (text: string) => {
    // Remove non-numeric characters from the input
    const formattedPhoneNumber = text.replace(/[^\d]/g, '');

    // Limit input to 10 digits
    if (formattedPhoneNumber.length <= 10) {
      setPhoneNumber(formattedPhoneNumber);
    //   onPhoneNumberChange(formattedPhoneNumber); // Notify parent component of the phone number change
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.phoneContainer}>
        <Text style={styles.countryCode}>+91</Text>
        <View style={styles.separator} />
        <TextInput
          style={styles.input}
          placeholder="Phone Number"
          placeholderTextColor="gray"
          keyboardType="phone-pad"
          onChangeText={handlePhoneNumberChange}
          value={phoneNumber}
          maxLength={10}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    marginVertical:15
  },
  phoneContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius:12,
    borderWidth: 1,
    borderColor: 'gray',
    paddingBottom: 8,
  },
  countryCode: {
    fontSize: 16,
    marginHorizontal: 8,
  },
  separator: {
    width: 1,
    height: '100%',
    backgroundColor: 'gray',
    marginHorizontal:8 ,
  },
  input: {
    flex: 1,
    fontSize: 16,
    paddingVertical: 8,
  },
});

export default PhoneInput;
