import React, {useState} from 'react';
import {ScrollView, StyleSheet, Text, TextInput, View, TouchableOpacity, Platform} from 'react-native';
import Location from '../../assets/Location';
import ButtonWithAutoWidth from '../../components/ButtonWithAutoWidth';
import HeaderComponent from '../../components/Header';
import textStyles from '../../components/textStyles';
//import { NavigationProp, useNavigation } from '@react-navigation/native'
import {SafeAreaView} from 'react-native-safe-area-context';
import {NativeStackScreenProps} from 'react-native-screens/lib/typescript/native-stack/types';
import {Booking} from '../../service/api';
import {RootStackParamList} from '../../types/navigationTypes';
import {convertDate} from '../../utils/date';
import { KeyboardAvoidingView } from 'react-native';
import { t } from 'i18next';
type CancelScreenProps = NativeStackScreenProps<
  RootStackParamList,
  'CancelBooking'
>;
const CancelBooking: React.FC<CancelScreenProps> = ({navigation, route}) => {
  const {booking, warehouse} = route.params;
  const [checked, setChecked] = useState('');
  const [text, setText] = useState('');

  const handlecancelBooking = async () => {
    console.log('Reason for rejection : ', text || checked);
    try {
      const canceled_booking = await Booking.cancel_booking(
        booking._id,
        text || checked,
      );
      console.log(canceled_booking, 100);
      navigation.goBack();
    } catch (error) {
      console.log('Error in booking : ', error);
    }
  };
  return (
    <SafeAreaView style={{flex: 1, backgroundColor: 'white'}}>
      <HeaderComponent title={t('Cancel booking')} />
      <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === 'ios' ? 'height' : 'height'}
        >

      <ScrollView>
        <View style={{alignItems: 'center'}}>
          <View>
            <Text style={[textStyles.headingH6_5, {color: 'black'}]}>
              {warehouse?.warehouse_name}
            </Text>
          </View>
          <View style={{flexDirection: 'row', alignItems: 'center'}}>
            <View style={{padding: 5}}>
              <Location />
            </View>
            <Text style={[textStyles.bodyB3, {color: 'black'}]}>
              {warehouse?.locality_area},{warehouse?.city}
            </Text>
          </View>
          <Text
            style={[
              textStyles.headingH8,
              {color: '#1C1C1C', width: 328, marginVertical: 16},
            ]}>
              {t("AreYouSure")}
          </Text>
          <View style={{gap: 8, marginHorizontal: 16}}>
            <View style={{flexDirection: 'row'}}>
              <View style={{width: 164, height: 24}}>
                <Text
                  style={[
                    textStyles.bodyTable,
                    {color: '#1C1C1C', textAlign: 'left'},
                  ]}>
                  {t('Booking ID')}
                </Text>
              </View>
              <View style={{width: 164, height: 24}}>
                <Text style={[textStyles.headingH8, {color: '#1C1C1C'}]}>
                  {booking.bookingId || booking._id}
                </Text>
              </View>
            </View>
            <View style={{flexDirection: 'row'}}>
              <View style={{width: 164, height: 24}}>
                <Text
                  style={[
                    textStyles.bodyTable,
                    {color: '#1C1C1C', textAlign: 'left'},
                  ]}>
                  {t('Start Date')}
                </Text>
              </View>
              <View style={{width: 164, height: 24}}>
                <Text style={[textStyles.headingH8, {color: '#1C1C1C'}]}>
                  {convertDate(booking.fromDate)}
                </Text>
              </View>
            </View>
          </View>
          <View
            style={{
              width: 328,
              backgroundColor: '#FFFFFF',
              marginTop: 16,
              borderRadius: 8,
              paddingVertical: 12,
              paddingHorizontal: 14,
              gap: 12,
            }}>
            <Text style={[textStyles.bodyB3, {color: '#1C1C1C'}]}>
              {t('Please select a reason or mention the reasons to cancel the booking.')}
            </Text>
            <View style={{gap: 8}}>
              <View style={styles.radioButton}>
                <TouchableOpacity
                  style={styles.radioButtonContainer}
                  onPress={() => setChecked('Change in plans')}
                >
                  <View style={styles.radioOuter}>
                    {checked === 'Change in plans' && <View style={styles.radioInner} />}
                  </View>
                </TouchableOpacity>
                <Text style={[textStyles.bodyB3, {color: '#151515'}]}>
                  {t('Change in plans')}
                </Text>
              </View>
              <View style={styles.radioButton}>
                <TouchableOpacity
                  style={styles.radioButtonContainer}
                  onPress={() => setChecked('No longer required')}
                >
                  <View style={styles.radioOuter}>
                    {checked === 'No longer required' && <View style={styles.radioInner} />}
                  </View>
                </TouchableOpacity>
                <Text style={[textStyles.bodyB3, {color: '#151515'}]}>
                  {t('No longer required')}
                </Text>
              </View>
              <View style={styles.radioButton}>
                <TouchableOpacity
                  style={styles.radioButtonContainer}
                  onPress={() => setChecked('Found a better alternative')}
                >
                  <View style={styles.radioOuter}>
                    {checked === 'Found a better alternative' && <View style={styles.radioInner} />}
                  </View>
                </TouchableOpacity>
                <Text style={[textStyles.bodyB3, {color: '#151515'}]}>
                  {t('Found a better alternative')}
                </Text>
              </View>
              <View style={styles.radioButton}>
                <TouchableOpacity
                  style={styles.radioButtonContainer}
                  onPress={() => setChecked('other')}
                >
                  <View style={styles.radioOuter}>
                    {checked === 'other' && <View style={styles.radioInner} />}
                  </View>
                </TouchableOpacity>
                <Text style={[textStyles.bodyB3, {color: '#151515'}]}>
                  {t('other')}
                </Text>
              </View>
            </View>
            <TextInput
              multiline={true}
              placeholder={t("eg. Change in plans")}
              placeholderTextColor={'#CCCCCC'}
              style={[
                text === '' ? textStyles.bodyB3 : textStyles.headingH8,
                {
                  width: 297,
                  height: 120,
                  borderRadius: 8,
                  borderWidth: 1,
                  borderColor: '#9F9F9F',
                  color: 'black',
                  padding: 16,
                  flex: 1,
                  textAlignVertical: 'top',
                  justifyContent: 'flex-start',
                  backgroundColor: 'white',
                },
              ]}
              onChangeText={text => setText(text)}
              value={text}></TextInput>
          </View>
        </View>
        <View
          style={{
            marginHorizontal: '5%',
            marginVertical: '4%',
            flexDirection: 'row',
            justifyContent: 'space-between',
            marginBottom: '7%',
          }}>
          <View style={{width: '48%'}}>
            <ButtonWithAutoWidth
              role="iButton"
              text={t("Back")}
              borderColor="#07294B"
              txtcolor="#07294B"
              onPress={() => {
                navigation.goBack();
              }}
            />
          </View>
          <View style={{width: '48%'}}>
            <ButtonWithAutoWidth
              role="iButton"
              text={t("Cancel booking")}
              bgcolor="#0C447D"
              borderColor="#0C447D"
              txtcolor="#FFFFFF"
              disabled={text === '' && checked === ''}
              onPress={handlecancelBooking}
            />
          </View>
        </View>
      </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default CancelBooking;

const styles = StyleSheet.create({
  radioButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  radioButtonContainer: {
    marginRight: 8,
  },
  radioOuter: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#0C447D',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'white',
  },
  radioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#0C447D',
  },
});
