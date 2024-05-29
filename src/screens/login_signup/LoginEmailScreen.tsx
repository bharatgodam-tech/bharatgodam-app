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
import textStyles from '../../components/textStyles'
import CustomInputText from '../../components/CustomInputText'
import Layout from '../../layouts/layout'
import { authApi } from '../../service/api'

const Home = () => {
    const [countryCode, setcountryCode] = useState('+91')
    const [Pass, setPass] = useState<string>("")
    const [Email, setEmail] = useState<string>("")
    const [err, setErr] = useState<string | null>(null);
    const navigation = useNavigation<NavigationProp<Record<string, object>>>();

    const isValidEmail = (email: string) => {
        // Regular expression to match the pattern
        const emailPattern = /^[a-zA-Z0-9._%+-]+@([a-zA-Z0-9.-]+\.)+com$/;
        return emailPattern.test(email);
    };

    const handleValidation = (text: string) => {
        if (isValidEmail(text)) {
            setEmail(text);
            setErr(''); // Clear error message if email is valid
        } else {
            setErr('Please enter a valid email id');
        }
    };

    const handleLogin = async () => {
        // navigation.navigate('VerifyMob', { mobile: mobile })
        await authApi.LOGIN_WITH_EMAIL(Email, Pass)
            .then(response => {
                console.log(response, 99)
                if (response.data) {
                    console.log(response.data, 11)
                    // navigation.navigate('Home', {})
                    navigation.navigate('Home', { data: response.data, })
                    // navigation.navigate('VerifyMob', { token: response.data.token, mobile: mobile })
                }
            })
            .catch(error => {
                console.error(error);
            });
    };

    return (
        <Layout>
            <View style={styles.container}>
                <SafeAreaProvider>
                    <HeaderComponent title='Log in' />
                    <View style={{ gap: 24, marginHorizontal: 10 }}>
                        <View>
                            <View style={[styles.inputContainer, { borderColor: err == null || err == '' ? '#707371' : '#CC0000' }]}>
                                <CustomInputText PlaceHolder='Email' onTextChange={handleValidation} color={err == null || err == '' ? '#707371' : '#CC0000'} />
                            </View>
                            {err == null || err == '' ? null : <Text style={[textStyles.bodyB3, { color: err == null || err == '' ? 'black' : '#CC0000' }]}>
                                {err}
                            </Text>}
                        </View>
                        <PasswordInput onTextChange={text => setPass(text)} />
                    </View>
                    <TouchableOpacity style={styles.forgotPassword} onPress={() => navigation.navigate('ResetPassword', { Email })}>
                        <Text style={styles.forgotPasswordText}>Forgot password?</Text>
                    </TouchableOpacity>
                    <View style={styles.loginButton}>
                        <CustomButton role='iButton' text='Log in' txtcolor='#FFFFFF' bgcolor='#0C447D' borderColor='#0C447D' onPress={() => handleLogin()} disabled={((err != '' || err == null) || Pass == '')} />
                    </View>
                    <View style={styles.signUpContainer}>
                        <Text style={[styles.signUpText, textStyles.bodyB3]}>Don’t have an account? </Text>
                        <TouchableOpacity onPress={() => navigation.navigate('SignupEmail', {})}>
                            <Text style={[styles.signUpLink, textStyles.buttonTextUnderline]}>Sign up</Text>
                        </TouchableOpacity>
                    </View>
                    <View style={styles.dividerContainer}>
                        <View style={styles.divider} />
                        <Text style={[styles.dividerText, textStyles.bodyB3]}>or continue with</Text>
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
    inputContainer: {
        borderWidth: 1,
        borderRadius: 8,
        borderColor: '#707371'
    },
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
