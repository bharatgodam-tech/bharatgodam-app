import {NavigationProp, useNavigation} from '@react-navigation/native';
import React, {useEffect, useState} from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import ButtonWithAutoWidth from '../../components/ButtonWithAutoWidth';
import HeaderComponent from '../../components/Header';
import textStyles from '../../components/textStyles';
import {GradeAndDeposit} from '../../service/api';
import {GradingDetails} from '../../types/entities';
import { useTranslation } from 'react-i18next';
import { SafeAreaView } from 'react-native';

const PendingTransitions = () => {
  // Keep it flexible as API returns { data, meta }
  const [pendingTransition, setpendingTransition] = useState<any[]>([]);

  const navigation = useNavigation<NavigationProp<Record<string, object>>>();

  useEffect(() => {
    const getData = async () => {
      try {
        const res = await GradeAndDeposit.get_deposit();
        // API returns { data: addDeposit[], meta }
        const items = Array.isArray(res?.data) ? res.data : [];
        setpendingTransition(items);
      } catch (e) {
        console.log('Failed to load pending transition:', e);
        setpendingTransition([]);
      }
    };
    getData();
  }, []);

  const monthNames = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
  ];

  const formatDate = (datetimeString: string) => {
    const date = new Date(datetimeString);
    const day = String(date.getUTCDate()).padStart(2, '0');
    const month = monthNames[date.getUTCMonth()];
    const year = date.getUTCFullYear();
    return `${day} ${month} ${year}`;
  };
  
  // Format deposit ID to show a shorter numeric representation
  const formatDepositId = (id: string): string => {
    // Extract the timestamp portion from MongoDB ObjectId (first 4 bytes / 8 hex chars)
    // and convert to a number, then take last 4 digits for a user-friendly ID
    if (!id) return '0000';
    const timestampHex = id.substring(0, 8);
    const timestamp = parseInt(timestampHex, 16);
    return String(timestamp % 10000).padStart(4, '0');
  };
  const {t} = useTranslation();
  return (
    <SafeAreaView style={styles.container}>
      <HeaderComponent title={t('Pending transitions')} backgroundColor="#F7F7F7" />
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.instructionText}>
        {t("deposit_complete")}
        </Text>
        {Array.isArray(pendingTransition) && pendingTransition.map((item, index) => (
          <View key={index} style={styles.transitionCard}>
            <View style={styles.cardContent}>
              {/* {Object.entries(item).map(([key, value]) => ( */}
              <View style={styles.row}>
                <View style={styles.labelContainer}>
                  <Text style={styles.labelText}>{t('deposit_id')}</Text>
                </View>
                <View style={styles.valueContainer}>
                  <Text style={styles.valueText}>
                    {formatDepositId(item?._id)}
                  </Text>
                </View>
              </View>
              <View style={styles.row}>
                <View style={styles.labelContainer}>
                  <Text style={styles.labelText}>{t('Deposit date')}</Text>
                </View>
                <View style={styles.valueContainer}>
                  <Text style={styles.valueText}>
                    {item?.depositDate ? formatDate(item.depositDate) : '-'}
                  </Text>
                </View>
              </View>
              <View style={styles.row}>
                <View style={styles.labelContainer}>
                  <Text style={styles.labelText}>{t('warehouse_name')}</Text>
                </View>
                <View style={styles.valueContainer}>
                  <Text style={styles.valueText}>{item?.warehouseName ?? '-'}</Text>
                </View>
              </View>
              <View style={styles.row}>
                <View style={styles.labelContainer}>
                  <Text style={styles.labelText}>{t('Commodity')}</Text>
                </View>
                <View style={styles.valueContainer}>
                  <Text style={styles.valueText}>
                    {item?.bookingId?.Commodity?.[0]?.name ?? '-'}
                  </Text>
                </View>
              </View>
              <View style={styles.row}>
                <View style={styles.labelContainer}>
                  <Text style={styles.labelText}>{t('Total weight')}</Text>
                </View>
                <View style={styles.valueContainer}>
                  <Text style={styles.valueText}>{item?.totalWeight ?? '-'}</Text>
                </View>
              </View>
              <View style={styles.row}>
                <View style={styles.labelContainer}>
                  <Text style={styles.labelText}>{t('Total amount')}</Text>
                </View>
                <View style={styles.valueContainer}>
                  <Text style={styles.valueText}>
                    {item?.bookingId?.total_price ?? '-'}
                  </Text>
                </View>
              </View>
              {/* ))} */}
            </View>
            <View style={styles.buttonContainer}>
              <ButtonWithAutoWidth
                role="iButton"
                text="Grading"
                borderColor="#0C447D"
                bgcolor="#0C447D"
                txtcolor="#FFFFFF"
                onPress={() => {
                  navigation.navigate('Grading', {id: item?._id});
                }}
              />
            </View>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F7F7',
  },
  content: {
    paddingHorizontal: 14.5,
    paddingBottom: 16,
  },
  instructionText: {
    ...textStyles.bodyB3,
    color: '#1C1C1C',
    textAlign: 'left',
    marginBottom: 16,
    marginTop: 16,
  },
  transitionCard: {
    padding: 24,
    gap: 24,
    marginBottom: 16,
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    alignItems: 'center',
  },
  cardContent: {
    gap: 12,
  },
  row: {
    flexDirection: 'row',
    gap: 24,
  },
  labelContainer: {
    width: 128,
    height: 24,
    // paddingVertical: 4,
  },
  labelText: {
    ...textStyles.bodyTable,
    color: '#1C1C1C',
    textAlign: 'left',
    // padding:-3
  },
  valueContainer: {
    width: 128,
    height: 24,
    // paddingVertical: 4,
  },
  valueText: {
    ...textStyles.headingH8,
    color: '#1C1C1C',
  },
  buttonContainer: {
    width: 152,
  },
});

export default PendingTransitions;
