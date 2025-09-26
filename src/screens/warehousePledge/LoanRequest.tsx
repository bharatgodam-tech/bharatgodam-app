import {
  Dimensions,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React from 'react';
import HeaderComponent from '../../components/Header';
import {useNavigation, useRoute} from '@react-navigation/native';
import {formaLoanDate, formatDateIntoDD_MM_YYYY} from '../../utils/date';
import { useTranslation } from 'react-i18next';
const {width, height} = Dimensions.get('window');

const LoanRequest = () => {
  const {t} = useTranslation();
  const route = useRoute();
  const data = route?.params;
  const navigation = useNavigation();

  // const createdAt = "2024-11-04T13:39:45.734Z";

  // const getRelativeTime = (createdAt) => {
  //   const now = new Date();
  //   const createdDate = new Date(createdAt);
  
  //   const diffMs = now - createdDate;
  
  //   const diffMinutes = Math.floor(diffMs / (1000 * 60));
  //   const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
  //   const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  
  //   if (diffMinutes < 60) {
  //     return `${diffMinutes || 1} minute${diffMinutes === 1 ? '' : 's'} ago`;
  //   } else if (diffHours < 24) {
  //     return `${diffHours} hour${diffHours === 1 ? '' : 's'} ago`;
  //   } else if (diffDays < 365) {
  //     return `${diffDays} day${diffDays === 1 ? '' : 's'} ago`;
  //   } else {
  //     return "More than a year ago";
  //   }
  // };
  
  // console.log(getRelativeTime(createdAt));
  return (
    <SafeAreaView style={styles.safeArea}>
      <HeaderComponent title="Loan request" />
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} keyboardShouldPersistTaps="handled">
      <View style={styles.container}>
        <View style={styles.requestContainer}>
          <View style={styles.requestTextContainer}>
            <Text style={styles.desc}>{t("Name")}</Text>
            <Text style={styles.value}>{data?.item?.userName}</Text>
          </View>
          <View style={styles.requestTextContainer}>
            <Text style={styles.desc}>{t("warehouse_name")}</Text>
            <Text style={styles.value}>{data?.item?.warehouseName}</Text>
          </View>
          <View style={styles.requestTextContainer}>
            <Text style={styles.desc}>{t("Warehouse_ID")}</Text>
            <Text style={[styles.value, {paddingRight: 4}]}>{data?.item?.bookingId?.warehouse?._id}</Text>
          </View>
          <View style={styles.requestTextContainer}>
            <Text style={styles.desc}>{t("Commodity")}</Text>
            <Text style={styles.value}>{data?.item.bookingId?.Commodity?.map(commodity => commodity.name)}</Text>
          </View>
          <View style={styles.requestTextContainer}>
            <Text style={styles.desc}>{t("Start date")}</Text>
            <Text style={styles.value}>
              {formaLoanDate(data?.item?.bookingId?.fromDate)}
            </Text>
          </View>
          <View style={styles.requestTextContainer}>
            <Text style={styles.desc}>{t("End Date")}</Text>
            <Text style={styles.value}>
              {formaLoanDate(data?.item?.bookingId?.fromDate)}
            </Text>
          </View>
          <View style={styles.requestTextContainer}>
            <Text style={styles.desc}>{t("Total weight")}</Text>
            <Text style={styles.value}>{data?.item?.bookingId?.totalWeight} MT</Text>
          </View>
          <View style={styles.requestTextContainer}>
            <Text style={styles.desc}>{t("Total actual weight")}</Text>
            <Text style={styles.value}>{data?.item?.bookingId?.totalWeight} MT</Text>
          </View>
          <View style={styles.requestTextContainer}>
            <Text style={styles.desc}>{t("Total no of bags")}</Text>
            <Text style={styles.value}>{data?.item?.bookingId?.noOfBags}</Text>
          </View>
          <View style={styles.requestTextContainer}>
            <Text style={styles.desc}>{t("Bag size")}</Text>
            <Text style={styles.value}>{data?.item?.bookingId?.bagSize?.replace(/ KG$/i, '')}</Text>
          </View>
          <View style={styles.requestTextContainer}>
            <Text style={styles.desc}>{t("KYC_verification")}</Text>
            <Text style={styles.value}>
              {data?.item?.isKycDone ? 'Yes' : 'No'}
            </Text>
          </View>
          <View style={styles.requestTextContainer}>
            <Text style={styles.desc}>{t("Loan amount")}</Text>
            <Text style={styles.value}>₹{data?.item?.loanAmount}</Text>
          </View>
        </View>
        <View style={styles.buttonModalContainer}>
          <TouchableOpacity
            onPress={() =>
              navigation.navigate('RejectLoan', {loanId: data?.item?._id})
            }
            style={[styles.reject, {borderColor: '#07294B'}]}
            activeOpacity={0.7}>
            <Text style={[styles.rejectText, {color: '#07294B'}]}>{t("Reject")}</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() =>
              navigation.navigate('AcceptLoan', {loanId: data?.item?._id})
            }
            style={[styles.accept, {backgroundColor: '#0C447D'}]}
            activeOpacity={0.7}>
            <Text style={[styles.acceptText, {color: '#FFFFFF'}]}>{t("Accept")}</Text>
          </TouchableOpacity>
        </View>
      </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default LoanRequest;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fff',
  },
  container: {
    borderRadius: 8,
    marginHorizontal: 20,
    marginVertical: 10,
    gap: 20,
    backgroundColor: '#F7F7F7',
    paddingVertical: 16,
  },
  row: {
    flexDirection: 'row',
    marginVertical: 8,
  },
  columnLeft: {
    width: '50%',
    alignItems: 'flex-start',
  },
  columnRight: {
    width: '50%',
    alignItems: 'flex-start',
  },
  textColor: {
    color: '#1C1C1C',
  },
  textInput: {
    width: '100%',
    height: 140,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#9F9F9F',
    color: 'black',
    padding: 16,
    backgroundColor: 'white',
    textAlignVertical: 'top',
  },
  disabledContainer: {
    backgroundColor: '#989E9A',
    borderColor: '#989E9A',
  },
  disabledText: {
    color: 'black',
  },
  buttonModalContainer: {
    // height: '7%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: width * 0.8,
    // marginBottom: 20,
    marginTop: 12,
    alignSelf: 'center',
  },
  reject: {
    width: '45%',
    borderColor: '#07294B',
    borderWidth: 1,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 15,
  },
  rejectText: {
    fontFamily: 'Poppins-SemiBold',
    color: '#07294B',
    fontSize: 16,
  },
  accept: {
    width: '45%',
    backgroundColor: '#0C447D',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 15,
  },
  acceptText: {
    fontFamily: 'Poppins-SemiBold',
    color: 'white',
    fontSize: 16,
  },
  inputWrapper: {
    marginVertical: '2%',
    borderWidth: 1,
    borderRadius: 7,
    zIndex: -1,
    borderColor: '#707371',
  },
  requestContainer: {
    width: '100%',
    height: 'auto',
    alignSelf: 'center',
    // borderColor: '#C1C4C2',
    // borderWidth: 1,
    borderRadius: 8,
    paddingLeft: '5%',
    paddingTop: '5%',
    // zIndex: -2,
    // backgroundColor: '#F7F7F7',
    // marginTop: 24,
  },
  requestTextContainer: {
    height: height * 0.045,
    flexDirection: 'row',
  },
  desc: {
    fontFamily: 'NotoSerif-Regular',
    color: '#1C1C1C',
    fontSize: 14,
    flex: 1,
    lineHeight: 16.8,
    width: '50%',
    marginLeft: 4,
  },
  value: {
    fontFamily: 'Poppins-SemiBold',
    color: '#1C1C1C',
    fontSize: 14,
    flex: 1,
    lineHeight: 16.8,
    width: '50%',
    marginLeft: 8,
  },
});