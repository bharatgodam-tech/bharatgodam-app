import { Dimensions, StyleSheet, Text, TextStyle, TouchableOpacity, View } from 'react-native'
import React from 'react'

const { width, height } = Dimensions.get('window');

interface CustomButtonProps {
    text: string;
    onPress?: () => void;
    bgcolor: string
    txtcolor: string
}

const CustomButton: React.FC<CustomButtonProps> = ({ text, onPress, bgcolor, txtcolor }) => {
    return (
        <TouchableOpacity style={[styles.container, { backgroundColor: bgcolor }]} onPress={onPress}>
            <Text style={[styles.text, { color: txtcolor }]}>{text}</Text>
        </TouchableOpacity>
    )
}

export default CustomButton;

const styles = StyleSheet.create({
    container: {
        width: width * 0.9,
        height: height * 0.08,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#909090',
        opacity: 1,
    },
    text: {
        fontFamily: 'Poppins',
        fontSize: 16,
        fontWeight: 'bold',
        lineHeight: 19.2,
        textAlign: 'center',
        color: '#626262',
    } as TextStyle,
})