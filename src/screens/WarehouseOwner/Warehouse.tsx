import { Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import HomeMenu from '../../components/HomeMenu'
import HomeNotification from '../../components/HomeNotification'
import { NavigationProp, useNavigation } from '@react-navigation/native'
import HomeHeader from '../../components/HomeHeader'
import textStyles from '../../components/textStyles'
import ButtonWithAutoWidth from '../../components/ButtonWithAutoWidth'
import Plus from '../../assets/Plus'
import Dissmiss from '../../assets/Dissmiss'
import AsyncStorage from '@react-native-async-storage/async-storage'

const Warehouse = () => {

    const [menu, setMenu] = useState<boolean>(false);
    const [notification, setNotification] = useState<boolean>(false);
    const [isVisible, setIsVisible] = useState<boolean | undefined>(false);
    const [kycStatus, setKycStatus] = useState(null);

    useEffect(() => {
        const fetchKycStatus = async () => {
            try {
                const value = await AsyncStorage.getItem('@kyc_status');
                if (value !== null) {
                    setKycStatus(JSON.parse(value));
                }
                console.log(kycStatus)
            } catch (e) {
                // handle error
                console.error(e);
            }
        };

        fetchKycStatus();
    }, [[kycStatus], []]);

    const handleMenu = () => {
        setMenu(!menu);
    };
    const handleNotification = () => {
        setNotification(!notification);
    };
    const navigation = useNavigation<NavigationProp<Record<string, object>>>();

    return (
        <View style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
            <HomeHeader
                menuCallBack={handleMenu}
                notificationCallBack={handleNotification}
            />
            <View style={{ marginHorizontal: 16 }}>
                <View style={{ backgroundColor: '#F7F7F7', width: 328, padding: 16, borderRadius: 8, alignItems: 'center', gap: 16 }}>
                    <Text style={[textStyles.bodyB4, { width: 243, textAlign: 'center' }]}>Completing your profile with warehouse information helps users find and book with you.</Text>
                    <View style={{ width: 194, height: 48 }}>
                        <ButtonWithAutoWidth role='iButton' text='  Add warehouse' txtcolor='#FFFFFF' bgcolor='#0C447D' borderColor='#0C447D' component={() => <Plus />}
                            onPress={() => {
                                // if kyc is false we will add kyc
                                if (kycStatus == true) {
                                    navigation.navigate('AddWarehouse', {})
                                } else {
                                    setIsVisible(true)
                                }
                            }} />
                    </View>
                </View>
            </View>
            <Modal
                animationType="fade"
                transparent={true}
                visible={isVisible}
                onRequestClose={() => setIsVisible(false)}
            >
                <View style={styles.modalOverlay} />
                <View style={styles.modalContainer}>
                    <TouchableOpacity onPress={() => setIsVisible(false)} style={styles.DissmissBotton}>
                        <Dissmiss />
                    </TouchableOpacity>
                    <View style={styles.optionPosition}>
                        <View style={styles.modalTitle}>
                            <Text style={[textStyles.headingH7, styles.modalText]}>Complete your{'\n'}
                                KYC verification to add warehouses</Text>
                            <View style={styles.buttonRow}>
                                <View style={styles.buttonHalf}>
                                    <ButtonWithAutoWidth
                                        txtcolor="#07294B"
                                        borderColor="#07294B"
                                        text="Back"
                                        role="iButton"
                                        onPress={() => setIsVisible(false)}
                                    />
                                </View>
                                <View style={styles.buttonHalf}>
                                    <ButtonWithAutoWidth
                                        role="iButton"
                                        text="Verify KYC"
                                        bgcolor="#0C447D"
                                        borderColor="#0C447D"
                                        txtcolor="#FFFFFF"
                                        onPress={() => {
                                            navigation.navigate('KycOwner', {});
                                            setIsVisible(false);
                                        }}
                                    />
                                </View>
                            </View>
                        </View>
                    </View>
                </View>
            </Modal>
            <Modal visible={menu} transparent={true}>
                <HomeMenu variant="user" exitCallBack={handleMenu} navigation={navigation} />
            </Modal>
            <Modal visible={notification} transparent={true}>
                <HomeNotification exitCallBack={handleNotification} Notification={[]} />
            </Modal>
        </View>
    )
}

export default Warehouse

const styles = StyleSheet.create({
    modalOverlay: {
        backgroundColor: '#5E5E5EB2',
        width: '100%',
        height: '100%',
    },
    modalContainer: {
        width: 330,
        height: 222,
        top: 257,
        left: 16,
        borderRadius: 8,
        backgroundColor: '#FFFFFF',
        position: 'absolute',
    },
    DissmissBotton: {
        position: 'absolute',
        width: 24,
        height: 24,
        justifyContent: 'center',
        alignItems: 'center',
        right: 22,
        top: 24,
    },
    optionPosition: {
        top: 70,
        marginHorizontal: '10%',
        alignItems: 'center',
        justifyContent: 'center',
    },
    modalTitle: {
        top: 36,
        position: 'absolute',
        width: 285,
        height: 38,
        justifyContent: 'center',
        alignItems: 'center',
    },
    modalText: {
        color: '#1C1C1C',
        textAlign: 'center',
    },
    buttonRow: {
        width: '100%',
        marginHorizontal: '5%',
        marginVertical: '2%',
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 32,
    },
    buttonHalf: {
        flexDirection: 'row',
        width: '48%',
    },
})