import { View, Text, TouchableOpacity, TextInput, StyleSheet } from 'react-native'
import React, { useState } from 'react'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import { NavigationProp, useNavigation } from '@react-navigation/native'
import HeaderComponent from '../../components/Header'
import PhoneInput from '../../components/PhoneInput'
import Ionicons from 'react-native-vector-icons/Ionicons'
import CustomButton from '../../components/CustomButton'
import EmailInput from '../../components/EmailInput'
import PasswordInput from '../../components/PasswordInput'
import Google from '../../assets/Google'
import IPhone from '../../assets/Phone'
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
                <EmailInput />
                <PasswordInput />
                <TouchableOpacity style={styles.forgotPassword} onPress={() => navigation.navigate('ResetPassword', {})}>
                    <Text style={styles.forgotPasswordText}>Forgot password?</Text>
                </TouchableOpacity>
                <View style={styles.loginButton}>
                    <CustomButton role='iButton' text='Log in' txtcolor='#FFFFFF' bgcolor='#0C447D' borderColor='#0C447D' onPress={() => navigation.navigate('Home', {})} />
                </View>
                <View style={styles.signUpContainer}>
                    <Text style={styles.signUpText}>Don’t have an account? </Text>
                    <TouchableOpacity onPress={() => navigation.navigate('SignupEmail', {})}>
                        <Text style={styles.signUpLink}>Sign up</Text>
                    </TouchableOpacity>
                </View>
                <View style={styles.dividerContainer}>
                    <View style={styles.divider} />
                    <Text style={styles.dividerText}>or continue with</Text>
                    <View style={styles.divider} />
                </View>
                <View style={styles.socialButtonsContainer}>
                    <CustomButton role='iButton' text='   Mobile number' borderColor='#0A3664' txtcolor='#1C1C1C' onPress={() => navigation.navigate('LoginMob', {})} component={() => <IPhone />} />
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
    forgotPassword: {
        padding: 8
    },
    forgotPasswordText: {
        fontSize: 14,
        lineHeight: 14,
        color: "#0C447D",
        fontWeight: '600',
        textDecorationLine: 'underline'
    },
    loginButton: {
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
    dividerContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 15,
        marginTop: '10%'
    },
    divider: {
        borderTopWidth: 1,
        flex: 1,
        height: 1,
        borderColor: '#E0E1E1'
    },
    dividerText: {
        fontSize: 14
    },
    socialButtonsContainer: {
        flexDirection: 'column',
        alignItems: 'center',
        gap: 20,
        marginTop: '9%',
        justifyContent: "center"
    }
})

export default Home
