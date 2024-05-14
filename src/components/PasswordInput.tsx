import React, { useState } from 'react';
import { View, TextInput, StyleSheet, Text } from 'react-native';
import { TouchableOpacity } from 'react-native-gesture-handler';
import EyeOff from '../assets/EyeOff';

interface PhoneInputProps {
    onPhoneNumberChange?: (phoneNumber: string) => void;
}

const PasswordInput: React.FC<PhoneInputProps> = ({ onPhoneNumberChange }) => {
    const [phoneNumber, setPhoneNumber] = useState('');
    const [secureText, setSecureText] = useState(true);

    // const handlePhoneNumberChange = (text: string) => {
    //     // Remove non-numeric characters from the input
    //     // const formattedPhoneNumber = text.replace(/[^\d]/g, '');

    //     // Limit input to 10 digits
    //     // if (formattedPhoneNumber.length <= 10) {
    //     //     setPhoneNumber(formattedPhoneNumber);
    //     //     //   onPhoneNumberChange(formattedPhoneNumber); // Notify parent component of the phone number change
    //     // }
    // };

    return (
        <View style={styles.container}>
            <View style={styles.phoneContainer}>
                <TextInput
                    style={styles.input}
                    placeholder="Password"
                    placeholderTextColor="gray"
                    // keyboardType="phone-pad"
                    secureTextEntry={secureText}
                    onChangeText={text => setPhoneNumber(text)}
                    value={phoneNumber}
                />
                <TouchableOpacity style={{ marginRight: 10 }} onPressIn={() => setSecureText(false)} onPressOut={() => setSecureText(true)}>
                    <EyeOff />
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 10,
        marginVertical: 10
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
        fontSize: 14,
        paddingHorizontal: 10,
        paddingVertical: 8,
        color: '#707371'
    },
});

export default PasswordInput;
