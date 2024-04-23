import { StyleSheet, Text, TextInput, View } from 'react-native'
import React, { useState } from 'react'

// const [phone, setPhone] = useState('')

const PhoneInput = () => {
    return (
        <View>
            <TextInput
                keyboardType="numeric"
                value={phone}
                onChangeText={(text) => { setPhone(text) }}
                style={styles.button}
            />
        </View>
    )
}

export default PhoneInput

const styles = StyleSheet.create({
    button: {
        borderWidth: 1,
        borderRadius: 8,
    }
})