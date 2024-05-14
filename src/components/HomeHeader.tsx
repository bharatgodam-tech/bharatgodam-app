import { Image, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { TouchableOpacity } from 'react-native-gesture-handler'
import Menu from '../assets/Menu'
import SvgComponent from '../assets/Notification'
import MobileLogo from '../assets/MobileLogo'

const HomeHeader = () => {
    return (
        <View style={styles.container}>
            <TouchableOpacity><Menu /></TouchableOpacity>
            <MobileLogo />
            <TouchableOpacity><SvgComponent /></TouchableOpacity>
        </View>
    )
}

export default HomeHeader

const styles = StyleSheet.create({
    container: {
        width: '90%',
        height: '5%',
        margin: '5%',
        flexDirection: 'row',
        justifyContent: 'space-between',
        padding: '3%',
        alignItems: 'center'
    }
})