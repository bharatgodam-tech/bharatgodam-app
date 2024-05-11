import { View, Text, TextInput, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import { RadioButton } from 'react-native-paper';
import HeaderComponent from '../../components/Header';
import PhoneInput from '../../components/PhoneInput';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import EmailInput from '../../components/EmailInput';
import PasswordInput from '../../components/PasswordInput';
import CustomButton from '../../components/CustomButton';

const FinishWithEmail = () => {
    const navigation = useNavigation<NavigationProp<Record<string, object>>>();
    const [checked, setChecked] = React.useState('');
    const [btnColor, setBtncolor] = useState<string>('gray');
    return (
        <View style={{ flex: 1, backgroundColor: 'white' }}>
            <HeaderComponent title='Finish creating account' />
            <View style={{ margin: "3%", borderWidth: 1, borderRadius: 7 }}>
                <TextInput
                    style={{ padding: "2%" }}
                    placeholder='First Name'
                />
                <View style={{ borderTopWidth: 1, width: "100%" }}></View>
                <TextInput
                    style={{ padding: "2%" }}
                    placeholder='Last Name'
                />
            </View>
            <EmailInput />
            <PasswordInput />
            <View style={{ padding: "4%" }}>
                <Text style={{ fontWeight: "bold", color: '#1C1C1C', fontSize: 15 }}>Select a profession</Text>
            </View>
            <View style={{ padding: '1%' }}>
                <View style={{ flexDirection: "row", alignItems: "center" }}>
                    <RadioButton
                        value='Farmer/FPO/Trader'
                        status={checked === 'Farmer/FPO/Trader' ? 'checked' : 'unchecked'}
                        onPress={() => setChecked('Farmer/FPO/Trader')}
                    />
                    <Text style={{ fontSize: 18, fontWeight: "600", color: '#1C1C1C' }}>Farmer/FPO/Trader</Text>
                </View>
                <View style={{ flexDirection: "row", alignItems: "center" }}>
                    <RadioButton
                        value='Warehouse Owner/WSP'
                        status={checked === 'Warehouse Owner/WSP' ? 'checked' : 'unchecked'}
                        onPress={() => setChecked('Warehouse Owner/WSP')}
                    />
                    <Text style={{ fontSize: 18, fontWeight: "600", color: '#1C1C1C' }}>Warehouse Owner/WSP</Text>
                </View>
                <View style={{ flexDirection: "row", alignItems: "center" }}>
                    <RadioButton
                        value='Pledge'
                        status={checked === 'Pledge' ? 'checked' : 'unchecked'}
                        onPress={() => setChecked('Pledge')}
                    />
                    <Text style={{ fontSize: 18, fontWeight: "600", color: '#1C1C1C' }}>Pledge</Text>
                </View>
                <View style={{ padding: 10, paddingTop: 15 }}>
                    <CustomButton role='iButton' text='Register' txtcolor='#FFFFFF' bgcolor='#0C447D' borderColor='#0C447D' onPress={() => navigation.navigate('SelectRole', {})} />
                </View>
            </View>
        </View>
    )
}

export default FinishWithEmail