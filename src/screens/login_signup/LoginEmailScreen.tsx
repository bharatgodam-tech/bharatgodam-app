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




const Home = () => {
    const [countryCode, setcountryCode] = useState('+91')
    const [mobile, setMobile] = useState<string>("")
    const navigation = useNavigation<NavigationProp<Record<string, object>>>();


    return (
        <View style={{ backgroundColor: "#fff", flex: 1, alignItems: "center" }}>

            <SafeAreaProvider>
                <View style={styles.container}>
                    <HeaderComponent title='Log in' />
                    <EmailInput />
                    <PasswordInput />
                    <TouchableOpacity style={{ padding: 8 }} onPress={() => navigation.navigate('ResetPassword', {})}>
                        <Text style={{ fontSize: 14, lineHeight: 14, color: "#0C447D", fontWeight: '600', textDecorationLine: 'underline' }}>Forgot password?</Text>
                    </TouchableOpacity>
                    <View style={{ padding: 10 }}>
                        <CustomButton role='iButton' text='Log in' txtcolor='#FFFFFF' bgcolor='#0C447D' borderColor='#0C447D' onPress={() => navigation.navigate('Home', {})} />
                    </View>
                    <View style={{ flexDirection: 'row', justifyContent: 'flex-start', marginTop: 5, marginLeft: 7 }}>
                        <Text style={{ fontSize: 14, color: '#1C1C1C' }}>Don’t have an account? </Text>
                        <TouchableOpacity onPress={() => navigation.navigate('SignupEmail', {})}>
                            <Text style={{ fontSize: 14, color: '#0C447D', textDecorationLine: 'underline' }}>Sign up</Text>
                        </TouchableOpacity>
                    </View>


                    <View
                        style={{
                            flexDirection: 'row',
                            alignItems: 'center',
                            gap: 15,
                            marginTop: '10%'
                        }}
                    >
                        <View
                            style={{
                                borderTopWidth: 1,
                                flex: 1,
                                height: 1,
                                borderColor: '#E0E1E1'
                            }}
                        />
                        <Text style={{ fontSize: 14 }}>or continue with</Text>
                        <View
                            style={{
                                borderTopWidth: 1,
                                flex: 1,
                                height: 1,
                                borderColor: '#E0E1E1'
                            }}
                        />
                    </View>
                    <View
                        style={{
                            flexDirection: 'column',
                            alignItems: 'center',
                            gap: 20,
                            marginTop: '9%',
                            justifyContent: "center"
                        }}
                    >

                        <CustomButton role='iButton' text='   Mobile number' borderColor='#0A3664' txtcolor='#1C1C1C' onPress={() => navigation.navigate('LoginMob', {})} component={() => <IPhone />} />
                        <CustomButton role='iButton' text='   Google' borderColor='#0A3664' txtcolor='#1C1C1C' component={() =>
                            <Google />
                        } />
                    </View>
                </View>

            </SafeAreaProvider>

        </View>
    )
}
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "white",
    },
    header: {
        fontSize: 38,
        fontWeight: "bold",
        letterSpacing: 1,
    },
    input_field: {
        fontSize: 18,
        letterSpacing: 1,
        marginLeft: 9,
        paddingVertical: 20,
    },
    country_field: {
        fontSize: 20,
        textAlign: "center",
        fontWeight: "bold",
        paddingHorizontal: 10,
    }
})

export default Home