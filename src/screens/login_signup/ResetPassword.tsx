import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import HeaderComponent from '../../components/Header';
import EmailInput from '../../components/EmailInput';
import CustomButton from '../../components/CustomButton';
import textStyles from '../../components/textStyles';

const ResetPassword = () => {
    const [countryCode, setCountryCode] = useState('+91');
    const [mobile, setMobile] = useState('');
    const navigation = useNavigation<NavigationProp<Record<string, object>>>();

    return (
        <View style={styles.container}>
            <SafeAreaProvider>
                <HeaderComponent title='Reset password' />
                <View style={styles.descriptionContainer}>
                    <Text style={[textStyles.bodyB3, styles.descriptionText]}>
                        Enter your email address, we will send you a confirmation code.
                    </Text>
                </View>
                <EmailInput />
                <View style={styles.buttonContainer}>
                    <CustomButton role='iButton' text='Send' txtcolor='#FFFFFF' bgcolor='#0C447D' borderColor='#0C447D' onPress={() => navigation.navigate('ResetOtp', {})} />
                </View>
            </SafeAreaProvider>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'white',
        alignItems: 'center',
    },
    descriptionContainer: {
        flexDirection: 'row',
        justifyContent: 'flex-start',
        marginBottom: 24,
    },
    descriptionText: {
        color: '#1C1C1C',
    },
    buttonContainer: {
        marginTop: 24,
    },
});

export default ResetPassword;
