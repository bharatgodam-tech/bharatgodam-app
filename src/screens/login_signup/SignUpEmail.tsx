import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import React, { useState } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import HeaderComponent from '../../components/Header';
import EmailInput from '../../components/EmailInput';
import CustomButton from '../../components/CustomButton';
import Google from '../../assets/Google';
import IPhone from '../../assets/Phone';
import textStyles from '../../components/textStyles';

const Home = () => {
    const [countryCode, setCountryCode] = useState('+91');
    const [mobile, setMobile] = useState<string>('');
    const navigation = useNavigation<NavigationProp<Record<string, object>>>();

    return (
        <View style={styles.container}>
            <SafeAreaProvider>
                <View style={styles.innerContainer}>
                    <HeaderComponent title='Create An Account' />
                    <View style={styles.inputContainer}>
                        <EmailInput />
                    </View>
                    <View style={styles.verificationTextContainer}>
                        <Text style={[textStyles.bodyB3, styles.verificationText]}>
                            Verification code will be sent to confirm your mobile number
                        </Text>
                    </View>
                    <View style={styles.buttonContainer}>
                        <CustomButton
                            role='iButton'
                            text='Continue'
                            txtcolor='#FFFFFF'
                            bgcolor='#0C447D'
                            borderColor='#0C447D'
                            onPress={() => navigation.navigate('VerifyEmail', {})}
                        />
                    </View>
                    <View style={styles.loginContainer}>
                        <Text style={[textStyles.bodyB3, styles.loginText]}>
                            Already have an account?
                        </Text>
                        <TouchableOpacity onPress={() => navigation.navigate('LoginEmail', {})}>
                            <Text style={textStyles.buttonTextUnderline}>Log in</Text>
                        </TouchableOpacity>
                    </View>
                    <View style={styles.dividerContainer}>
                        <View style={styles.divider} />
                        <Text style={[textStyles.bodyB3, styles.dividerText]}>or continue with</Text>
                        <View style={styles.divider} />
                    </View>
                    <View style={styles.socialButtonsContainer}>
                        <CustomButton
                            role='iButton'
                            text='   Mobile number'
                            borderColor='#0A3664'
                            txtcolor='#1C1C1C'
                            onPress={() => navigation.navigate('SignupMob', {})}
                            component={() => <IPhone />}
                        />
                        <CustomButton
                            role='iButton'
                            text='   Google'
                            borderColor='#0A3664'
                            txtcolor='#1C1C1C'
                            component={() => <Google />}
                        />
                    </View>
                </View>
            </SafeAreaProvider>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#fff',
        flex: 1,
        alignItems: 'center',
    },
    innerContainer: {
        flex: 1,
        backgroundColor: 'white',
    },
    inputContainer: {
        paddingHorizontal: 14,
        paddingBottom: 10,
    },
    verificationTextContainer: {
        paddingHorizontal: 14,
        paddingBottom: 10,
    },
    verificationText: {
        color: 'black',
    },
    buttonContainer: {
        padding: 10,
    },
    loginContainer: {
        flexDirection: 'row',
        justifyContent: 'flex-start',
        marginTop: 5,
        marginLeft: 10,
    },
    loginText: {
        color: '#1c1c1c',
    },
    dividerContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 15,
        marginTop: '10%',
    },
    divider: {
        borderWidth: 0.2,
        flex: 1,
        height: 1,
        borderColor: '#D3D3D3',
    },
    dividerText: {
        color: '#1C1C1C',
    },
    socialButtonsContainer: {
        flexDirection: 'column',
        alignItems: 'center',
        gap: 20,
        marginTop: '9%',
        justifyContent: 'center',
    },
});

export default Home;
