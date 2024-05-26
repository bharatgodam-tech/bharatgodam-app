import { View, Text, TouchableOpacity, TextInput, StyleSheet } from 'react-native'
import React, { useState } from 'react'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import { NavigationProp, useNavigation } from '@react-navigation/native'
import HeaderComponent from '../../components/Header'
import PhoneInput from '../../components/PhoneInput'
import Ionicons from 'react-native-vector-icons/Ionicons'
import CustomButton from '../../components/CustomButton'
import Email from '../../assets/Email'
import IEmail from '../../assets/Email'
import Google from '../../assets/Google'
import Layout from '../../layouts/layout'

const Home = () => {
    const [countryCode, setcountryCode] = useState('+91')
    const [mobile, setMobile] = useState<string>("")
    const navigation = useNavigation<NavigationProp<Record<string, object>>>();

    return (
        <Layout>
        <View style={styles.container}>
            <SafeAreaProvider>
                <HeaderComponent title='Log in' />
                <PhoneInput />
                <View style={styles.infoTextContainer}>
                    <Text style={styles.infoText}>OTP will be send to confirm your mobile number</Text>
                </View>
                <View style={styles.buttonContainer}>
                    <CustomButton role='iButton' text='Continue' txtcolor='#FFFFFF' bgcolor='#0C447D' borderColor='#0C447D' onPress={() => navigation.navigate('VerifyMob', {})} />
                </View>
                <View style={styles.signUpContainer}>
                    <Text style={styles.signUpText}>Don’t have an account? </Text>
                    <TouchableOpacity onPress={() => navigation.navigate('SignupMob', {})}>
                        <Text style={styles.signUpLink}>Sign up</Text>
                    </TouchableOpacity>
                </View>
                <View style={styles.separatorContainer}>
                    <View style={styles.separator} />
                    <Text style={styles.separatorText}>or continue with</Text>
                    <View style={styles.separator} />
                </View>
                <View style={styles.socialButtonContainer}>
                    <CustomButton role='iButton' text='   Email' borderColor='#0A3664' txtcolor='#1C1C1C' onPress={() => navigation.navigate('LoginEmail', {})} component={() => <IEmail />} />
                    <CustomButton role='iButton' text='   Google' borderColor='#0A3664' txtcolor='#1C1C1C' component={() => <Google />} />
                </View>
            </SafeAreaProvider>
        </View>
        </Layout>

    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "white",
        alignItems: "center"
    },
    infoTextContainer: {
        padding: 8
    },
    infoText: {
        fontSize: 14,
        color: "black",
        fontWeight: '400'
    },
    buttonContainer: {
        padding: 10
    },
    signUpContainer: {
        flexDirection: 'row',
        justifyContent: 'flex-start',
        marginTop: 5,
        marginLeft: 7
    },
    signUpText: {
        fontSize: 14,
        color: '#1C1C1C'
    },
    signUpLink: {
        fontSize: 14,
        color: '#0C447D',
        textDecorationLine: 'underline'
    },
    separatorContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: '10%'
    },
    separator: {
        borderWidth: 0.2,
        flex: 1,
        height: 1,
        borderColor: '#D3D3D3'
    },
    separatorText: {
        fontSize: 17
    },
    socialButtonContainer: {
        flexDirection: 'column',
        alignItems: 'center',
        marginTop: '9%',
        justifyContent: "center",
        gap: 20
    }
});

export default Home
