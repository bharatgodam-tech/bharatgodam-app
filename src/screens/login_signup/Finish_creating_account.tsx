import { View, Text, StyleSheet } from 'react-native';
import React, { useState } from 'react';
import { RadioButton } from 'react-native-paper';
import { useDispatch } from 'react-redux';
import AsyncStorage from '@react-native-async-storage/async-storage';
import HeaderComponent from '../../components/Header';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import CustomButton from '../../components/CustomButton';
import CustomInputText from '../../components/CustomInputText';
import textStyles from '../../components/textStyles';
import { authApi } from '../../service/api';
import { updateLoggedIn, setRole, setToken } from '../../redux/slices/user';
import CustomModal from '../../components/LoadingModal';

const Register = ({ route }) => {
    const { mobile, token } = route?.params;
    const [isVisible, setisVisible] = useState<boolean>(false);
    const navigation = useNavigation<NavigationProp<Record<string, object>>>();
    const dispatch = useDispatch();
    const [checked, setChecked] = useState('');
    const [fname, setFname] = useState('');
    const [lname, setLname] = useState('');
    const [btnColor, setBtncolor] = useState<string>('gray');

    const allFieldsFilled = (lname !== '') && (fname !== '') && (checked !== '');

    const handleCreateAccount = async () => {
        try {
            setisVisible(true)
            if (checked === 'Farmer/FPO/Trader') {
                const response = await authApi.CREATE_FARMER_WITH_PHONE(fname, lname, token);
                console.log(response.data.token)
                navigation.navigate('SelectRole', { token: response.data.token, nav: 'email' })
            } else {
                const response = await authApi.CREATE_ACCOUNT_WITH_PHONE(fname, lname, checked, token);
                if (response.data) {
                    console.log(response.data, 14);

                    // Store the response data in AsyncStorage
                    await AsyncStorage.setItem('responseData', JSON.stringify(response.data));

                    // Update the login status and role in Redux
                    dispatch(updateLoggedIn(true));
                    dispatch(setRole(checked));
                    // dispatch(setToken(token))

                    // If account creation is successful, navigate to the next screen
                    // if (checked === 'Farmer/FPO/Trader') {
                    //     navigation.navigate('SelectRole', {});
                    // } else if (checked === 'Warehouse owner') {
                    //     navigation.navigate('Dashboard', { variant: 'owner' });
                    // }
                }
            }
        } catch (error) {
            // Handle error if account creation fails
            console.error('Account creation failed:', error);
        } finally { setisVisible(false) }
    };

    return (
        <View style={styles.container}>
            <HeaderComponent title='Finish creating account' />
            <View style={styles.inputContainer}>
                <CustomInputText PlaceHolder='First Name' onTextChange={text => setFname(text)} />
                <View style={styles.inputSeparator}></View>
                <CustomInputText PlaceHolder='Last Name' onTextChange={text => setLname(text)} />
            </View>
            <View style={{ marginHorizontal: 10 }}>
                <View style={styles.phoneContainer}>
                    <Text style={[styles.countryCode, textStyles.headingH8]}>+91</Text>
                    <View style={styles.separator1} />
                    <View style={styles.inputContainer1}>
                        <Text style={[textStyles.bodyB4]}>Phone number</Text>
                        <Text style={[textStyles.headingH8, { color: '#222222' }]}>{mobile}</Text>
                    </View>
                </View>
            </View>
            <View style={styles.professionTextContainer}>
                <Text style={styles.professionText}>Select a profession</Text>
            </View>
            <View style={styles.radioButtonsContainer}>
                <View style={styles.radioButton}>
                    <RadioButton
                        value='Farmer/FPO/Trader'
                        status={checked === 'Farmer/FPO/Trader' ? 'checked' : 'unchecked'}
                        onPress={() => setChecked('Farmer/FPO/Trader')}
                    />
                    <Text style={styles.radioButtonText}>Farmer/FPO/Trader</Text>
                </View>
                <View style={styles.radioButton}>
                    <RadioButton
                        value='Warehouse owner'
                        status={checked === 'Warehouse owner' ? 'checked' : 'unchecked'}
                        onPress={() => setChecked('Warehouse owner')}
                    />
                    <Text style={styles.radioButtonText}>Warehouse owner</Text>
                </View>
                <View style={styles.radioButton}>
                    <RadioButton
                        value='Pledge'
                        status={checked === 'Pledge' ? 'checked' : 'unchecked'}
                        onPress={() => setChecked('Pledge')}
                    />
                    <Text style={styles.radioButtonText}>Pledge</Text>
                </View>
                <View style={styles.buttonContainer}>
                    <CustomButton
                        role='iButton'
                        text='Register'
                        txtcolor='#FFFFFF'
                        bgcolor='#0C447D'
                        borderColor='#0C447D'
                        onPress={handleCreateAccount}
                        disabled={!allFieldsFilled}
                    />
                </View>
            </View>
            <CustomModal isVisible={isVisible} setIsVisible={setisVisible} />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'white',
    },
    countryCode: {
        fontSize: 16,
        marginHorizontal: 8,
        color: '#1C1C1C',
    },
    separator1: {
        borderLeftWidth: 1,
        height: '100%',
        borderColor: '#707371',
        marginHorizontal: 9,
    },
    inputContainer: {
        margin: "3%",
        borderWidth: 1,
        borderColor: '#707371',
        borderRadius: 7,
    },
    inputContainer1: {
        gap: 5,
        padding: "2%",
    },
    inputSeparator: {
        borderTopWidth: 1,
        borderColor: '#707371',
        width: "100%",
    },
    professionTextContainer: {
        padding: "4%",
    },
    professionText: {
        fontWeight: "bold",
        color: '#1C1C1C',
        fontSize: 15,
    },
    radioButtonsContainer: {
        padding: '1%',
    },
    radioButton: {
        flexDirection: "row",
        alignItems: "center",
    },
    radioButtonText: {
        fontSize: 18,
        fontWeight: "600",
        color: '#1C1C1C',
    },
    buttonContainer: {
        padding: 10,
        paddingTop: 15,
    },
    phoneContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        borderRadius: 7,
        borderWidth: 1,
        borderColor: 'gray',
    },
});

export default Register;
