import {
  FlatList,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import HeaderComponent from '../../../components/Header';
import textStyles from '../../../components/textStyles';
import {useNavigation} from '@react-navigation/native';
import {getLoansSummary} from '../../../service/api';

const LoansSummary = () => {
  const navigation = useNavigation();
  const [loans, setLoans] = useState([]);
  const [borrowerName, setBorrowerName] = useState('');

  const fetchLoansSummary = async () => {
    try {
      const res = await getLoansSummary();
      // console.log('getLoansSummary', res);
      setBorrowerName(res.data.borrowerName);
      // console.log('res.data.loans', res.data.loans);
      setLoans(res.data.loans);
    } catch (error) {
      console.log('Error while fetching loan summary');
    }
  };

  useEffect(() => {
    fetchLoansSummary();
  }, []);

  const navigateToLoanSummary = ({
    _id,
    loanId,
    loanType,
    loanAmount,
    loanTerm,
    interestRate,
    totalAmount,
    disbursementDate,
    maturityDate,
  }: any) => {
    navigation.navigate('LoanSummary', {
      borrowerName,
      _id,
      loanId,
      loanType,
      loanAmount,
      loanTerm,
      interestRate,
      totalAmount,
      disbursementDate,
      maturityDate,
    });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <HeaderComponent title="Your Loans" />
      <View style={styles.container}>
        <Text style={[textStyles.headingH7, {color: '#1C1C1C'}]}>
          {loans.length
            ? `Currently you are holding ${loans.length} loans`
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
              navigateToLoanSummary({
                _id: item._id,
                loanId: item.loanId,
                loanType: item.loanType,
                loanAmount: item.loanAmount,
                loanTerm: item.loanTerm,
                interestRate: item.interestRate,
                totalAmount: item.totalAmount,
                disbursementDate: item.disbursementDate,
                maturityDate: item.maturityDate,
              })
            }>
            <Text style={styles.bodyText}>{item.loanId}</Text>
            <Text style={styles.bodyText}>{item.loanAmount}</Text>
            <Text style={styles.bodyText}>{item.totalAmount}</Text>
            <Text style={styles.bodyText}>{item.maturityDate}</Text>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
};

export default LoansSummary;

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
    fontSize: 16,
    fontWeight: '400',
    lineHeight: 18,
    textAlign: 'left',
    color: '#1C1C1C',
  },
});