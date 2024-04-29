import { View, Text, TouchableOpacity, TextInput, StyleSheet } from 'react-native'
import React, { useState } from 'react'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import { NavigationProp, useNavigation } from '@react-navigation/native'
import HeaderComponent from '../../components/Header'
import PhoneInput from '../../components/PhoneInput'
import Ionicons from 'react-native-vector-icons/Ionicons'
import CustomButton from '../../components/CustomButton'
import Email from '../../assets/Email'
import Google from '../../assets/Google'
import IEmail from '../../assets/Email'




const Home = () => {
    const [countryCode, setcountryCode] = useState('+91')
    const [mobile, setMobile] = useState<string>("")
    const navigation = useNavigation<NavigationProp<Record<string, object>>>();


    return (
        <View style={{ backgroundColor: "#fff", flex: 1, alignItems: "center" }}>

            <SafeAreaProvider>
                <View style={styles.container}>
                    <HeaderComponent title='Create An Account' />
                    <PhoneInput />
                    <View style={{ padding: 8, paddingHorizontal: 15 }}>
                        <Text style={{ fontSize: 14, lineHeight: 21, color: "black", fontWeight: '400' }}>OTP will be send to confirm your mobile number</Text>
                    </View>
                    <View style={{ padding: 10 }}>
                        <CustomButton role='iButton' text='Continue' bgcolor='#0C447D' txtcolor='#FFFFFF' borderColor='#0C447D' onPress={() => navigation.navigate('LoginOTP', {})} />
                    </View>
                    <View style={{ flexDirection: 'row', justifyContent: 'flex-start', marginTop: 5, marginLeft: 7 }}>
                        <Text style={{ fontSize: 14, color: '#1C1C1C' }}>Already have an account? </Text>
                        <TouchableOpacity onPress={() => { }}>
                            <Text style={{ fontSize: 14, color: '#0C447D', textDecorationLine: 'underline' }}>Login</Text>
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
                                borderWidth: 0.2,
                                flex: 1,
                                height: 1,
                                borderColor: '#D3D3D3'
                            }}
                        />
                        <Text style={{ fontSize: 17 }}>or continue with</Text>
                        <View
                            style={{
                                borderWidth: 0.2,
                                flex: 1,
                                height: 1,
                                borderColor: '#D3D3D3'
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

                        <CustomButton role='iButton' text='   Email' borderColor='#0A3664' txtcolor='#1C1C1C' onPress={() => navigation.navigate('SignupEmail', {})} component={() => <IEmail />} />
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