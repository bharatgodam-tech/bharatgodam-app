import React from 'react';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { NativeStackScreenProps } from 'react-native-screens/lib/typescript/native-stack/types';
import Location from '../../assets/Location';
import textStyles from '../../components/textStyles';
import { RootStackParamList } from '../../types/navigationTypes';
import HeaderComponent from '../../components/Header';
import { t } from 'i18next';

type PendingScreenProps = NativeStackScreenProps<RootStackParamList, 'PendingBookingDetails'>;

const PendingBookingDetails: React.FC<PendingScreenProps> = ({ route }) => {
  const { data: booking } = route.params;
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#ffffff' }}>
      <View style={{ alignItems: 'center', marginTop: 32 }}>
      <HeaderComponent title={t('Booking Pending')} />
        <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}>
          <Text style={[textStyles.bodyB3, { color: 'black', marginLeft: 8 }]}>
            {booking?.warehouse?.warehouse_name}
          </Text>
        </View>
        <View style={{ width: 328, backgroundColor: '#FFF8E1', marginVertical: 24, borderRadius: 8, paddingVertical: 12, paddingHorizontal: 8, gap: 12 }}>
          <Text style={[textStyles.bodyB3, { color: '#1C1C1C' }]}>{t("Your booking request is being processed.")}</Text>
          <Text style={[textStyles.bodyB3, { color: '#1C1C1C' }]}>{t("Please wait while we verify your details and confirm your booking.")}</Text>
        </View>
        <Text style={[textStyles.bodyB3, { color: '#1C1C1C', width: 328 }]}>{t("You will be notified once your booking status is updated.")}</Text>
      </View>
    </SafeAreaView>
  );
};

export default PendingBookingDetails;

const styles = StyleSheet.create({});
