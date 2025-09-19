import React from 'react';
import {Dimensions, SafeAreaView, StyleSheet, Text, View} from 'react-native';
import HeaderComponent from '../../../components/Header';
import { useTranslation } from 'react-i18next';
const {height} = Dimensions.get('window');

const LoanSummary = ({route}) => {
  const { t } = useTranslation();
  
  return (
    <SafeAreaView style={styles.safeArea}>
      <HeaderComponent title={t('Loan_summary')} />
      <View style={styles.container}>
        <View style={styles.requestContainer}>
          <View style={styles.requestTextContainer}>
            <Text style={styles.desc}>{t('Loan_ID')}</Text>
            <Text style={styles.value}>{route?.params?.loanId}</Text>
          </View>
          <View style={styles.requestTextContainer}>
            <Text style={styles.desc}>{t('Loan_type')}</Text>
            <Text style={styles.value}>{route?.params?.loanType}</Text>
          </View>
          <View style={styles.requestTextContainer}>
            <Text style={styles.desc}>{t('Loan_amount')}</Text>
            <Text style={styles.value}>₹{route?.params?.loanAmount}</Text>
          </View>
          <View style={styles.requestTextContainer}>
            <Text style={styles.desc}>{t('Interest_rate')}</Text>
            <Text style={styles.value}>{route?.params?.interestRate}%</Text>
          </View>
          <View style={styles.requestTextContainer}>
            <Text style={styles.desc}>{t('Loan_term')}</Text>
            <Text style={styles.value}>{route?.params?.loanTerm}</Text>
          </View>
          <View style={styles.requestTextContainer}>
            <Text style={styles.desc}>{t('Total_amount')}</Text>
            <Text style={styles.value}>{route?.params?.totalAmount}</Text>
          </View>
          <View style={styles.requestTextContainer}>
            <Text style={styles.desc}>{t('Disbursement_date')}</Text>
            <Text style={styles.value}>{route?.params?.disbursementDate}</Text>
          </View>
          <View style={styles.requestTextContainer}>
            <Text style={styles.desc}>{t('Maturity_date')}</Text>
            <Text style={styles.value}>{route?.params?.maturityDate}</Text>
          </View>
          <View style={styles.requestTextContainer}>
            <Text style={styles.desc}>{t('Borrower_name')}</Text>
            <Text style={styles.value}>{route?.params?.borrowerName}</Text>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default LoanSummary;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fff',
  },
  container: {gap: 24, paddingHorizontal: 16},
  requestContainer: {
    width: '100%',
    height: 'auto',
    alignSelf: 'center',
    borderRadius: 8,
    paddingLeft: '5%',
    paddingTop: '5%',
    zIndex: -2,
    backgroundColor: '#F7F7F7',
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
  },
  value: {
    fontFamily: 'Poppins-SemiBold',
    color: '#1C1C1C',
    fontSize: 14,
    flex: 1,
    lineHeight: 16.8,
    width: '50%',
  },
});
