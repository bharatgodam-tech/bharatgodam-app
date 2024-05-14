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




const ResetAndLogin = () => {
    const [countryCode, setcountryCode] = useState('+91')
    const [mobile, setMobile] = useState<string>("")
    const navigation = useNavigation<NavigationProp<Record<string, object>>>();


    return (
        <View style={{ backgroundColor: "#fff", flex: 1, alignItems: "center" }}>

            <SafeAreaProvider>
                <View style={styles.container}>
                    <HeaderComponent title='Reset password and login' />
                    <EmailInput />
                    <PasswordInput />
                    <View style={{ flexDirection: 'row', justifyContent: 'flex-start', marginTop: 0, marginBottom: 10, marginLeft: 10 }}>
                        <Text style={{ fontSize: 12, color: '#707371' }}>Use 6 or more characters</Text>
                    </View>
                    <PasswordInput />
                    <View style={{ padding: 10 }}>
                        <CustomButton role='iButton' text='Reset password and login' txtcolor='#FFFFFF' bgcolor='#0C447D' borderColor='#0C447D' onPress={() => navigation.navigate('Home', {})} />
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

export default ResetAndLogin