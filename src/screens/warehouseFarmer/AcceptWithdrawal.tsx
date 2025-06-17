import {
    View,
    Text,
    StatusBar,
    ScrollView,
    StyleSheet,
    Image,
    TouchableOpacity,
    Modal,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import Arrow from '../../assets/Arrow';
import Dissmiss from '../../assets/Dissmiss';
import ButtonWithAutoWidth from '../../components/ButtonWithAutoWidth';
import HeaderComponent from '../../components/Header';
import { NativeStackScreenProps } from 'react-native-screens/lib/typescript/native-stack/types';
import { RootStackParamList } from '../../types/navigationTypes';
import Toast from 'react-native-toast-message';
import { Booking, shippingApi } from '../../service/api';
import { FarmerBooking } from '../../types/entities';
import { formatDate } from '../../utils/date';
import { useTranslation } from 'react-i18next';
//import Arrow from '../Assets/arrow.svg';

type AcceptWithdrawalScreenProps = NativeStackScreenProps<
    RootStackParamList,
    'AcceptWithdrawal'
>;

type DetailProps = {
    label: string;
    value: string;
}
const AcceptWithdrawal: React.FC<AcceptWithdrawalScreenProps> = ({ navigation, route }) => {
    const [modalVisible, setModalVisible] = React.useState<boolean | undefined>(false);
    const [booking, setBooking] = useState<FarmerBooking | null>(null)
    const { bookingId } = route.params
    const [loading, setLoading] = useState<boolean>(true);
  const {t} = useTranslation();

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true); // Start loading
            console.log('bookasdadingId', bookingId)
            try {
                const response = await Booking.get_bookings_by_bookingid(bookingId);
                console.log('response==', response.Commodity);

                console.log('12===',response.gradeDetails);
                setBooking(response);
                console.log('response.shippingDetails==', response.shippingDetails);
            } catch (error) {
                console.log('Error fetching booking:', error);
                Toast.show({
                    type: 'error',
                    text1: 'Error',
                    text2: 'Failed to fetch booking data.',
                });
            } finally {
                setLoading(false); // Stop loading
            }
        }
        fetchData();
    }, [bookingId]);


    if (loading) {
        
        return (
            <View style={styles.loadingContainer}>
                <Text style={{ color: '#333'}}>Loading...</Text>
            </View>
        );
    }

    if (!booking) {
        return (
            <View style={styles.loadingContainer}>
                <Text style={{ color: '#333'}}>No booking data available.</Text>
            </View>
        );
    }

    const handleAccept = async () => {
        try {
            // const res = await shippingApi.updateShipping(booking.shippingDetails[0], {
            //     'status': 'Approved'
            // })
            // console.log(res.data.data);

            console.log("accepted");
            Toast.show({
                type: 'success',
                text1: 'Success',
                text2: 'Grading accepted Successfully',
            })
            navigation.navigate('Dashboard')
        } catch (error: any) {
            console.log(error?.response.data.error);

            Toast.show({
                type: 'error',
                text1: 'An error occurred',
                text2: error?.response.data.error || error?.response.data.message,
            })
            throw error
        }
    }

    const handleReject = async () => {
        try {
            // const res = await shippingApi.updateShipping(booking.shippingDetails[booking.shippingDetails.length - 1], {
            //     'status': 'Rejected'
            // })
            // console.log(res.data.data);
            Toast.show({
                type: 'error',
                text1: 'Rejected',
                text2: 'Grading is rejected',
            })
            setModalVisible(false)
        } catch (error: any) {
            console.log(error.response.data.error);
        }

    }
    return (
        <>{booking &&
            <View style={{ flex: 1, backgroundColor: '#F7F7F7' }}>
                <HeaderComponent title='Grading and expiry date confirmation' onPressBack={() => {
                    navigation.navigate('Dashboard')
                }} />
                <ScrollView>
                    <View style={{ marginTop: 20 }}>
                        <Text
                            style={{
                                color: '#1C1C1C',
                                fontSize: 15,
                                fontFamily: 'Poppins-Regular',
                                marginLeft: 20,
                            }}>
                            {t("pls_accept")}
                        </Text>
                        <Text
                            style={{
                                color: '#1C1C1C',
                                fontSize: 15,
                                fontFamily: 'Poppins-SemiBold',
                                marginLeft: 20,
                            }}>
                            {t("booking ID")} {bookingId}
                        </Text>
                    </View>
                    <View style={{ marginLeft: 20, flexDirection: 'row', marginTop: 20 }}>
                        <Text
                            style={{
                                color: '#1C1C1C',
                                fontSize: 15,
                                fontFamily: 'Poppins-Regular',
                            }}>
                            {t("Commodity")} :
                        </Text>
                        <Text
                            style={{
                                color: '#1C1C1C',
                                fontSize: 15,
                                fontFamily: 'Poppins-SemiBold',
                            }}>
                            {'  '} {booking?.Commodity[0].name}
                        </Text>
                    </View>
                    <View
                        style={{
                            backgroundColor: '#FFFFFF',
                            margin: 20,
                            borderRadius: 8,
                            padding: 10,
                        }}>
                        <View style={{ flexDirection: 'row' }}>
                            <Image
                                source={{ uri: booking?.warehouse?.logo }}
                                style={{ height: 80, width: 80 }}
                            />
                            <View style={{ marginLeft: 10, marginTop: 15 }}>
                                <Text
                                    style={{
                                        color: '#1C1C1C',
                                        fontSize: 15,
                                        fontFamily: 'Poppins-Medium',
                                    }}>
                                    {t("Photo")}
                                </Text>
                                <Text
                                    style={{
                                        color: '#707371',
                                        fontSize: 15,
                                        fontFamily: 'Poppins-Medium',
                                    }}>
                                    2 MB
                                </Text>
                            </View>
                        </View>
                        <DetailItem label="Foreign matter (% by weight)" value={booking.gradeDetails.foreignMatter} />
                        <DetailItem label="Other food grains (% by weight)" value={booking.gradeDetails.otherFoodGrain} />
                        <DetailItem label="Other wheat (% by weight)" value={booking.gradeDetails.other} />
                        <DetailItem label="Damaged grain (% by weight)" value={booking.gradeDetails.damagedGrain} />
                        <DetailItem
                            label="Immature and shrivelled grains (% by weight)"
                            value={booking.gradeDetails.foreignMatter}
                        />
                        <DetailItem label="Weevilled grains (% by weight)" value={booking.gradeDetails.weevilledGrain} />
                        <View style={styles.gradeContainer}>
                            <Text style={styles.gradeLabel}>{t("Overall grade")}</Text>
                            <View style={styles.gradeBox}>
                                <Text style={styles.gradeText}>{booking.gradeDetails.grade}</Text>
                            </View>
                        </View>
                        <DetailItem label="Revalidation date" value={formatDate(booking.gradeDetails.depositDate)} />
                        <DetailItem label="Expiry date" value={formatDate(booking.gradeDetails.expiraryDate)} />
                    </View>
                    <View
                        style={{
                            flexDirection: 'row',
                            justifyContent: 'space-evenly',
                            marginBottom: 20,
                        }}>
                        <TouchableOpacity
                            style={{
                                width: 150,
                                paddingVertical: 15,
                                borderRadius: 8,
                                alignItems: 'center',
                                marginVertical: 10,
                                borderColor: '#07294B',
                                borderWidth: 1,
                            }}
                            onPress={() => {
                                setModalVisible(true)
                            }}>
                            <Text style={{ fontSize: 18, color: '#07294B', fontWeight: '600' }}>
                                {t("Reject")}{' '}
                            </Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={{
                                width: 150,
                                paddingVertical: 15,
                                borderRadius: 8,
                                alignItems: 'center',
                                marginVertical: 10,
                                backgroundColor: '#0C447D',
                            }}
                            onPress={() => handleAccept()}>
                            <Text style={{ fontSize: 18, color: '#FFFFFF', fontWeight: '600' }}>
                                {t("Accept")}
                            </Text>
                        </TouchableOpacity>
                    </View>
                </ScrollView>
            </View>
        }
            <Modal
                animationType="fade"
                transparent={true}
                visible={modalVisible}
                onRequestClose={() => setModalVisible(false)}
            >
                <View style={styles.modalOverlay1} />
                <View style={styles.modalContainer1}>
                    <TouchableOpacity onPress={() => setModalVisible(false)} style={styles.DissmissBotton1}>
                        <Dissmiss />
                    </TouchableOpacity>
                    <View style={styles.optionPosition1}>
                        <View style={styles.modalTitle1}>
                            <Text style={styles.modalText1}>
                                {t("AreYouSure")}
                            </Text>
                            <View style={styles.buttonRow1}>
                                <View style={styles.buttonHalf1}>
                                    <ButtonWithAutoWidth
                                        txtcolor="#07294B"
                                        borderColor="#07294B"
                                        text="Go back"
                                        role="iButton"
                                        onPress={() => setModalVisible(false)}
                                    />
                                </View>
                                <View style={styles.buttonHalf1}>
                                    <ButtonWithAutoWidth
                                        role="iButton"
                                        text="Yes,reject"
                                        bgcolor="#0C447D"
                                        borderColor="#0C447D"
                                        txtcolor="#FFFFFF"
                                        onPress={() => handleReject()}
                                    />
                                </View>
                            </View>
                        </View>
                    </View>
                </View>
            </Modal>

        </>

    );
};
const DetailItem: React.FC<DetailProps> = ({ label, value }) => {
    return (
        <View style={{ flexDirection: 'row', marginVertical: 20 }}>
            <View style={{ width: '71%' }}>
                <Text
                    style={{
                        color: '#1C1C1C',
                        fontSize: 15,
                        fontFamily: 'Poppins-Regular',
                    }}>
                    {label}
                </Text>
            </View>
            <View>
                <Text
                    style={{
                        color: '#1C1C1C',
                        fontSize: 15,
                        fontFamily: 'Poppins-SemiBold',
                    }}>
                    {value}
                </Text>
            </View>
        </View>
    );
};
const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#F5F5F5',
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        color: '#000',
        alignItems: 'center',
    },
    headerText: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 10,
    },
    subText: {
        fontSize: 14,
        marginBottom: 20,
    },
    boldText: {
        fontWeight: 'bold',
    },
    commodityText: {
        fontSize: 16,
        marginBottom: 20,
    },
    card: {
        backgroundColor: '#fff',
        borderRadius: 10,
        padding: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 5,
        marginBottom: 20,
    },
    image: {
        width: 50,
        height: 50,
        borderRadius: 5,
    },
    fileSize: {
        fontSize: 12,
        color: '#888',
        marginVertical: 5,
    },
    detailsContainer: {
        marginTop: 10,
    },
    detailItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginVertical: 5,
    },
    label: {
        fontSize: 16,
        color: '#333',
    },
    value: {
        fontSize: 16,
        color: '#333',
    },
    gradeContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginVertical: 10,
    },
    gradeLabel: {
        fontSize: 16,
        color: '#333',
    },
    gradeBox: {
        backgroundColor: '#E0F7F4',
        paddingVertical: 5,
        paddingHorizontal: 10,
        borderRadius: 5,
    },
    gradeText: {
        fontSize: 16,
        color: '#00A676',
    },
    buttonContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    rejectButton: {
        backgroundColor: '#E0E0E0',
        padding: 15,
        borderRadius: 5,
        flex: 1,
        marginRight: 10,
        alignItems: 'center',
    },
    acceptButton: {
        backgroundColor: '#0057D9',
        padding: 15,
        borderRadius: 5,
        flex: 1,
        alignItems: 'center',
    },
    buttonText: {
        color: '#fff',
        fontWeight: 'bold',
    },
    modalOverlay: {
        backgroundColor: '#5E5E5EB2',
        width: '100%',
        height: '100%',
    },
    modalText: {
        fontWeight: '500',
        fontSize: 16,
        lineHeight: 19.2,
        color: '#1C1C1C',
        textAlign: 'center',
    },
    modalOverlay1: {
        backgroundColor: '#5E5E5EB2',
        width: '100%',
        height: '100%',
    },
    modalContainer1: {
        width: 330,
        height: 222,
        top: 257,
        left: 16,
        borderRadius: 8,
        backgroundColor: '#FFFFFF',
        position: 'absolute',
    },
    DissmissBotton1: {
        position: 'absolute',
        width: 24,
        height: 24,
        justifyContent: 'center',
        alignItems: 'center',
        right: 22,
        top: 24,
    },
    optionPosition1: {
        top: 70,
        marginHorizontal: '10%',
        alignItems: 'center',
        justifyContent: 'center',
    },
    modalTitle1: {
        top: 36,
        position: 'absolute',
        width: 285,
        height: 38,
        justifyContent: 'center',
        alignItems: 'center',
    },
    modalText1: {
        fontWeight: '500',
        fontSize: 16,
        lineHeight: 19.2,
        color: '#1C1C1C',
        textAlign: 'center',
    },
    buttonRow1: {
        width: '100%',
        marginHorizontal: '5%',
        marginVertical: '2%',
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 32,
    },
    buttonHalf1: {
        flexDirection: 'row',
        width: '48%',
    },
});
export default AcceptWithdrawal;