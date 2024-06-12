import {
  StyleSheet,
  Text,
  View,
  FlatList,
  Dimensions,
  TouchableOpacity,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import Back from '../../assets/Back';
import Crop from '../../assets/Crop';
import LeftArrow from '../../assets/LeftArrow';
import {NativeStackScreenProps} from 'react-native-screens/lib/typescript/native-stack/types';
import {RootStackParamList} from '../../types/navigationTypes';
import {Withdrawalapi} from '../../service/api';
import {WithdrawalDetails} from '../../types/entities';

type WithdrawalProps = NativeStackScreenProps<RootStackParamList, 'Withdrawal'>;

const height = Dimensions.get('window').height;

const Withdrawal: React.FC<WithdrawalProps> = ({navigation}) => {
  const [data, setData] = useState<WithdrawalDetails[]>([]);
  const renderItem = (data: WithdrawalDetails) => {
    return (
      <TouchableOpacity
        style={styles.withdrawal}
        onPress={() => handleNavigation(data)}>
        <View style={styles.withdrawalLeft}>
          <Crop />
        </View>
        <View style={styles.withdrawalCenter}>
          <Text style={styles.id}>
            {data.bookingId._id}
            {}
          </Text>
          <Text style={styles.warehouseValues}>
            {data.warehouse.warehouse_name}
          </Text>
          <View style={styles.commodityContainer}>
            <Text style={styles.warehouseValues}>
              {data.commodity[0].itemName}{' '}
            </Text>
            <View style={styles.dot}></View>
            <Text style={styles.warehouseValues}>
              {' '}
              {data.commodity[0].quantity} MT
            </Text>
          </View>
        </View>
        <View style={styles.withdrawalRight}>
          <LeftArrow />
        </View>
      </TouchableOpacity>
    );
  };
  const convertDate = (dateString: string) => {
    dateString = String(dateString);
    const year = Number(dateString.slice(0, 4));
    const month = Number(dateString.slice(4, 6)) - 1;
    const day = Number(dateString.slice(6, 8));
    let monthName = new Date(year, month, day).toLocaleDateString('en-US', {
      month: 'short',
    });
    return `${day} ${monthName} ${year} `;
  };

  const handleNavigation = (data: WithdrawalDetails) => {
    navigation.navigate('WithdrawalData', {
      data: [
        data.warehouse.warehouse_name,
        data.commodity[0].itemName,
        convertDate(data.bookingId.fromDate),
        convertDate(data.bookingId.toDate),
        data.commodity[0].quantity + 'MT',
        data.commodity[0].quantity + 'MT',
        data.bookingId.noOfBags,
        data.bookingId.bagSize,
      ],
      payload:{
        driverName:data.driverName,
        truckNumber:data.truckNumber,
        commodity:data.commodity.map((item) =>({itemName: item.itemName,quantity: item.quantity})),
        totalBags:data.totalBags
      },
      params:{
        warehouse_id : data.warehouse._id,
        booking_id : data.bookingId._id
      }
    });
  };

  useEffect(() => {
    const getData = async () => {
      const temp = await Withdrawalapi.get_all_withdrawal();
      setData(temp);
    };
    getData();
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
        <Back />
        </TouchableOpacity>
        <Text style={styles.heading}>Withdrawal</Text>
      </View>
      <Text style={styles.desc}>These IDs are scheduled for withdrawal</Text>
      <FlatList data={data} renderItem={({item}) => renderItem(item)} />
    </View>
  );
};

export default Withdrawal;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  header: {
    height: '10%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '3%',
    marginBottom: 24,
  },
  heading: {
    color: 'black',
    fontFamily: 'Poppins-SemiBold',
    fontSize: 20,
    flexGrow: 1,
    textAlign: 'center',
  },
  desc: {
    fontFamily: 'NotoSerif-Regular',
    fontSize: 14,
    color: 'black',
    paddingHorizontal: '5%',
  },
  withdrawal: {
    backgroundColor: '#F6F5EB',
    width: '90%',
    height: height * 0.15,
    padding: '5%',
    alignSelf: 'center',
    flexDirection: 'row',
    borderColor: '#E0E1E1',
    borderRadius: 10,
    borderWidth: 1,
    marginTop: 14,
  },
  withdrawalLeft: {flex: 2.5},
  withdrawalCenter: {flex: 6.5},
  withdrawalRight: {flex: 1, alignItems: 'center', justifyContent: 'center'},
  commodityContainer: {flexDirection: 'row'},
  dot: {
    width: 4,
    height: 4,
    backgroundColor: '#C1C4C2',
    borderRadius: 100,
    alignSelf: 'center',
  },
  id: {
    fontSize: 12,
    fontFamily: 'Poppins-SemiBold',
    color: 'black',
  },
  warehouseValues: {
    fontSize: 14,
    fontFamily: 'Poppins-Regular',
    color: 'black',
  },
});
