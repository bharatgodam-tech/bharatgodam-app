import { useNavigation } from '@react-navigation/native';
import { AxiosError } from 'axios';
import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View, SafeAreaView, KeyboardAvoidingView, Platform, ScrollView, Keyboard } from 'react-native';
import Toast from 'react-native-toast-message';
import CustomButton from '../../components/CustomButton';
import DropdownInput from '../../components/customDropdown';
import CustomInputText from '../../components/CustomInputText';
import HeaderComponent from '../../components/Header';
import { authApi, Booking, SendMlmessage } from '../../service/api';
import { FarmerBooking } from '../../types/entities';
import { convertDate } from '../../utils/date';
import { t } from 'i18next';

const WeightVerification = () => {
  const navigation = useNavigation();
  const [booking, setBooking] = useState<string[]>([]);
  const [selectedBooking, setselectedBooking] = useState('');
  const [StaticData, setStaticData] = useState<FarmerBooking[]>([]);
  const [bookingDetails, setBookingDetails] = useState<string[]>([]);
  const [isClickedCommodity, setIsClickedCommodity] = useState(false);
  // const [lot, setLot] = useState('');

  useEffect(() => {
    const getData = async () => {
      const response = await Booking.get_all_bookings_farmer();
      
      // Handle paginated response format
      let temp;
      if (response && response.data) {
        temp = response.data;
      } else if (Array.isArray(response)) {
        temp = response;
      } else {
        console.error('Unexpected response format:', response);
        temp = [];
      }
      
      temp = temp.filter(item => item.isAccepted && !item.isBookingDeposited && item.bookingId);
      setBooking(temp.map(item => item.bookingId));
      setStaticData(temp);
    };
    getData();
  }, []);

  const heading = [
    t('Name'),
    t('Email_id'),
    t('warehouse_name'),
    t('Commodity'),
    t('Start date'),
    t('End date'),
    t('Total weight'),
    t('Total actual weight'),
    t('Total no of bags'),
    t('Bag size'),
  ];

  const handleSelected = async (item: string | string[]) => {
    const selectedItem = Array.isArray(item) ? item[0] : item;
    setselectedBooking(selectedItem);
    const temp = StaticData[booking.indexOf(selectedItem)];
    const user_id = temp.user;
    const userDetails = await authApi.getUser(user_id);
    setBookingDetails([
      userDetails.firstName,
      userDetails.email,
      temp.warehouse.warehouse_name,
      temp.Commodity[0].name,
      convertDate(temp.fromDate),
      convertDate(temp.toDate),
      `${temp.totalWeight} MT`,
      `${temp.totalWeight} MT`,
      `${(temp as any).noOfBags || (temp as any).numberOfBags || 'N/A'}`,
      (() => {
        const bagSize = (temp as any).bagSize || (temp as any).bag_size || 'N/A';
        return bagSize !== 'N/A' ? bagSize.replace(/ kg$/i, '') : bagSize;
      })(),
    ]);
    setIsClickedCommodity(prev => !prev);
  };

  const renderText = (item: string, index: number) => (
    <View key={index} style={styles.requestTextContainer}>
      <Text style={styles.desc}>{item}</Text>
      <Text style={styles.value}>{bookingDetails[index]}</Text>
    </View>
  );

  const handleSendmessage = async () => {
    try {
      await SendMlmessage(selectedBooking);
      Toast.show({
        text1: 'Message sent successfully',
        type: 'success',
      });
      navigation.goBack();
    } catch (error) {
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: error instanceof AxiosError ? error?.response?.data.message : 'An error occurred',
      });
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <HeaderComponent title={t('Weight Verification')} />
      <KeyboardAvoidingView
        style={styles.keyboardAvoidingView}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 40 : 0}
      >
        <ScrollView
          contentContainerStyle={styles.scrollViewContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          keyboardDismissMode="on-drag"
        >
          <View style={styles.dropdownContainer}>
            <DropdownInput
              label="BookingId"
              placeholder={t('booking_id')}
              items={booking}
              selectedValue={selectedBooking}
              setSelectedValue={handleSelected}
            />
          </View>

          <View style={styles.content}>
            {bookingDetails.length > 0 && (
              <View style={styles.requestContainer}>
                {heading.map((item, index) => renderText(item, index))}
              </View>
            )}

            {/* <View style={styles.inputContainer}>
              <CustomInputText
                placeholder={t('Lot_number')}
                onTextChange={setLot}
              /> */}
            {/* </View> */}
            <View style={styles.buttonContainer}>
            <CustomButton
              role="iButton"
              disabled={selectedBooking === ''}
              text="Verifysend"
              txtcolor="#FFFFFF"
              bgcolor="#0C447D"
              borderColor="#0C447D"
              onPress={handleSendmessage}
            /></View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default WeightVerification;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fff',
  },
  keyboardAvoidingView: {
    flex: 1,
  },
  scrollViewContent: {
    flexGrow: 1,
    paddingBottom: 20,
  },
  dropdownContainer: {
    paddingHorizontal: 16,
    marginTop: 12,
    zIndex: 10,
  },
  content: {
    paddingHorizontal: 16,
    marginTop: 16,
  },
  requestContainer: {
    width: '100%',
    borderColor: '#C1C4C2',
    borderWidth: 1,
    borderRadius: 8,
    padding: 16,
    marginBottom: 16,
  },
  inputContainer: {
    borderWidth: 1,
    borderRadius: 7,
    marginBottom: 16,
  },
  buttonContainer: {
    alignItems: 'center',
    marginTop: 16,
  },
  requestTextContainer: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  desc: {
    fontFamily: 'NotoSerif-Regular',
    color: 'black',
    fontSize: 12,
    flex: 1,
  },
  value: {
    fontFamily: 'Poppins-SemiBold',
    color: 'black',
    fontSize: 11,
    flex: 1,
  },
});
