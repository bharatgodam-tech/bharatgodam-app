import { Modal, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import ButtonWithAutoWidth from '../../components/ButtonWithAutoWidth'
import Dissmiss from '../../assets/Dissmiss'
import { NavigationProp, useNavigation } from '@react-navigation/native'

const WarehouseDetails = () => {
    const [isVisible, setIsVisible] = useState<boolean | undefined>(false);
    const navigation = useNavigation<NavigationProp<Record<string, object>>>();

    return (
        <View style={{ flex: 1 }}>
            <Text>WarehouseDetails</Text>
            <ScrollView style={{ width: '100%', height: 'auto', backgroundColor: 'red' }}>
                <View style={{ height: 1000, backgroundColor: '#F7F7F7' }}></View>
            </ScrollView>
            <View style={{ backgroundColor: '#CEDAE5' }}>
                <Text>₹ 3660 for 30 days, 10 MT / 400 (25 kg bag)</Text>
                <Text>+₹ 100 for 20 km transport charge  </Text>
                <Text>To pay : ₹ 3760 </Text>
                <View style={{ position: 'relative', left: '50%', width: '46%', marginBottom: '3%' }}>
                    <ButtonWithAutoWidth role='iButton' text='Book now' bgcolor='#0C447D' borderColor='#0C447D' txtcolor='#FFFFFF' onPress={() => setIsVisible(true)}></ButtonWithAutoWidth>
                </View>
            </View>
            <Modal
                animationType="fade"
                transparent={true}
                visible={isVisible}
                onRequestClose={() => setIsVisible(false)}>
                <View style={{ backgroundColor: '#5E5E5EB2', width: '100%', height: '100%' }} >
                </View>
                <View style={styles.modalContainer}>

                    <TouchableOpacity onPress={() => setIsVisible(false)} style={styles.DissmissBotton}>
                        <Dissmiss />
                    </TouchableOpacity>
                    <View style={styles.optionPosition}>
                        <View style={styles.modalTitle}>
                            <Text style={{ fontWeight: '500', fontSize: 16, lineHeight: 19.2, color: '#1C1C1C', textAlign: 'center' }}>{'Complete your Know Your Customer (KYC) to book your warehouse'}</Text>
                            <View style={{ width: '100%', marginHorizontal: "5%", marginVertical: '2%', flexDirection: 'row', justifyContent: 'space-between', marginTop: 32 }}>
                                <View style={{ flexDirection: 'row', width: '48%' }}>
                                    <ButtonWithAutoWidth txtcolor='#07294B' borderColor='#07294B' text='Back' role='iButton' onPress={() => setIsVisible(false)} />
                                </View>
                                <View style={{ flexDirection: 'row', width: '48%' }}>
                                    <ButtonWithAutoWidth role='iButton' text='Verify KYC' bgcolor='#0C447D' borderColor='#0C447D' txtcolor='#FFFFFF' onPress={() => { navigation.navigate('KycFarmer', {}), setIsVisible(false) }} />
                                </View>
                            </View>
                        </View>
                    </View>
                </View>
            </Modal>
        </View>
    )
}

export default WarehouseDetails

const styles = StyleSheet.create({
    DissmissBotton: {
        // backgroundColor: 'pink',
        position: 'absolute',
        width: 24,
        height: 24,
        justifyContent: 'center',
        alignItems: 'center',
        right: 22,
        top: 24,
    },
    modalContainer: {
        width: 330,
        height: 222,
        top: 257,
        left: 16,
        borderRadius: 8,
        backgroundColor: '#FFFFFF',
        // alignItems: 'center',
        position: 'absolute',
    },
    modalTitle: {
        top: 36,
        position: 'absolute',
        width: 285,
        height: 38,
        justifyContent: 'center',
        alignItems: 'center',
    },
    optionPosition: {
        top: 70,
        marginHorizontal: '10%',
        alignItems: 'center',
        justifyContent: 'center'
    },
    option: {
        width: '100%',
        borderRadius: 8,
        height: 55,
        justifyContent: 'center',
        // backgroundColor: 'pink',
    }
})