import {Image, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import HeaderComponent from '../../components/Header';
import textStyles from '../../components/textStyles';
import Location from '../../assets/Location';
import {NativeStackScreenProps} from 'react-native-screens/lib/typescript/native-stack/types';
import {RootStackParamList} from '../../types/navigationTypes';
import {convertDate} from '../../utils/date';
type AcceptedScreenProps = NativeStackScreenProps<
  RootStackParamList,
  'AcceptedBookingDetails'
>;
const AcceptedBookingDetails: React.FC<AcceptedScreenProps> = ({route}) => {
  const {booking, warehouse} = route.params;
  console.log(booking?.fromDate,booking?.toDate,100)
  return (
    <View>
      <HeaderComponent title={'Booking accepted'} />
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
        <View style={{alignItems: 'center', marginTop: 16, marginBottom: 24}}>
          <Image
            source={{
              uri: 'https://s3-alpha-sig.figma.com/img/eda3/a744/06b063ca426f3e1483290b1c01ebba1d?Expires=1717372800&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=SeCb2zn23HyRPqCyiXG10b3PuCPoMWE0zCCr2Vz1Wo-GQ5gkNtBX1wlFJ9wEIdDsRifbcuu9ofJW9ujmOYilnrMAVN2iWdPsKVZM7q1TCGY~2iYuFHqszpzXFik7WkokC1m83JEjH5oHjKcBTZDsP6Cv0StFRZkzI1LjyH1U1AUXiz27C~6rUMhA8BK5LiZcwjIk2YNuiFG-IqTfiKlORrStMwdOTHkyowQZx7VsLDOmFNMjGf6ZUAjWgCFV1Nk3xUPcz5iP1ZfrxoHH-UAL4PMfaOa7vbK3ZvsNclx4zQlALZLg0HfrYBU5lu6XSFCSWpMo4zF4Vky36mTRhctGOg__',
            }}
            style={{width: 327, height: 130, borderRadius: 8}}
          />
        </View>
        <Text style={[textStyles.bodyB3, {color: '#1C1C1C', width: 326}]}>
          Your warehouse booking is accepted and the booking details are{' '}
        </Text>
        <View
          style={{
            borderRadius: 8,
            borderWidth: 1,
            padding: 8,
            gap: 8,
            backgroundColor: '#FFFFFF',
            borderColor: '#C1C4C2',
            marginTop: 16,
          }}>
          <View style={{flexDirection: 'row', gap: 24}}>
            <View style={{width: 144, height: 24, paddingVertical: 4}}>
              <Text
                style={[
                  textStyles.bodyTable,
                  {color: '#1C1C1C', textAlign: 'left'},
                ]}>
                Booking ID
              </Text>
            </View>
            <View style={{width: 144, height: 24, paddingVertical: 4}}>
              <Text style={[textStyles.headingH8, {color: '#1C1C1C'}]}>
                {booking._id}
              </Text>
            </View>
          </View>
          <View style={{flexDirection: 'row', gap: 24}}>
            <View style={{width: 144, height: 24, paddingVertical: 4}}>
              <Text
                style={[
                  textStyles.bodyTable,
                  {color: '#1C1C1C', textAlign: 'left'},
                ]}>
                Commodity
              </Text>
            </View>
            <View style={{width: 144, height: 24, paddingVertical: 4}}>
              <Text style={[textStyles.headingH8, {color: '#1C1C1C'}]}>
                {booking?.Commodity[0].name || ''}
              </Text>
            </View>
          </View>
          <View style={{flexDirection: 'row', gap: 24}}>
            <View style={{width: 144, height: 24, paddingVertical: 4}}>
              <Text
                style={[
                  textStyles.bodyTable,
                  {color: '#1C1C1C', textAlign: 'left'},
                ]}>
                Requested capacity
              </Text>
            </View>
            <View style={{width: 144, height: 24, paddingVertical: 4}}>
              <Text style={[textStyles.headingH8, {color: '#1C1C1C'}]}>
                {booking?.totalWeight} MT
              </Text>
            </View>
          </View>
          <View style={{flexDirection: 'row', gap: 24}}>
            <View style={{width: 144, height: 24, paddingVertical: 4}}>
              <Text
                style={[
                  textStyles.bodyTable,
                  {color: '#1C1C1C', textAlign: 'left'},
                ]}>
                Start date
              </Text>
            </View>
            <View style={{width: 144, height: 24, paddingVertical: 4}}>
              <Text style={[textStyles.headingH8, {color: '#1C1C1C'}]}>
                {convertDate(booking?.fromDate)}
              </Text>
            </View>
          </View>
          <View style={{flexDirection: 'row', gap: 24}}>
            <View style={{width: 144, height: 24, paddingVertical: 4}}>
              <Text
                style={[
                  textStyles.bodyTable,
                  {color: '#1C1C1C', textAlign: 'left'},
                ]}>
                End date
              </Text>
            </View>
            <View style={{width: 144, height: 24, paddingVertical: 4}}>
              <Text style={[textStyles.headingH8, {color: '#1C1C1C'}]}>
                {convertDate(booking?.toDate)}
              </Text>
            </View>
          </View>
          <View style={{flexDirection: 'row', gap: 24}}>
            <View style={{width: 144, height: 24, paddingVertical: 4}}>
              <Text
                style={[
                  textStyles.bodyTable,
                  {color: '#1C1C1C', textAlign: 'left'},
                ]}>
                Truck type
              </Text>
            </View>
            <View style={{width: 144, height: 24, paddingVertical: 4}}>
              <Text style={[textStyles.headingH8, {color: '#1C1C1C'}]}>
                100 MT capacity
              </Text>
            </View>
          </View>
          <View style={{flexDirection: 'row', gap: 24}}>
            <View style={{width: 144, height: 24, paddingVertical: 4}}>
              <Text
                style={[
                  textStyles.bodyTable,
                  {color: '#1C1C1C', textAlign: 'left'},
                ]}>
                Estimated truck arrival
              </Text>
            </View>
            <View style={{width: 144, height: 24, paddingVertical: 4}}>
              <Text style={[textStyles.headingH8, {color: '#1C1C1C'}]}>
                5:00 PM
              </Text>
            </View>
          </View>
        </View>
        <Text
          style={[
            textStyles.bodyB3,
            {color: '#1C1C1C', marginVertical: 16, width: 328},
          ]}>
          You will receive updates on your tracking ID by mail or message.
        </Text>
        <Text style={[textStyles.bodyB3, {color: '#1C1C1C', width: 328}]}>
          If you want to cancel the booking, you can cancel within 7 days
        </Text>
      </View>
    </View>
  );
};

export default AcceptedBookingDetails;

const styles = StyleSheet.create({});
