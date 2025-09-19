import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Next from '../../assets/Next';
import textStyles from '../textStyles';
import { useTranslation } from 'react-i18next';

const DetectedErrors = () => {
  const { t } = useTranslation();
  
  return (
    <View style={styles.container}>
      <Text style={[textStyles.headingH7, styles.title]}>{t('Errors_detected')}</Text>
      <View style={styles.errorContainer}>
        <View>
          <Text style={[textStyles.headingH7, styles.errorText]}>{t('errors_count')}</Text>
          <Text style={[textStyles.bodyB3, styles.subtitle]}>
            {t('during_counting')}
          </Text>
        </View>
        <TouchableOpacity style={styles.navButton}>
          <Next color={'#C1C4C2'} />
        </TouchableOpacity>
      </View>
      <View style={styles.errorContainer}>
        <View>
          <Text style={[textStyles.headingH7, styles.errorText]}>{t('errors_count')}</Text>
          <Text style={[textStyles.bodyB3, styles.subtitle]}>
            {t('during_counting')}
          </Text>
        </View>
        <TouchableOpacity style={styles.navButton}>
          <Next color={'#C1C4C2'} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default DetectedErrors;

const styles = StyleSheet.create({
  container: {
    padding: '4%',
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
  },
  title: {
    color: '#1C1C1C',
    paddingVertical: 6,
  },
  errorContainer: {
    backgroundColor: '#FFE2E5',
    borderRadius: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: '6%',
    alignItems: 'center',
    paddingHorizontal: '12%',
    marginVertical: 8,
  },
  errorText: {
    color: '#1C1C1C',
    paddingVertical: 2,
    fontWeight: '500',
    fontSize: 16,
  },
  subtitle: {
    color: '#1C1C1C',
    paddingVertical: 2,
  },
  navButton: {
    width: 24,
    aspectRatio: 1,
    borderRadius: 100,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#0C447D',
  },
});
