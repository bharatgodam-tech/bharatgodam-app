import React, { useState } from "react";
import { ActivityIndicator, Dimensions, Modal, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Dissmiss from "../assets/Dissmiss";
import ButtonWithAutoWidth from "./ButtonWithAutoWidth";
import StarFiled from "../assets/StarFilled";
import StarEmpty from "../assets/StarEmpty";
import textStyles from "./textStyles";
import { Booking, warehouseApi } from "../service/api";
import Toast from "react-native-toast-message";

type RatingModalProps = {
    isVisible: boolean;
    setIsVisible: (value: boolean) => void;
    bookingId?: string;
    onclose?: () => void;
}

const RatingModal: React.FC<RatingModalProps> = ({ isVisible, setIsVisible, onclose, bookingId }) => {
    const [rating, setRating] = useState<number>(0);

    const handleRating = (newRating: number) => {
        setRating(newRating);
    };

    const handleSubmit = async () => {
        try {
            console.log('handleSubmit with', bookingId!)
            const res = await Booking.get_bookings_by_bookingid(bookingId!)
            const temp = await warehouseApi.AddRating(rating, res.warehouse._id!)
            Toast.show({
                type: 'success',
                text1: 'Rating submitted successfully!',
                text2: 'Thank you for your feedback',
            })
            setIsVisible(false);
            setRating(0);
        } catch (error: any) {
            Toast.show({
                type: 'error',
                text1: 'Error adding rating!',
                text2: 'Please try again',
            })
        }
    }

    // Close modal when the overlay is pressed
    const handleOverlayPress = () => {
        setRating(0)
        setIsVisible(false)
    }

    return (
            <Modal
                animationType="fade"
                transparent={true}
                visible={isVisible}
                onRequestClose={() => setIsVisible(false)}
            >
                <TouchableOpacity
                    style={styles.modalOverlay} 
                    onPress={handleOverlayPress} // Close modal when clicked on overlay
                />
                <View style={styles.modalContainer} onStartShouldSetResponder={(e) => e.stopPropagation()}>
                    <TouchableOpacity onPress={() => {
                        setRating(0)
                        setIsVisible(false)
                    }} style={styles.DissmissBotton}>
                        <Dissmiss />
                    </TouchableOpacity>
                    <Text style={[styles.modalText, { top: 25 }]}>
                        Rate Our Services
                    </Text>
                    <View style={styles.optionPosition}>
                        <View style={styles.modalTitle}>
                            <Text style={textStyles.bodyB3}>
                                Rating({rating}/5)
                            </Text>
                            <View style={{ flexDirection: 'row', justifyContent: 'center', marginVertical: 10, gap: 16 }}>
                                {[1, 2, 3, 4, 5].map((star) => (
                                    <TouchableOpacity key={star} onPress={() => handleRating(star)}>
                                        {star <= rating ? <StarFiled /> : <StarEmpty />}
                                    </TouchableOpacity>
                                ))}
                            </View>
                            <View style={styles.buttonRow}>
                                <View style={styles.buttonHalf}>
                                    <ButtonWithAutoWidth
                                        role="iButton"
                                        text="Submit"
                                        bgcolor="#0C447D"
                                        borderColor="#0C447D"
                                        txtcolor="#FFFFFF"
                                        onPress={handleSubmit}
                                    />
                                </View>
                            </View>
                        </View>
                    </View>
                </View>
            </Modal>
    );
}

export default RatingModal;

const styles = StyleSheet.create({
    modalOverlay: {
        backgroundColor: '#5E5E5EB2',
        width: '100%',
        height: '100%',
    },
    modalContainer: {
        width: 350,
        height: 270,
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
        zIndex: 100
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
        fontWeight: '500',
        fontSize: 16,
        lineHeight: 19.2,
        color: '#1C1C1C',
        textAlign: 'center',
    },
    buttonRow: {
        width: '100%',
        marginHorizontal: '5%',
        flexDirection: 'row',
        justifyContent: 'center',
        marginTop: 32,
    },
    buttonHalf: {
        flexDirection: 'row',
        width: '90%',
    },
})