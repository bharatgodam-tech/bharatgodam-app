import React, { useState } from 'react';
import { View, TextInput, StyleSheet, Text, Alert } from 'react-native';
import { TouchableOpacity } from 'react-native-gesture-handler';
import EyeOff from '../assets/EyeOff';
import textStyles from './textStyles';
import Eye from '../assets/Eye';

interface PhoneInputProps {
    onTextChange?: (text: string) => void;
    PlaceHolder?: string;
}

const PasswordInput: React.FC<PhoneInputProps> = ({ onTextChange, PlaceHolder }) => {
   
    
    const [text, setText] = useState('');
    const [Border, setBorder] = useState('gray');
    const [phoneNumber, setPhoneNumber] = useState('');
    const [secureText, setSecureText] = useState(true);

    const handleTextChange = (input: string) => {
        setBorder('gray')
        if(input.length<6){
            setBorder('red')
        }
        setText(input);
        if (onTextChange && input.length>=5) {
            onTextChange(input); // Notify parent component of the text change
        }
    };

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
            <View style={[styles.phoneContainer,{borderColor:Border}]}>
                <TextInput
                    style={[styles.input, textStyles.bodyB3]}
                    placeholder={PlaceHolder || "Password" }//"Password"
                    placeholderTextColor='#696969'
                    secureTextEntry={secureText}
                    onChangeText={handleTextChange}
                    value={text}
                />
                <TouchableOpacity style={{ marginRight: 10 }} onPress={() => setSecureText(!secureText)}>
                    {secureText?<EyeOff /> : <Eye/>}
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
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
        paddingVertical: 12,
        color: '#707371'
    },
});

export default PasswordInput;
