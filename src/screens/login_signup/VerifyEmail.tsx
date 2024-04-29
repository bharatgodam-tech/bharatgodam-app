import { View, Text, StyleSheet, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import {
    CodeField,
    Cursor,
    useBlurOnFulfill,
    useClearByFocusCell,
} from 'react-native-confirmation-code-field'
import { NavigationProp, useNavigation } from '@react-navigation/native'
import HeaderComponent from '../../components/Header'
import CustomButton from '../../components/CustomButton'

const CELL_COUNT = 5
const VerifyEmail = () => {
    const navigation = useNavigation<NavigationProp<Record<string, object>>>();
    const [code, setCode] = useState('')
    const ref = useBlurOnFulfill({ value: code, cellCount: CELL_COUNT })
    const [props, getCellOnLayoutHandler] = useClearByFocusCell({
        value: code,
        setValue: setCode
    })
    return (
        <View style={{ flex: 1, backgroundColor: "#fff" }}>
            <HeaderComponent title='Verify email' />
            <View style={{ padding: 20, backgroundColor: "white", flex: 1 }}>
                <Text style={{ fontSize: 14, fontWeight: "400", lineHeight: 21, }}>Enter the 5 digit code sent in the email</Text>

                <CodeField
                    ref={ref}
                    {...props}
                    value={code}
                    onChangeText={setCode}
                    cellCount={CELL_COUNT}
                    rootStyle={styles.codeFieldRoot}
                    keyboardType="number-pad"
                    textContentType="oneTimeCode"
                    renderCell={({ index, symbol, isFocused }) => (
                        <Text
                            key={index}
                            style={[styles.cell, isFocused && styles.focusCell]}
                            onLayout={getCellOnLayoutHandler(index)}>
                            {symbol || (isFocused ? <Cursor /> : null)}
                        </Text>
                    )}
                />
                <Text style={{ fontSize: 14, fontWeight: "400", lineHeight: 21, marginTop: "8%", marginBottom: '8%' }}>You didn't recieve the code? Resend</Text>
                {/* <View style={{ padding: 10 }}> */}
                <CustomButton role='iButton' text='Verify email' txtcolor='#1C1C1C' borderColor='#989E9A' bgcolor='#989E9A' onPress={() => navigation.navigate('FinishCreatingAccountEmail', {})} />
                {/* <TouchableOpacity onPress={() => {
          navigation.navigate('FinishCreatingAccount', {})
        }} style={{ backgroundColor: "grey", paddingVertical: 10, borderRadius: 10, marginTop: "5%" }}>
          <Text style={{ color: "black", textAlign: "center", fontSize: 18, fontWeight: "500" }}>Verify OTP</Text>
        </TouchableOpacity> */}
                {/* </View> */}
            </View>
        </View>
    )
}
const styles = StyleSheet.create({
    root: { flex: 1, padding: 20 },
    title: { textAlign: 'center', fontSize: 30 },
    codeFieldRoot: { marginTop: 20 },
    cell: {
        width: 57,
        height: 68,
        color: '#1C1C1C',
        lineHeight: 69,
        fontSize: 24,
        textAlign: 'center',
        backgroundColor: "#CEDAE5",
        borderRadius: 10,
    },
    focusCell: {
        borderColor: '#000',
    },
});

export default VerifyEmail