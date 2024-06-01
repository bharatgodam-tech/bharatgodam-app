import { View, Text, StyleSheet } from 'react-native'
import React, { useState } from 'react'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import { NavigationProp, useNavigation } from '@react-navigation/native'
import HeaderComponent from '../../components/Header'
import EmailInput from '../../components/EmailInput'
import PasswordInput from '../../components/PasswordInput'
import CustomButton from '../../components/CustomButton'
import textStyles from '../../components/textStyles'
import CustomInputText from '../../components/CustomInputText'
import { authApi } from '../../service/api'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { setRole, updateLoggedIn } from '../../redux/slices/user'
import { useDispatch } from 'react-redux'
import CustomModal from '../../components/LoadingModal'

const ResetAndLogin = ({ route }) => {
    // const { email } = route?.params
    const { token, Email } = route?.params
    const [isVisible, setisVisible] = useState<boolean>(false);
    const [countryCode, setcountryCode] = useState('+91')
    const [Pass1, setPass1] = useState<string | null>('');
    const [Pass, setPass] = useState<string>('');
    const [email, setEmail] = useState<string>('');
    const [err, setErr] = useState<string | null>(null);
    const [mobile, setMobile] = useState<string>("")
    const dispatch = useDispatch();
    const navigation = useNavigation<NavigationProp<Record<string, object>>>();

    const isValidEmail = (email: string) => {
        // Regular expression to match the pattern
        const emailPattern = /^[a-zA-Z0-9._%+-]+@([a-zA-Z0-9.-]+\.)+com$/;
        return emailPattern.test(email);
    };

    const handleValidation = (text: string) => {
        setEmail(text);
        if (isValidEmail(text)) {
            setErr(''); // Clear error message if email is valid
        } else {
            setErr('Please enter a valid email id');
        }
    };

    const handleUpdatePassword = async () => {
        setisVisible(true)
        // navigation.navigate('VerifyMob', { mobile: mobile })
        await authApi.UPDATE_PASSWORD(Email, Pass)
            .then(async response => {
                console.log(response, 99)
                if (response.data) {

                    await AsyncStorage.setItem('responseData', JSON.stringify(response.data));

                    dispatch(updateLoggedIn(true));

                    console.log(response.data, 11)
                    const role = response.data.data.role
                    // navigation.navigate('Home', {})
                    role == 'Farmer/FPO/Trader' ? navigation.navigate('Home', {}) : role == 'Warehouse owner' ? navigation.navigate('Dashboard', { variant: 'owner' }) : null
                    // navigation.navigate('VerifyMob', { token: response.data.token, mobile: mobile })
                }
            })
            .catch(error => {
                console.error(error);
            });
        setisVisible(false)
    };

    return (
        <View style={styles.container}>
            <SafeAreaProvider>
                <HeaderComponent title='Reset password and login' />
                <View style={styles.inputContainer}>
                    <Text style={[textStyles.bodyB4, styles.text]}>Email</Text>
                    <Text style={[textStyles.headingH8, styles.text1, { color: '#222222' }]}>{Email}</Text>
                </View>
                {err == null || err == '' ? null : <Text style={[textStyles.bodyB3, styles.passs, { color: err == null || err == '' ? 'black' : '#CC0000' }]}>
                    {err}
                </Text>}
                <View style={styles.passs1}>
                    <PasswordInput onTextChange={txt => setPass(txt)} PlaceHolder='Create new password' />
                </View>
                <View style={styles.infoTextContainer}>
                    <Text style={styles.infoText}>Use 6 or more characters</Text>
                </View>
                <View style={styles.passs}>
                    <PasswordInput onTextChange={txt => setPass1(txt)} PlaceHolder='Confirm password' />
                </View>
                <View style={styles.buttonContainer}>
                    <CustomButton role='iButton' text='Reset password and login' txtcolor='#FFFFFF' bgcolor='#0C447D' borderColor='#0C447D' onPress={() => handleUpdatePassword()} disabled={(Pass == '' || Pass1 == '' || Pass != Pass1)} />
                </View>
                <CustomModal isVisible={isVisible} setIsVisible={setisVisible} />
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
    },
    inputContainer: {
        paddingHorizontal: 12,
        borderWidth: 1,
        borderRadius: 8,
        marginHorizontal: 10,
        gap: 4,
        borderColor: '#707371'
    },
    text: {
        paddingTop: "2%",
    },
    text1: {
        // paddingTop: "2%",
        paddingBottom: "2%",
    },
    passs: {
        marginHorizontal: '2.5%'
    },
    passs1: {
        marginHorizontal: '2.5%',
        marginTop: 24,
    }
});

export default ResetAndLogin
