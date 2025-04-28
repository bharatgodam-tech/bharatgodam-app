import React from 'react'
import { ActivityIndicator, View, StyleSheet } from 'react-native'

export default function ButtonLoader({loading}) {
    

    return (
       <View style={styles.container}>
        <ActivityIndicator color={'#000'} />
       </View>
    )
}
const styles = StyleSheet.create({
    container:{
        position: 'absolute',
        top: 0,
        left: 0,
        bottom: 0,
        right: 0,
        justifyContent: 'center',
        alignContent: 'center'
    }
})