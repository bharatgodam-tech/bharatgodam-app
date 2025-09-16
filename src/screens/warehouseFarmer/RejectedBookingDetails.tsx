import React from 'react';
import {Alert, Linking, SafeAreaView, StyleSheet, Text, View} from 'react-native';
import {TouchableOpacity} from 'react-native-gesture-handler';
import {NativeStackScreenProps} from 'react-native-screens/lib/typescript/native-stack/types';
import Call from '../../assets/Call';
import Location from '../../assets/Location';
import CustomButton from '../../components/CustomButton';
import HeaderComponent from '../../components/Header';
import textStyles from '../../components/textStyles';
import {RootStackParamList} from '../../types/navigationTypes';
import { t } from 'i18next';
type SearchScreenProps = NativeStackScreenProps<
  RootStackParamList,
  'RejectedBookingDetails'
>;

const RejectedBookingDetails: React.FC<SearchScreenProps> = ({
  navigation,
  route,
}) => {
  //const navigation = useNavigation<NavigationProp<Record<string, object>>>();
  const {booking} = route.params;
  console.log('booking : ', booking);

  const makePhoneCall = async (number: string) => {
    console.log('makePhoneCall');
    try {
      const supported = await Linking.canOpenURL(`tel:${number}`);
      console.log('makePhoneCall2');
      if (supported) {
        Linking.openURL(`tel:${number}`);
      } else {
        Alert.alert(
          'Unable to open phone app',
          'This feature does not work in the simulator. Please try on a physical device.',
        );
      }
    } catch (error) {
      console.log('makePhoneCall error: ', error);
    }
  };

  return (
    <SafeAreaView style={{flex: 1, backgroundColor: '#ffffff'}}>
      <HeaderComponent title={t('Booking rejected')} />
      <View style={{alignItems: 'center'}}>
        <View>
          <Text style={[textStyles.headingH6_5, {color: 'black'}]}>
            {booking?.warehouse?.warehouse_name}
          </Text>
        </View>
        <View style={{flexDirection: 'row', alignItems: 'center'}}>
          <View style={{padding: 5}}>
            <Location />
          </View>
          <Text
            style={[
              textStyles.bodyB3,
              {color: 'black'},
            ]}>{`${booking?.warehouse?.city}, ${booking?.warehouse?.State}`}</Text>
        </View>
        <View
          style={{
            width: 328,
            backgroundColor: '#F7F7F7',
            marginVertical: 24,
            borderRadius: 8,
            paddingVertical: 12,
            paddingHorizontal: 8,
            gap: 12,
          }}>
          <Text style={[textStyles.bodyB3, {color: '#1C1C1C'}]}>
            {t("We are sorry, your booking for the warehouse is rejected due to the following reasons")}
          </Text>
          <View style={{gap: 4}}>
            <Text style={[textStyles.bodyB3, {color: '#1C1C1C'}]}>
              {' '}
              &bull; {t("Missing information")}
            </Text>
            <Text style={[textStyles.bodyB3, {color: '#1C1C1C'}]}>
              {' '}
              &bull; {t("Missing information")}
            </Text>
            <Text style={[textStyles.bodyB3, {color: '#1C1C1C'}]}>
              {' '}
              &bull; {t("Missing information")}
            </Text>
          </View>
        </View>
        <Text style={[textStyles.bodyB3, {color: '#1C1C1C', width: 328}]}>
          {t("Please revise your application according to the feedback provided.")}
        </Text>
        <Text
          style={[
            textStyles.bodyB3,
            {color: '#1C1C1C', width: 328, marginTop: 24},
          ]}>
          {t("You can search for available warehouses and try booking again.")}
        </Text>
        <View style={{marginTop: 16, marginBottom: 24}}>
          <CustomButton
            text={t("Search warehouse")}
            txtcolor="#FFFFFF"
            bgcolor="#0C447D"
            borderColor="#0C447D"
            role="iButton"
            onPress={() => navigation.navigate('SearchWarehouse')}
          />
        </View>
        <View style={{gap: 8, flexDirection: 'row'}}>
          <Text style={[textStyles.bodyB3, {color: '#1C1C1C'}]}>
            {t("For further inquiries,")}
          </Text>
          <View style={{flexDirection: 'row', gap: 8}}>
            <Call />
            <TouchableOpacity
              onPress={() => {
                makePhoneCall(`+91${booking?.warehouse.mobile_number}`);
              }}>
              <Text style={[textStyles.buttonTextUnderline]}>
                +91{booking?.warehouse.mobile_number}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default RejectedBookingDetails;

const styles = StyleSheet.create({});
