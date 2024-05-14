import { Dimensions, StyleSheet, Text, TextStyle, TouchableOpacity, View } from 'react-native'
import React from 'react'

const { width, height } = Dimensions.get('window');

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
}

const CustomButton: React.FC<CustomButtonProps> = ({ text, onPress, bgcolor, txtcolor, marginT, marginB, borderColor, role, component: Component }) => {
    return (
        <TouchableOpacity style={[styles.container, { backgroundColor: bgcolor, marginTop: marginT, marginBottom: marginB, borderColor: borderColor }]} onPress={onPress}>
            {Component && <Component />}
            <Text style={[styles.text, { color: txtcolor }]}>{text}{(() => {
                if (role == 'phone') {
                    return " with mobile number";
                }
                if (role == 'iButton') {
                    return "";
                }
                else {
                    return " with email";
                }
            })()}</Text>
        </TouchableOpacity>
    )
}

export default CustomButton;

const styles = StyleSheet.create({
    container: {
        width: width * 0.9111111111111111,
        height: height * 0.06,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 8,
        borderWidth: 1,
        // opacity: 1,
    },
    text: {
        fontFamily: 'Poppins',
        fontSize: height * 0.02,
        fontWeight: 'bold',
        lineHeight: 19.2,
        textAlign: 'center',
        color: '#626262',
    } as TextStyle,
})