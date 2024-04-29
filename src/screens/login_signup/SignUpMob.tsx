import { View, Text, TouchableOpacity, TextInput, StyleSheet } from 'react-native'
import React, { useState } from 'react'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import { NavigationProp, useNavigation } from '@react-navigation/native'
import HeaderComponent from '../../components/Header'
import PhoneInput from '../../components/PhoneInput'
import Ionicons from 'react-native-vector-icons/Ionicons'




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
                    <View style={{ padding: 8 }}>
                        <Text style={{ fontSize: 18, color: "black", fontWeight: '400' }}>OTP will be sent to confirm your Mobile Number.</Text>
                    </View>
                    <View style={{ padding: 10 }}>
                        <TouchableOpacity onPress={() => {
                            navigation.navigate('LoginOTP', {})
                        }} style={{ backgroundColor: "#0C447D", paddingVertical: 10, borderRadius: 10 }}>
                            <Text style={{ color: "white", textAlign: "center", fontSize: 22, fontWeight: "bold" }}>Continue</Text>
                        </TouchableOpacity>
                    </View>
                    <View style={{ flexDirection: 'row', justifyContent: 'flex-start', marginTop: 5, marginLeft: 7 }}>
                        <Text style={{ fontSize: 16, color: 'gray' }}>Already have an account? </Text>
                        <TouchableOpacity onPress={() => { }}>
                            <Text style={{ fontSize: 16, color: '#0C447D', textDecorationLine: 'underline' }}>Login</Text>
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
                            // marginTop: '1%',
                            justifyContent: "center"
                        }}
                    >
                        <TouchableOpacity
                            onPress={() => { }}
                            style={{
                                flexDirection: 'row',
                                alignItems: 'center',
                                gap: 10,
                                width: "90%",
                                height: "18%",
                                borderRadius: 10,
                                justifyContent: "center",
                                borderWidth: 2,
                                borderColor: "blue"
                            }}
                        >
                            <Ionicons name='mail' size={25} color={"black"} />
                            <Text style={{ fontSize: 18 }}> Email</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            onPress={() => { }}
                            style={{
                                flexDirection: 'row',
                                alignItems: 'center',
                                gap: 10,
                                width: "90%",
                                height: "18%",
                                borderRadius: 10,
                                justifyContent: "center",
                                borderWidth: 2,
                                borderColor: "blue"
                            }}
                        >
                            <Ionicons name='logo-google' size={25} color={"black"} />
                            <Text style={{ fontSize: 18 }}> Google</Text>
                        </TouchableOpacity>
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