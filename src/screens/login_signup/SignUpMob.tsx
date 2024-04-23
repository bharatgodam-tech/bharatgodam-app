import { Dimensions, StyleSheet, Text, TextStyle, View } from 'react-native'
import React from 'react'
import Back from '../../assets/Back';
import { TouchableOpacity } from 'react-native-gesture-handler';
import OrContinueWith from '../../assets/OrContinueWith';
import PhoneInput from '../../components/PhoneInput';

const { width, height } = Dimensions.get('window');

const SignUpMob = () => {
    return (
        <View style={styles.container}>
            <View style={styles.titleBox}>
                <TouchableOpacity style={{ position: 'absolute' }} onPress={() => { }/*navigate to goback*/}><Back /></TouchableOpacity>
                <Text style={styles.title}>Create account</Text>
            </View>
            <View style={styles.accountBox}>
                <View style={styles.phonebox}>
                    {/* phone input component thik karna baki hai */}
                    {/* <PhoneInput /> */}
                    <Text></Text>
                    <View></View>
                </View>
                <View style={styles.orImgbox}><OrContinueWith /></View>
                <View style={styles.orButtonBox}></View>
            </View>
        </View>
    )
}

export default SignUpMob

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    titleBox: {
        marginTop: height * 0.03,
        position: 'relative',
        width: width * 0.66111111111,
        height: height * 0.03,
        backgroundColor: 'pink',
        left: width * 0.06111111111,
    },
    title: {
        left: width * 0.21944444444,
        fontWeight: 'bold',
        fontSize: width * 0.05555555555,
        lineHeight: height * 0.03,
        width: width * 0.44166666666,
    } as TextStyle,
    accountBox: {
        marginTop: height * 0.04,
        marginHorizontal: width * 0.04444444444,
        width: width * 0.91111111111,
        height: height * 0.47875,
        backgroundColor: 'blue',
    },
    phonebox: {
        width: width * 0.91111111111,
        height: height * 0.2325,
        backgroundColor: "pink",
        borderWidth: 1,
        marginBottom: height * 0.04
    },
    orImgbox: {
        width: width * 0.91111111111,
        height: height * 0.02625,
        backgroundColor: "pink",
        borderWidth: 1,
    },
    orButtonBox: {
        width: width * 0.91111111111,
        height: height * 0.14,
        backgroundColor: "pink",
        borderWidth: 1,
        marginTop: height * 0.04,
    }
})