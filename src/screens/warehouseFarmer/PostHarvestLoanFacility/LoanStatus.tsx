import React from 'react';
import {SafeAreaView, StyleSheet, Text, View} from 'react-native';
import CheckMark from '../../../assets/CheckMark';
import HeaderComponent from '../../../components/Header';
import textStyles from '../../../components/textStyles';
import { useTranslation } from 'react-i18next';

const LoanStatus = ({route}) => {
  const status = route.params.status;
  console.log('status', status);
  const { t } = useTranslation();

  const steps = [
    {label: t('Apply_loan'), statusKey: 'isLoanApplied'},
    {label: t('Loan_request'), statusKey: 'isLoanRequested'},
    {label: t('Loan_approved'), statusKey: 'isLoanApproved'},
    {label: t('Loan_disbursal'), statusKey: 'isLoanDisbursed'},
    {label: t('Active'), statusKey: 'isLoanActive'},
    {label: t('Closed'), statusKey: 'isLoanClosed'},
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <HeaderComponent title={t('Loan_status')} />
      <View style={styles.container}>
        <Text style={[textStyles.headingH7, {color: '#1C1C1C'}]}>
          {t('Your_loan_approved')}
        </Text>
      </View>
      {steps.map((step, index) => (
        <View key={index} style={styles.stepContainer}>
          <View
            style={[
              styles.circle,
              status[step.statusKey]
                ? styles.activeCircle
                : styles.inactiveCircle,
            ]}>
            {status[step.statusKey] && <CheckMark color={'#fff'} />}
          </View>
          <Text
            style={
              status[step.statusKey] ? styles.activeText : styles.inactiveText
            }>
            {step.label}
          </Text>
          {index < steps.length - 1 && <View style={styles.line} />}
        </View>
      ))}
    </SafeAreaView>
  );
};

export default LoanStatus;

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: '#ffffff',
    flex: 1,
  },
  container: {
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  stepContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 15,
    marginHorizontal: 35,
  },
  circle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  activeCircle: {
    backgroundColor: '#00A241',
  },
  inactiveCircle: {
    backgroundColor: '#C1C4C2',
  },
  activeText: {
    fontSize: 16,
    color: '#00A241',
    fontFamily: 'NotoSerif-Regular',
    lineHeight: 24,
  },
  inactiveText: {
    fontSize: 16,
    color: '#1C1C1C',
    fontFamily: 'NotoSerif-Regular',
    lineHeight: 24,
  },
  line: {
    width: 2,
    height: 30,
    backgroundColor: 'gray',
    position: 'absolute',
    left: 12, // Align with the center of the circle
    top: 24, // Space between steps
  },
});
