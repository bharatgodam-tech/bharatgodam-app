import { View, Text, TextInput, StyleSheet } from 'react-native'
import React, { useState } from 'react'
import { RadioButton } from 'react-native-paper';
import HeaderComponent from '../../components/Header';
import EmailInput from '../../components/EmailInput';
import PasswordInput from '../../components/PasswordInput';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import CustomButton from '../../components/CustomButton';
import CustomInputText from '../../components/CustomInputText';
import textStyles from '../../components/textStyles';

const FinishWithEmail = ({ route }) => {
    const { email } = route?.params
    console.log(email)
    const navigation = useNavigation<NavigationProp<Record<string, object>>>();
    const [checked, setChecked] = React.useState('');
    const [fname, setFname] = React.useState('');
    const [lname, setLname] = React.useState('');
    const [pass, setpass] = React.useState('');
    const [btnColor, setBtncolor] = useState<string>('gray');


    const allFieldsFilled = (pass !== '') && (lname !== '') && (fname !== '') && (checked !== '');


    return (
        <View style={styles.container}>
            <HeaderComponent title='Finish creating account' />
            <View style={styles.inputContainer}>
                <CustomInputText PlaceHolder='First Name' onTextChange={text => setFname(text)} />
                {/* <TextInput
                    style={styles.input}
                    placeholder='First Name'
                /> */}
                <View style={styles.inputSeparator}></View>
                <CustomInputText PlaceHolder='Last Name' onTextChange={text => setLname(text)} />
                {/* <TextInput
                    style={styles.input}
                    placeholder='Last Name'
                /> */}
            </View>
            <View style={{}}>
                {/* <TouchableOpacity style={styles.container} onPress={handlePress}> */}
                {/* {Component && <Component />} */}
                <View style={[styles.inputContainer, styles.eml]}>
                    <Text style={[textStyles.bodyB4, styles.text]}>{'Email'}</Text>
                    <Text style={[textStyles.headingH8, { color: '#222222' }]}>{email}</Text>
                </View>
                {/* </TouchableOpacity> */}
            </View>
            <View style={[styles.EmailContainer, { marginTop: 12 }]}>
                <PasswordInput onTextChange={text => setpass(text)} />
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
                        value='Warehouse Owner/WSP'
                        status={checked === 'Warehouse Owner/WSP' ? 'checked' : 'unchecked'}
                        onPress={() => setChecked('Warehouse Owner/WSP')}
                    />
                    <Text style={styles.radioButtonText}>Warehouse Owner/WSP</Text>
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
                    <CustomButton role='iButton' text='Register' txtcolor='#FFFFFF' bgcolor='#0C447D' borderColor='#0C447D' onPress={() => checked == 'Farmer/FPO/Trader' ? navigation.navigate('SelectRole', {}) : checked == 'Warehouse Owner/WSP' ? navigation.navigate('Warehouse', {}) : null} disabled={!allFieldsFilled} />
                </View>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'white',
    },
    inputContainer: {
        margin: "3%",
        borderWidth: 1,
        borderRadius: 7,
    },
    EmailContainer: {

        height: 55,
        // flexDirection: 'row',
        paddingHorizontal: 10,
    },
    input: {
        padding: "2%",
    },
    eml: {
        paddingLeft: 12,
        padding: "2%",
    },
    inputSeparator: {
        borderTopWidth: 1,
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
});

export default FinishWithEmail;
