import React, { useState } from 'react';
import {
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Dimensions,
  Platform,
} from 'react-native';
import Toast from 'react-native-toast-message';
import Dissmiss from '../assets/Dissmiss';
import StarEmpty from '../assets/StarEmpty';
import StarFiled from '../assets/StarFilled';
import { Booking, warehouseApi } from '../service/api';
import ButtonWithAutoWidth from './ButtonWithAutoWidth';
import textStyles from './textStyles';
import { useTranslation } from 'react-i18next';

type RatingModalProps = {
  isVisible: boolean;
  setIsVisible: (value: boolean) => void;
  bookingId?: string;
  onclose?: () => void;
};

const RatingModal: React.FC<RatingModalProps> = ({
  isVisible,
  setIsVisible,
  onclose,
  bookingId,
}) => {
  const [rating, setRating] = useState<number>(0);
  const { width, height } = Dimensions.get('window');
  const { t } = useTranslation();

  const handleRating = (newRating: number) => {
    setRating(newRating);
  };

  const handleSubmit = async () => {
    console.log('12==1',bookingId);
    
    try {
      if (!bookingId) throw new Error('Invalid booking ID');
      const res = await Booking.get_bookings_by_bookingid(bookingId);
      const warehouseId = res?.warehouse?._id;

      if (!warehouseId) throw new Error('Warehouse ID not found');

      await warehouseApi.AddRating(rating, warehouseId);

      Toast.show({
        type: 'success',
        text1: t('Rating submitted successfully!'),
        text2: t('Thank you for your feedback'),
      });

      setTimeout(() => {
        setRating(0);
        setIsVisible(false);
      }, 2000);
    } catch (error) {
      console.error('Rating Error:', error);
      Toast.show({
        type: 'error',
        text1: t('Error adding rating!'),
        text2: t('Please try again'),
      });
    }
  };

  const handleOverlayPress = () => {
    setRating(0);
    setIsVisible(false);
  };

  return (
    <Modal
      animationType="fade"
      transparent
      visible={isVisible}
      onRequestClose={handleOverlayPress}>
      <TouchableOpacity style={styles.modalOverlay} onPress={handleOverlayPress} />

      <View style={[styles.modalContainer, { width: width * 0.9, top: height / 3 }]}>
        <TouchableOpacity
          onPress={handleOverlayPress}
          style={styles.dismissButton}>
          <Dissmiss />
        </TouchableOpacity>

        <Text style={styles.modalTitle}>{t('Rate Our Services')}</Text>

        <View style={styles.ratingContent}>
          <Text style={textStyles.bodyB3}>
            {t('Rating')} ({rating}/5)
          </Text>
          <View style={styles.starsRow}>
            {[1, 2, 3, 4, 5].map(star => (
              <TouchableOpacity key={star} onPress={() => handleRating(star)}>
                {star <= rating ? <StarFiled /> : <StarEmpty />}
              </TouchableOpacity>
            ))}
          </View>
          <View style={styles.buttonWrapper}>
            <ButtonWithAutoWidth
              role="iButton"
              text={t('Submit')}
              bgcolor="#0C447D"
              borderColor="#0C447D"
              txtcolor="#FFFFFF"
              onPress={handleSubmit}
            />
          </View>
        </View>
      </View>
      <Toast />
    </Modal>
  );
};

export default RatingModal;

const styles = StyleSheet.create({
  modalOverlay: {
    backgroundColor: '#5E5E5EB2',
    position: 'absolute',
    width: '100%',
    height: '100%',
  },
  modalContainer: {
    alignSelf: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    padding: 16,
    position: 'absolute',
    zIndex: 1000,
  },
  dismissButton: {
    position: 'absolute',
    right: 16,
    top: 16,
    zIndex: 10,
  },
  modalTitle: {
    fontWeight: '500',
    fontSize: 16,
    lineHeight: 22,
    color: '#1C1C1C',
    textAlign: 'center',
    marginTop: 24,
  },
  ratingContent: {
    marginTop: 48,
    alignItems: 'center',
  },
  starsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginVertical: 12,
    gap: 16,
  },
  buttonWrapper: {
    marginTop: 24,
    width: '90%',
    alignSelf: 'center',
  },
});
