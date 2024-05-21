import { View, Text, StyleSheet } from 'react-native'
import React, { useState } from 'react'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import { NavigationProp, useNavigation } from '@react-navigation/native'
import HeaderComponent from '../../components/Header'
import EmailInput from '../../components/EmailInput'
import PasswordInput from '../../components/PasswordInput'
import CustomButton from '../../components/CustomButton'
import textStyles from '../../components/textStyles'

const ResetAndLogin = () => {
    const [countryCode, setcountryCode] = useState('+91')
    const [mobile, setMobile] = useState<string>("")
    const navigation = useNavigation<NavigationProp<Record<string, object>>>();

    return (
        <View style={styles.container}>
            <SafeAreaProvider>
                <HeaderComponent title='Reset password and login' />
                <EmailInput />
                <PasswordInput />
                <View style={styles.infoTextContainer}>
                    <Text style={styles.infoText}>Use 6 or more characters</Text>
                </View>
                <PasswordInput />
                <View style={styles.buttonContainer}>
                    <CustomButton role='iButton' text='Reset password and login' txtcolor='#FFFFFF' bgcolor='#0C447D' borderColor='#0C447D' onPress={() => navigation.navigate('Home', {})} />
                </View>
            </SafeAreaProvider>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "white",
        alignItems: "center"
    },
    infoTextContainer: {
        flexDirection: 'row',
        justifyContent: 'flex-start',
        marginBottom: 10,
        marginLeft: 10
    },
    infoText: {
        ...textStyles.bodyB4
    },
    buttonContainer: {
        padding: 10
    }
});

export default ResetAndLogin
