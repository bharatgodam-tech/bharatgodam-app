import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native'
import React from 'react'
import EmailInput from './EmailInput'
import PhoneInput from './PhoneInput'
import CustomInput from './CustomInputText'
import Dropdown from './Dropdown'

const KycPersonalDetail = () => {
    const commodities = [
        { name: 'Commodity 1', id: 1 },
        { name: 'Commodity 2', id: 2 },
        // Add more commodity objects as needed
    ];

    const customMappingFunction = (item) => `${item.name} - ${item.id}`;


    return (
        <View>
            {/* <Text>KycPersonalDetail</Text> */}
            <View style={{ marginHorizontal: "5%", marginVertical: '2%', borderWidth: 1, borderRadius: 7 }}>
                <CustomInput PlaceHolder='First Name' />

                <View style={{ borderTopWidth: 1, width: "100%" }}></View>

                <CustomInput PlaceHolder='Last Name' />
            </View>
            <View style={{ marginHorizontal: "5%", marginVertical: '2%', }}>
                <EmailInput />
            </View>
            <View style={{ marginHorizontal: "5%", marginVertical: '2%', }}>
                <PhoneInput />
            </View>
            <View style={{ marginHorizontal: "5%", marginVertical: '2%', borderWidth: 1, borderRadius: 7 }}>
                <CustomInput PlaceHolder='Flat no / Building name' />
            </View>
            <View style={{ marginHorizontal: "5%", marginVertical: '2%', borderWidth: 1, borderRadius: 7 }}>
                <CustomInput PlaceHolder='Locality / Area / Street ' />
            </View>
            <View style={{ marginHorizontal: "5%", marginVertical: '2%', borderWidth: 1, borderRadius: 7 }}>
                <CustomInput PlaceHolder='Landmark (optional)' />
            </View>
            <View style={{ marginHorizontal: "5%", marginVertical: '2%', borderWidth: 1, borderRadius: 7 }}>
                <CustomInput PlaceHolder='City' />
            </View>
            <View style={{ marginHorizontal: "5%", marginVertical: '2%', borderWidth: 1, borderRadius: 7 }}>
                <Dropdown items={commodities} mappingFunction={customMappingFunction} />
            </View>
            <View style={{ marginHorizontal: "5%", marginVertical: '2%', borderWidth: 1, borderRadius: 7, zIndex: -1 }}>
                <CustomInput PlaceHolder='Pin' />
            </View>
        </View>
    )
}

export default KycPersonalDetail

const styles = StyleSheet.create({})