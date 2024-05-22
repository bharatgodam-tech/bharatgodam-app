import {
    Modal,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import React, { useState } from 'react';
import HeaderComponent from '../../components/Header';
import KycPersonalDetail from '../../components/KycPersonalDetail';
import CustomButton from '../../components/CustomButton';
import ButtonWithAutoWidth from '../../components/ButtonWithAutoWidth';
import ArrowUpload from '../../assets/ArrowUpload';
import Dissmiss from '../../assets/Dissmiss';
import CheckBox from '../../components/CheckBox';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const KycOwner = () => {

    const [kycStatus, setKycStatus] = useState(null);
    const [isClicked, setIsClicked] = useState(false);
    const [isClickedContinue, setIsClickedContinue] = useState<
        boolean | undefined
    >(false);
    const [isVisible, setIsVisible] = useState<boolean | undefined>(false);
    const navigation = useNavigation<NavigationProp<Record<string, object>>>();

    const saveKycStatus = async (status) => {
        try {
            await AsyncStorage.setItem('@kyc_status', JSON.stringify(status));
            setKycStatus(status);
        } catch (e) {
            // handle error
            console.error(e);
        }
    };


    return (
        <View style={styles.container}>
            {/* <Text>KycOwner</Text> */}
            <HeaderComponent title={'Profile'}></HeaderComponent>
            {!isClickedContinue ? (
                // Personal details and address container
                <View style={styles.container}>
                    <View
                        style={{
                            flexDirection: 'row',
                            justifyContent: 'space-between',
                            marginHorizontal: '5%',
                        }}>
                        <View
                            style={{
                                width: 156,
                                height: 6,
                                backgroundColor: '#0038FF',
                                borderRadius: 4,
                            }}></View>
                        <View
                            style={{
                                width: 156,
                                height: 6,
                                backgroundColor: '#CEDAE5',
                                borderRadius: 4,
                            }}></View>
                    </View>
                    <View style={{ margin: '5%' }}>
                        <Text
                            style={{
                                fontSize: 18,
                                lineHeight: 21.6,
                                color: '#1C1C1C',
                                fontWeight: 'bold',
                            }}>
                            Personal details and address
                        </Text>
                    </View>
                    <ScrollView scrollEnabled={!isClicked} style={{ height: '70%', width: '100%', }}>
                        <KycPersonalDetail />
                        <View
                            style={{
                                marginHorizontal: '5%',
                                marginVertical: '2%',
                                flexDirection: 'row',
                                justifyContent: 'space-between',
                                marginBottom: '7%',
                            }}>
                            <View style={{ width: '48%', zIndex: -1 }}>
                                <ButtonWithAutoWidth
                                    role="iButton"
                                    text="Cancel"
                                    borderColor="#07294B"
                                    txtcolor="#07294B"
                                    onPress={() => navigation.goBack()}
                                />
                            </View>
                            <View style={{ width: '48%', zIndex: -1 }}>
                                <ButtonWithAutoWidth
                                    role="iButton"
                                    text="Continue"
                                    bgcolor="#0C447D"
                                    borderColor="#0C447D"
                                    txtcolor="#FFFFFF"
                                    onPress={() => setIsClickedContinue(true)}
                                />
                            </View>
                        </View>
                    </ScrollView>
                </View>
            ) : (
                // Upload document container
                <View style={styles.container}>
                    <View
                        style={{
                            flexDirection: 'row',
                            justifyContent: 'space-between',
                            marginHorizontal: '5%',
                        }}>
                        <View
                            style={{
                                width: 156,
                                height: 6,
                                backgroundColor: '#CEDAE5',
                                borderRadius: 4,
                            }}></View>
                        <View
                            style={{
                                width: 156,
                                height: 6,
                                backgroundColor: '#0038FF',
                                borderRadius: 4,
                            }}></View>
                    </View>
                    <View style={{ margin: '5%' }}>
                        <Text
                            style={{
                                fontSize: 18,
                                lineHeight: 21.6,
                                color: '#1C1C1C',
                                fontWeight: 'bold',
                            }}>
                            Upload documents
                        </Text>
                    </View>
                    <ScrollView style={{ height: '70%', width: '100%', marginTop: '3%' }}>
                        {/* Aadhar card  upload container */}
                        <View>
                            <View
                                style={{
                                    justifyContent: 'space-evenly',
                                    alignItems: 'center',
                                    height: 137,
                                    borderStyle: 'dashed',
                                    borderWidth: 1,
                                    marginHorizontal: '5%',
                                    borderColor: '#86A2BE',
                                    borderRadius: 8,
                                    backgroundColor: 'UI',
                                }}>
                                <Text
                                    style={{
                                        fontWeight: '500',
                                        color: 'black',
                                        fontSize: 16,
                                        lineHeight: 19.2,
                                    }}>
                                    Aadhar card
                                </Text>
                                <Text
                                    style={{
                                        fontWeight: '400',
                                        color: '#707371',
                                        fontSize: 14,
                                        lineHeight: 21,
                                    }}>
                                    File format : Pdf
                                </Text>
                                <View style={{ width: '42%' }}>
                                    <ButtonWithAutoWidth
                                        text="  Upload"
                                        role="iButton"
                                        component={() => <ArrowUpload />}
                                        txtcolor="#FFFFFF"
                                        bgcolor="#0C447D"
                                        borderColor="#0C447D"
                                        onPress={() => setIsVisible(true)}
                                    />
                                </View>
                            </View>
                            <View style={{ marginHorizontal: '5%', marginBottom: 16 }}>
                                <Text
                                    style={{
                                        fontSize: 14,
                                        lineHeight: 21,
                                        color: '#707371',
                                        fontWeight: '400',
                                    }}>
                                    File size should not exceed 10MB
                                </Text>
                            </View>
                        </View>
                        {/*PAN card upload container */}
                        <View>
                            <View
                                style={{
                                    justifyContent: 'space-evenly',
                                    alignItems: 'center',
                                    height: 137,
                                    borderStyle: 'dashed',
                                    borderWidth: 1,
                                    marginHorizontal: '5%',
                                    borderColor: '#86A2BE',
                                    borderRadius: 8,
                                    backgroundColor: 'UI',
                                }}>
                                <Text
                                    style={{
                                        fontWeight: '500',
                                        color: 'black',
                                        fontSize: 16,
                                        lineHeight: 19.2,
                                    }}>
                                    PAN card{' '}
                                </Text>
                                <Text
                                    style={{
                                        fontWeight: '400',
                                        color: '#707371',
                                        fontSize: 14,
                                        lineHeight: 21,
                                    }}>
                                    File format : Pdf
                                </Text>
                                <View style={{ width: '42%' }}>
                                    <ButtonWithAutoWidth
                                        text="  Upload"
                                        role="iButton"
                                        component={() => <ArrowUpload />}
                                        txtcolor="#FFFFFF"
                                        bgcolor="#0C447D"
                                        borderColor="#0C447D"
                                        onPress={() => setIsVisible(true)}
                                    />
                                </View>
                            </View>
                            <View style={{ marginHorizontal: '5%', marginBottom: 16 }}>
                                <Text
                                    style={{
                                        fontSize: 14,
                                        lineHeight: 21,
                                        color: '#707371',
                                        fontWeight: '400',
                                    }}>
                                    File size should not exceed 10MB
                                </Text>
                            </View>
                        </View>
                        {/*Goods and Service task (GST) upload container */}
                        <View>
                            <View
                                style={{
                                    justifyContent: 'space-evenly',
                                    alignItems: 'center',
                                    height: 137,
                                    borderStyle: 'dashed',
                                    borderWidth: 1,
                                    marginHorizontal: '5%',
                                    borderColor: '#86A2BE',
                                    borderRadius: 8,
                                    backgroundColor: 'UI',
                                }}>
                                <Text
                                    style={{
                                        fontWeight: '500',
                                        color: 'black',
                                        fontSize: 16,
                                        lineHeight: 19.2,
                                    }}>
                                    {'7/12 Agreement'}
                                </Text>
                                <Text
                                    style={{
                                        fontWeight: '400',
                                        color: '#707371',
                                        fontSize: 14,
                                        lineHeight: 21,
                                    }}>
                                    File format : Pdf
                                </Text>
                                <View style={{ width: '42%' }}>
                                    <ButtonWithAutoWidth
                                        text="  Upload"
                                        role="iButton"
                                        component={() => <ArrowUpload />}
                                        txtcolor="#FFFFFF"
                                        bgcolor="#0C447D"
                                        borderColor="#0C447D"
                                        onPress={() => setIsVisible(true)}
                                    />
                                </View>
                            </View>
                            <View style={{ marginHorizontal: '5%', marginBottom: 16 }}>
                                <Text
                                    style={{
                                        fontSize: 14,
                                        lineHeight: 21,
                                        color: '#707371',
                                        fontWeight: '400',
                                    }}>
                                    File size should not exceed 10MB
                                </Text>
                            </View>
                        </View>
                        <View style={{ marginHorizontal: '5%', marginBottom: 16, flexDirection: "row" }}>
                            <CheckBox />
                            <View style={{ marginLeft: "2%" }}>
                                <Text style={styles.terms}>
                                    1. I hereby declare that the details furnished above are true
                                    and correct to the best of my knowledge and belief and I
                                    undertake to inform you of any changes therein, immediately. In
                                    case any of the above information is found to be false or untrue
                                    or misleading or misrepresenting, I am aware that I may be held
                                    liable for it.
                                </Text>
                                <Text style={styles.terms}>
                                    2. I hereby declare that I will not be using this application
                                    for the purpose of contravention of any Act, Rules, Regulations
                                    or any statute of legislation or any notifications/directions
                                    issued by any governmental or statutory authority from time to
                                    time
                                </Text>
                                <Text style={styles.terms}>
                                    3. I hereby consent to receiving information from Central KYC
                                    Registry through SMS/Email on the above-registered number/email
                                    address and to download the information from CKYCR
                                </Text>
                                <Text style={styles.terms}>
                                    4. I am providing the consent to UIDAI/MORTH/NIC registered
                                    intermediary to share this KYC data / applicable Aadhaar XMLdata
                                    with BharatGodam Solutions LLP and share the data with other
                                    participating intermediaries as mandated by government
                                    rules and guidelines.
                                </Text>
                            </View>

                        </View>
                        {/* submit button */}
                        <View
                            style={{
                                marginHorizontal: '5%',
                                marginVertical: '2%',
                                flexDirection: 'row',
                                justifyContent: 'space-between',
                                marginBottom: '7%',
                            }}>
                            <View style={{ width: '48%' }}>
                                <ButtonWithAutoWidth
                                    role="iButton"
                                    text="Cancel"
                                    borderColor="#07294B"
                                    txtcolor="#07294B"
                                    onPress={() => setIsClickedContinue(false)}
                                />
                            </View>
                            <View style={{ width: '48%' }}>
                                <ButtonWithAutoWidth
                                    role="iButton"
                                    text="Submit"
                                    bgcolor="#0C447D"
                                    borderColor="#0C447D"
                                    txtcolor="#FFFFFF"
                                    onPress={() => {
                                        navigation.navigate('Warehouse', {});
                                        saveKycStatus(true)
                                    }}
                                />
                            </View>
                        </View>
                    </ScrollView>
                </View>
            )}
            <Modal
                animationType="fade"
                transparent={true}
                visible={isVisible}
                onRequestClose={() => setIsVisible(false)}>
                <View
                    style={{
                        backgroundColor: '#5E5E5EB2',
                        width: '100%',
                        height: '100%',
                    }}></View>
                <View style={styles.modalContainer}>
                    <View style={styles.modalTitle}>
                        <Text
                            style={{
                                fontWeight: 'bold',
                                fontSize: 20,
                                lineHeight: 24,
                                alignItems: 'center',
                                color: '#1C1C1C',
                            }}>
                            Select documents
                        </Text>
                    </View>
                    <TouchableOpacity
                        onPress={() => setIsVisible(false)}
                        style={styles.DissmissBotton}>
                        <Dissmiss />
                    </TouchableOpacity>
                    <View style={styles.optionPosition}>
                        <TouchableOpacity style={styles.option} onPress={() => { }}>
                            <Text style={{ fontWeight: '600' }}>Gallery</Text>
                            <Text style={{ fontWeight: '600' }}>Choose an existing file</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.option} onPress={() => { }}>
                            <Text style={{ fontWeight: '600' }}>Camera</Text>
                            <Text style={{ fontWeight: '600' }}>Take a picture</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>
        </View>
    );
};

export default KycOwner;

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    DissmissBotton: {
        // backgroundColor: 'pink',
        position: 'absolute',
        width: 24,
        height: 24,
        justifyContent: 'center',
        alignItems: 'center',
        right: 24,
        top: 24,
    },
    modalContainer: {
        width: 312,
        height: 232,
        top: 257,
        left: 24,
        borderRadius: 8,
        backgroundColor: '#FFFFFF',
        // alignItems: 'center',
        position: 'absolute',
    },
    modalTitle: {
        position: 'absolute',
        width: 181,
        height: 24,
        justifyContent: 'center',
        alignItems: 'center',
        left: 65,
        top: 24,
    },
    optionPosition: {
        top: 70,
        marginHorizontal: '10%',
        alignItems: 'center',
        justifyContent: 'center',
    },
    option: {
        width: '100%',
        borderRadius: 8,
        height: 55,
        justifyContent: 'center',
        // backgroundColor: 'pink',
    },
    terms: {
        fontFamily: "NotoSerif-Regular",
        color: "black"
    }
});
