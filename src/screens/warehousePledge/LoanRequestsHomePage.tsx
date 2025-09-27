import {
  Alert,
  Dimensions,
  FlatList,
  Modal,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useState, useEffect, useCallback} from 'react';
import textStyles from '../../components/textStyles';
import {
  CommonActions,
  useFocusEffect,
  useNavigation,
} from '@react-navigation/native';
import {getLoanRequests, getPendingLoanRequests} from '../../service/api';
import {removeToken} from '../../utils/auth';
import {setRole, setToken, updateLoggedIn} from '../../redux/slices/user';
import {useDispatch} from 'react-redux';
import MobileLogo from '../../assets/MobileLogo';
import Menu from '../../assets/Menu';
import Logout from '../../assets/Logout';
import AsyncStorage from '@react-native-async-storage/async-storage';
import HomeHeader from '../../components/HomeHeader';
import HomeMenu from '../../components/HomeMenu';
import HomeNotification from '../../components/HomeNotification';
import {formatDate, timeAgo} from '../../utils/date';
import { useTranslation } from 'react-i18next';

const {width} = Dimensions.get('window');

const LoanRequestsHomePage = () => {
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const [loanRequests, setLoanRequests] = useState([]);
  const [menu, setMenu] = useState<boolean>(false);
  const [notification, setNotification] = useState<boolean>(false);
  const {t} = useTranslation();

  const handleMenu = () => {
    setMenu(!menu);
  };
  const handleNotification = () => {
    setNotification(!notification);
  };

  console.log('ss', JSON.stringify(loanRequests));
  const fetchLoanRequests = async () => {
    try {
      const response = await getPendingLoanRequests();
      console.log('[response]', JSON.stringify(response));
      // console.log(
      //   '🚀 ~ fetchLoanRequests ~ response:',
      //   JSON.stringify(response.data, null, 2),
      // );
      setLoanRequests(response.data);
    } catch (error) {
      console.log('🚀 ~ fetchLoanRequests ~ error:', error);
    }
  };

  async function logout() {
    Alert.alert('Sign Out', 'Are you sure you want to sign out?', [
      {
        text: 'Cancel',
        style: 'cancel',
      },
      {
        text: 'Yes',
        onPress: async () => {
          await AsyncStorage.clear();
          dispatch(setToken(''));
          dispatch(setRole(''));
          dispatch(updateLoggedIn(false));
          navigation.navigate('LoginAs');
          return;
        },
      },
    ]);
  }

  const renderLoanRequestItem = ({item}) => (
    <View style={styles.loanRequestCard}>
      <View style={styles.headerContainer}>
        <Text
          style={[
            textStyles.bodyBoldB3,
            {color: '#1C1C1C', fontWeight: '800'},
          ]}>
          {`${item.userName}`}
        </Text>
        <TouchableOpacity
          onPress={() => navigation.navigate('LoanRequest', {item})}>
          <Text style={[textStyles.buttonTextUnderline]}>{t("View details")}</Text>
        </TouchableOpacity>
      </View>
      {/* <View style={styles.headerContainer}>
        <Text style={[textStyles.bodyB3, { color: '#1C1C1C' }]}>
          {timeAgo(item.createdAt)}
        </Text>
        
      </View> */}
      <Text style={[textStyles.bodyB4, {color: '#989E9A'}]}>
        {(() => { const ta = timeAgo(item.createdAt); return t(ta.key, {count: ta.count}); })()}
      </Text>
      {renderDetailRow(t('Commodity'), item?.bookingId?.Commodity?.map(commodity => commodity.name))}
      {renderDetailRow(t('Warehouse name'), item.warehouseName)}
      {renderDetailRow(t('Loan amount'), `₹${item.loanAmount}`)}
      <View style={styles.buttonsContainer}>
        <TouchableOpacity
          onPress={() => navigation.navigate('RejectLoan', {loanId: item._id})}
          style={[
            styles.reject,
            (item.status.isLoanApproved || item.status.isLoanRejected) &&
              styles.disabledContainer,
          ]}
          activeOpacity={0.7}
          disabled={item.status.isLoanApproved || item.status.isLoanRejected}>
          <Text
            style={[
              styles.rejectText,
              (item.status.isLoanApproved || item.status.isLoanRejected) &&
                styles.disabledText,
            ]}>
            {t("Reject")}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => navigation.navigate('AcceptLoan', {loanId: item._id})}
          style={[
            styles.accept,
            (item.status.isLoanApproved || item.status.isLoanRejected) &&
              styles.disabledContainer,
          ]}
          activeOpacity={0.7}
          disabled={item.status.isLoanApproved || item.status.isLoanRejected}>
          <Text
            style={[
              styles.acceptText,
              (item.status.isLoanApproved || item.status.isLoanRejected) &&
                styles.disabledText,
            ]}>
            {t("Accept")}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderDetailRow = (label: string, value: any) => (
    <View style={styles.detailRow}>
      <View style={{width: '50%', alignItems: 'flex-start'}}>
        <Text style={[textStyles.bodyTable, {color: '#000'}]}>{label}</Text>
      </View>
      <View style={{width: '50%', alignItems: 'flex-start'}}>
        <Text
          style={[
            textStyles.bodyBoldB3,
            {
              color: '#1C1C1C',
              fontFamily: 'NotoSerif-SemiBold',
              fontWeight: '800',
            },
          ]}>
          {value}
        </Text>
      </View>
    </View>
  );

  useFocusEffect(
    useCallback(() => {
      fetchLoanRequests();
    }, []),
  );
  return (
    <SafeAreaView style={styles.container}>
      <HomeHeader
        menuCallBack={handleMenu}
        notificationCallBack={handleNotification}
      />
      <View style={{height: '7%'}}>
        <Text
          style={[textStyles.headingH6, {color: '#000', fontWeight: '700'}]}>
          {t("Loan requests")}
        </Text>
      </View>
      <FlatList
        data={loanRequests}
        renderItem={renderLoanRequestItem}
        keyExtractor={(item, index) => index.toString()}
      />

      <Modal visible={menu} transparent={true}>
        <HomeMenu exitCallBack={handleMenu} />
      </Modal>
      <Modal visible={notification} transparent={true}>
        <HomeNotification exitCallBack={handleNotification} />
      </Modal>
    </SafeAreaView>
  );
};

export default LoanRequestsHomePage;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  loanRequestCard: {
    backgroundColor: '#F6FBFF',
    borderRadius: 8,
    padding: 16,
    marginVertical: 16,
    width: '92%',
    alignSelf: 'center',
  },
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  detailRow: {
    flexDirection: 'row',
    marginVertical: 4,
    alignItems: 'center',
  },
  buttonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: width * 0.66,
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
    paddingVertical: 10,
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
    paddingVertical: 10,
  },
  acceptText: {
    fontFamily: 'Poppins-SemiBold',
    color: 'white',
    fontSize: 16,
  },
  headerInnerContainer: {
    width: '90%',
    margin: '5%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: '3%',
    alignItems: 'center',
  },
  disabledContainer: {
    backgroundColor: '#989E9A',
    borderColor: '#989E9A',
  },
  disabledText: {
    color: 'black',
  },
});
