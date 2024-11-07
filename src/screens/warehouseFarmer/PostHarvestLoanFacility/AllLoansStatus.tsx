import {
  FlatList,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import textStyles from '../../../components/textStyles';
import HeaderComponent from '../../../components/Header';
import {useNavigation} from '@react-navigation/native';
import {getLoansStatus} from '../../../service/api';

const AllLoansStatus = () => {
  const navigation = useNavigation();
  const [loans, setLoans] = useState([]);

  const fetchLoansStatus = async () => {
    try {
      const res = await getLoansStatus();
      console.log('getLoansStatus', res);
      console.log('res.data', res.data);
      setLoans(res.data);
    } catch (error) {
      console.log('Error while fetching loan status');
    }
  };

  useEffect(() => {
    fetchLoansStatus();
  }, []);

  const navigateToLoanStatus = ({status, bookingId, loanId}: any) => {
    navigation.navigate('LoanStatus', {
      status,
      bookingId,
      loanId,
    });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <HeaderComponent title="Your all Loans Status" />
      <View style={styles.container}>
        <Text style={[textStyles.headingH7, {color: '#1C1C1C'}]}>
          {loans?.length
            ? `Currently you are holding ${loans?.length} loans`
            : "You don't have any loan"}
        </Text>
      </View>
      <FlatList
        data={loans}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({item, index}) => (
          <TouchableOpacity
            style={styles.loanContainer}
            onPress={() =>
              navigateToLoanStatus({
                status: item.status,
                bookingId: item.bookingId,
                loanId: item.loanId,
              })
            }>
            <Text style={styles.tabTitle}>{item.loanId}</Text>
            <Text style={styles.bodyText}>{item.bookingId}</Text>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
};

export default AllLoansStatus;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  loanContainer: {
    backgroundColor: '#E0E1E1',
    marginHorizontal: '4%',
    paddingVertical: '4%',
    marginVertical: '1%',
    borderRadius: 8,
    paddingHorizontal: '4%',
  },
  tabTitle: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 16,
    fontWeight: '500',
    lineHeight: 16.8,
    letterSpacing: -0.02,
    textAlign: 'left',
    color: '#1C1C1C',
  },
  bodyText: {
    fontFamily: 'NotoSerif-Regular',
    fontSize: 14,
    fontWeight: '400',
    lineHeight: 18,
    textAlign: 'left',
    color: '#1C1C1C',
  },
});