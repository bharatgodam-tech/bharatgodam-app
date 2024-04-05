import React from 'react';
import { View, StyleSheet, Text, TextStyle, TouchableOpacity } from 'react-native';
import LoginBtn from '../../components/LoginBtn';

const LoginMain: React.FC = () => {
    return (
        <>
            <View style={styles.container}>
                <Text style={[styles.text, { top: 84 }]}>Log in as</Text>
                <LoginBtn top={140} imageUrl={require("../../assets/Vector.png")} text={"Farmer/Trader"} navigate={'LoginMob'} />
                <LoginBtn top={248} imageUrl={require('../../assets/Vector.png')} text={"Warehouse owner"} navigate={'LoginMob'} />
                <LoginBtn top={356} imageUrl={require("../../assets/Vector.png")} text={"Bank employee"} navigate={'LoginMob'} />
            </View>
            <View style={[{ flexDirection: 'row' }]}>
                <Text style={[styles.signup, { top: 470, left: 16 }]}>Don’t have an account?</Text >
                <Text style={[styles.signup, { top: 470, left: 178, textDecorationLine: 'underline' }]}>{'Sign up'}</Text >
            </View>
        </>
    );
};


const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    text: {
        position: 'absolute',
        marginLeft: '5%',
        fontFamily: 'Poppins',
        fontSize: 20,
        fontWeight: 'bold',
        lineHeight: 24,
        textAlign: 'center',
        color: '#626262',
    } as TextStyle,
    signup: {
        position: 'absolute',
        fontFamily: 'Noto Serif',
        fontSize: 14,
        fontWeight: 'bold',
        lineHeight: 14,
        textAlign: 'center',
        color: '#626262',
    } as TextStyle,
});

export default LoginMain;