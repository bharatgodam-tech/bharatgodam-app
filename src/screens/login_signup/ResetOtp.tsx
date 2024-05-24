import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import {
    CodeField,
    Cursor,
    useBlurOnFulfill,
    useClearByFocusCell,
} from 'react-native-confirmation-code-field';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import HeaderComponent from '../../components/Header';
import CustomButton from '../../components/CustomButton';
import textStyles from '../../components/textStyles';

const CELL_COUNT = 5;

const ResetOtp = () => {
    const navigation = useNavigation<NavigationProp<Record<string, object>>>();
    const [code, setCode] = useState('');
    const ref = useBlurOnFulfill({ value: code, cellCount: CELL_COUNT });
    const [props, getCellOnLayoutHandler] = useClearByFocusCell({
        value: code,
        setValue: setCode,
    });

    return (
        <View style={styles.container}>
            <HeaderComponent title='Reset password' />
            <View style={styles.content}>
                <Text style={[textStyles.bodyB3, styles.enterCodeText]}>Enter the 5 digit code sent in the email</Text>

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
                <Text style={[textStyles.bodyB3, styles.resendCodeText]}>You didn't receive the code? Resend</Text>

                <CustomButton role='iButton' text='Reset password' txtcolor='#ffffff' borderColor='#0C447D' bgcolor='#0C447D' onPress={() => navigation.navigate('ResetAndLogin', {})} disabled={code.length !== 5} />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    content: {
        padding: 20,
        backgroundColor: 'white',
        flex: 1,
    },
    enterCodeText: {
        color: 'black',
    },
    resendCodeText: {
        color: 'black',
        marginVertical: '8%',
    },
    codeFieldRoot: {
        marginTop: 20,
    },
    cell: {
        width: 57,
        height: 68,
        color: '#1C1C1C',
        lineHeight: 69,
        fontSize: 24,
        textAlign: 'center',
        backgroundColor: '#CEDAE5',
        borderRadius: 6,
    },
    focusCell: {
        borderColor: '#000',
    },
});

export default ResetOtp;
