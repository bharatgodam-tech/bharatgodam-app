import React, { useRef, useState } from 'react';
import { View, TextInput, StyleSheet, Text, TouchableOpacity } from 'react-native';
import textStyles from './textStyles';

interface PhoneInputProps {
    onPhoneNumberChange?: (phoneNumber: string) => void;
    PlaceHolder?: string;
    component?: React.FC;
}

const CustomInputText: React.FC<PhoneInputProps> = ({ onPhoneNumberChange, component: Component, PlaceHolder }) => {
    const [phoneNumber, setPhoneNumber] = useState('');
    const [isFocus, setIsFocused] = useState(false);
    const inputRef = useRef<TextInput>(null);

    // const handlePhoneNumberChange = (text: string) => {
    //     // Remove non-numeric characters from the input
    //     // const formattedPhoneNumber = text.replace(/[^\d]/g, '');

    //     // Limit input to 10 digits
    //     // if (formattedPhoneNumber.length <= 10) {
    //     //     setPhoneNumber(formattedPhoneNumber);
    //     //     //   onPhoneNumberChange(formattedPhoneNumber); // Notify parent component of the phone number change
    //     // }
    // };

    const handlePress = () => {
        // Focus the input when TouchableOpacity is pressed
        inputRef.current?.focus();
    };

    return (
        <TouchableOpacity style={styles.container} onPress={handlePress}>
            {/* <View style={styles.phoneContainer}> */}
            {Component && <Component />}
            <View style={styles.phoneContainer}>
                {phoneNumber != '' && <Text style={[textStyles.bodyB4, styles.text]} >{PlaceHolder}</Text>}
                <TextInput
                    ref={inputRef}
                    style={phoneNumber == '' ? textStyles.bodyB3 : textStyles.headingH8}
                    placeholder={PlaceHolder}
                    onFocus={() => setIsFocused(true)}
                    placeholderTextColor="gray"
                    // keyboardType="phone-pad"
                    onChangeText={text => setPhoneNumber(text)}
                    value={phoneNumber}
                />
            </View>
            {/* </View> */}
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        height: 55,
        flexDirection: 'row',
        // alignItems: 'center',
        // borderRadius: 7,
        // borderWidth: 1,
        // borderColor: 'gray',
        // paddingHorizontal: 10,
        // marginVertical: 15
    },
    phoneContainer: {
        width: '85%',
        height: '100%',
        flexDirection: 'column',
        // alignItems: 'center',
        marginLeft: 11.5,
        justifyContent: 'center'
        // justifyContent: 'space-around',
        // borderRadius: 7,
        // borderWidth: 1,
        // borderColor: 'gray',
        // backgroundColor: 'pink'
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
        // flex: 1,
        width: 'auto',
        fontSize: 14,
        lineHeight: 16.8,
        fontFamily: 'noto',
        height: 17,
        // paddingHorizontal: 10,
        // paddingVertical: 8,
        padding: 0,
        // backgroundColor: 'blue'
    },
    text: {
        fontSize: 12,
        lineHeight: 33,
        padding: 0,
        margin: 0,
        height: 25
    }
});

export default CustomInputText;
