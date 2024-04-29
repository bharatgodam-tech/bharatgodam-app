import React, { useState } from 'react';
import { View, StyleSheet, Text, TextStyle, TouchableOpacity, Dimensions, Modal } from 'react-native';
import WelcomeImg from '../../assets/Welcome';
import CustomButton from '../../components/CustomButton';
import Or from '../../assets/Or';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import Dissmiss from '../../assets/Dissmiss';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Google from '../../assets/Google';

const { width, height } = Dimensions.get('window');

const WelcomeBGScreen: React.FC = () => {

    const [isVisible, setIsVisible] = useState(false);
    const [role, setRole] = useState('');

    const styles = StyleSheet.create({
        container: {
            flex: 1,
            alignItems: 'center',
            backgroundColor: '#ffffff'
        },
        title: {
            marginTop: height * 0.05,
            marginBottom: height * 0.08,
            fontFamily: 'Poppins-Regular',
            fontSize: height * 0.04,
            lineHeight: 38.4,
            textAlign: 'center',
            // backgroundColor: 'yellow',
            color: '#1C1C1C',
            width: 328,
            // height: 76
        } as TextStyle,
        buttonBox: {
            marginTop: height * 0.07375,
            width: width * 0.9111111111111111,
            height: height * 0.1775,
            // backgroundColor: 'blue',
        },
        signup: {
            fontFamily: 'NotoSerif-Regular',
            fontSize: height * 0.0175,
            lineHeight: height * 0.0175,
            textAlign: 'center',
            color: '#0C447D',
        } as TextStyle,
        textmodal: {
            position: 'absolute',
            // backgroundColor: 'pink',
            top: height * 0.09,
            marginHorizontal: width * 0.1375,
            fontFamily: 'Poppins',
            fontSize: 20,
            fontWeight: 'bold',
            lineHeight: 24,
            textAlign: 'center',
            color: '#626262',
        } as TextStyle,
        DissmissBotton: {
            // backgroundColor: 'pink',
            position: 'absolute',
            width: width * 0.0666666666666667,
            height: height * 0.03,
            justifyContent: 'center',
            alignItems: 'center',
            left: width - (width * 0.1111111111111111),
            top: height * 0.02,
        },
        modelBox: {
            position: 'absolute',
            top: height * 0.15,
            marginHorizontal: width * 0.0444444444444444,
            // backgroundColor: 'pink',
            height: role == 'Log in' ? height * 0.295 : height * 0.20625,
            justifyContent: 'space-between',
            alignItems: 'center'
        },
        modalContainer: {
            width: width,
            height: role == 'Log in' ? height * 0.5175 : height * 0.4375,
            bottom: 0,
            borderTopLeftRadius: 24,
            borderTopRightRadius: 24,
            backgroundColor: 'white',
            // alignItems: 'center',
            position: 'absolute',
        },
    });


    const openModal = () => {
        setIsVisible(true);
    };

    const navigation = useNavigation<NavigationProp<Record<string, object>>>();

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Welcome to BharatGodam</Text>
            <View >
                <WelcomeImg />
            </View>
            <View style={styles.buttonBox}>
                <CustomButton text={'Sign up'} role='iButton' bgcolor={'#0C447D'} txtcolor={'#FFFFFF'} borderColor='#0C447D' onPress={() => {
                    setRole('Sign up')
                    openModal()
                }}></CustomButton>
                <CustomButton text={'Log in'} role='iButton' bgcolor={''} txtcolor={'#07294B'} borderColor='#07294B' marginT={height * 0.02} marginB={height * 0.02} onPress={() => {
                    setRole('Log in')
                    openModal()
                }}></CustomButton>
                <TouchableOpacity >
                    <Text style={[styles.signup, { textDecorationLine: 'underline', fontWeight: 'bold', }]} onPress={() => navigation.navigate({ name: "Home", params: {} })}>{'Skip for now'}</Text >
                </TouchableOpacity>
                <Modal
                    animationType="fade"
                    transparent={true}
                    visible={isVisible}
                    onRequestClose={() => setIsVisible(false)}
                >
                    <TouchableOpacity style={{ backgroundColor: 'rgba(0, 0, 0, 0.5)', width: width, height: height }} onPress={() => setIsVisible(false)}>
                    </TouchableOpacity>
                    <View style={[styles.modalContainer]}>
                        <TouchableOpacity onPress={() => setIsVisible(false)} style={styles.DissmissBotton}>
                            <Dissmiss />
                        </TouchableOpacity>
                        <Text style={styles.textmodal}>Choose a sign up method</Text>
                        <View style={styles.modelBox}>
                            <CustomButton role='phone' text={role} bgcolor='#0C447D' borderColor='#0C447D' txtcolor='#FFFFFF' onPress={() => {
                                if (role == 'Sign up') {
                                    navigation.navigate({ name: "SignupMob", params: {} })
                                } else {
                                    navigation.navigate({ name: "LoginMob", params: {} })
                                }
                                setIsVisible(false)
                            }}></CustomButton>
                            <Or />
                            <CustomButton text={role} bgcolor='white' borderColor='#07294B' txtcolor='#07294B' onPress={() => {
                                if (role == 'Sign up') {
                                    navigation.navigate({ name: "SignupEmail", params: {} })
                                } else {
                                    navigation.navigate({ name: "LoginEmail", params: {} })
                                }
                                setIsVisible(false)
                            }}></CustomButton>
                            {(() => {
                                if (role == 'Log in') {

                                    return (
                                        <>
                                            <Or />
                                            <CustomButton role='iButton' text='   Log in with Google' txtcolor='#07294B' component={() => <Google />} />
                                        </>);
                                }
                            })()}
                        </View>
                    </View>

                </Modal>
            </View>
        </View >
    );
};




export default WelcomeBGScreen;